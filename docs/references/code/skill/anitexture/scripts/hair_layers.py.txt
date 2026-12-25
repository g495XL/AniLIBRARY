"""Hair Layers - a small Substance 3D Painter plugin (Painter 9 or newer).

Opens a hair pack written by hairpaint.py (mesh with straight strip UVs, layers/, maps/) and builds an editable layer stack:
  1. the paint, one fill layer per brush, each with its own mask and blend mode
  2. knobs: switched-off fills for dye, strands, shadow and ink, moved with the Levels in their masks
  3. empty paint layers on top for work by hand
It never closes or changes a project that is already open unless you press the button for it.

Install: put this file into  Documents/Adobe/Adobe Substance 3D Painter/python/plugins  and switch it on in the Python menu.
Jobs: a text file hair_layers_jobs.txt next to this file may name one folder. Every *.json put there with {"pack": folder or .zip, "save": file.spp, "export": folder, "close": true}
is built once when no project is open (or only a saved one from the same hair folder), and a *.done.txt with the result is written beside it. An existing .spp is kept and the new one gets a number, unless the job says "overwrite": true.
"""
import glob
import json
import os
import sys
import traceback
import zipfile

import substance_painter_plugins
import substance_painter as sp
import substance_painter.application
import substance_painter.event
import substance_painter.export
import substance_painter.layerstack as ls
import substance_painter.logging as log
import substance_painter.project
import substance_painter.resource
import substance_painter.textureset
import substance_painter.ui
import substance_painter.colormanagement as cm

try:
    from PySide6 import QtCore, QtWidgets
except ImportError:
    from PySide2 import QtCore, QtWidgets

HERE = os.path.dirname(os.path.abspath(__file__))
W, STATE = [], {'todo': None, 'timer': None}
BASE = sp.textureset.ChannelType.BaseColor


def pick(enum, *names):
    'enum member by name, spelled any way'
    have = {k.lower().replace('_', ''): v for k, v in enum.__members__.items()}
    for n in names:
        if n.lower() in have:
            return have[n.lower()]
    raise KeyError('%s has %s' % (enum.__name__, sorted(have)))


def blend(mode):
    B = ls.BlendingMode
    return pick(B, 'normal') if mode == 'normal' else pick(B, 'multiply') if mode == 'multiply' else pick(B, 'colordodge', 'dodge')


def srgb(hexa):
    'typed hex color -> the color object Painter wants'
    v = [int(hexa.lstrip('#')[i:i + 2], 16) / 255. for i in (0, 2, 4)]
    return cm.Color(*v)


def load(path):
    'picture file -> resource stored inside the project'
    return sp.resource.import_project_resource(path, sp.resource.Usage.TEXTURE).identifier()


def fill(where, name, color=None, picture=None, mode='normal', mask=None, levels=None, on=True):
    n = ls.insert_fill(where)
    n.set_name(name)
    n.active_channels = {BASE}
    n.set_source(BASE, load(picture) if picture else srgb(color or '#808080'))
    if mode != 'normal':
        n.set_blending_mode(blend(mode), BASE)
    if mask:
        n.add_mask(ls.MaskBackground.Black)
        e = ls.insert_fill(ls.InsertPosition.inside_node(n, ls.NodeStack.Mask))
        e.set_source(None, load(mask))
        if levels:
            lv = ls.insert_levels_effect(ls.InsertPosition.inside_node(n, ls.NodeStack.Mask))
            p = lv.get_parameters()
            p.input_min, p.input_max = levels[0], levels[1]
            if len(levels) > 2:
                p.output_min, p.output_max = levels[2], levels[3]
            lv.set_parameters(p)
    if not on:
        n.set_visible(False)
    return n


def group(where, name):
    g = ls.insert_group(where)
    g.set_name(name)
    return g


def unpack(path):
    'a pack is a folder, its layers.json, or the folder as one .zip file (unpacked beside the file)'
    if path.lower().endswith('.json'):
        return os.path.dirname(os.path.dirname(path))
    if not path.lower().endswith('.zip'):
        return path
    out = path[:-4]
    with zipfile.ZipFile(path) as z:
        z.extractall(out)
    inner = [d for d in os.listdir(out) if os.path.exists(os.path.join(out, d, 'layers', 'layers.json'))]
    return os.path.join(out, inner[0]) if inner else out


def pack_files(folder):
    objs = sorted(glob.glob(os.path.join(folder, '*.obj')) + glob.glob(os.path.join(folder, '*.fbx')))
    lj = os.path.join(folder, 'layers', 'layers.json')
    if not objs or not os.path.exists(lj):
        raise IOError('not a hair pack (needs a mesh and layers/layers.json): ' + folder)
    with open(lj) as f:
        return objs[0], json.load(f)


def build_stack(folder, fresh=False, notes=None):
    'all layers into the active texture set, bottom first. fresh = the plugin made this project, so its empty first layer can go'
    _, info = pack_files(folder)
    stack = sp.textureset.get_active_stack()
    old = ls.get_root_layer_nodes(stack) if fresh else []
    notes = notes if notes is not None else []
    top = ls.InsertPosition.from_textureset_stack(stack)
    L, M = os.path.join(folder, 'layers'), os.path.join(folder, 'maps')
    j = lambda d, f: os.path.join(d, f)
    count = 0
    with ls.ScopedModification('Hair layers'):
        g = group(top, 'Hair paint')
        inside = lambda node: ls.InsertPosition.inside_node(node, ls.NodeStack.Substack)
        for l in info['layers']:
            fill(inside(g), l['name'], l.get('color'), j(L, l['picture']) if l.get('picture') else None, l['mode'], j(L, l['mask']) if l.get('mask') else None)
            count += 1
        k = group(top, 'Knobs (switch on, move the Levels in the mask)')
        try:
            k.set_blending_mode(pick(ls.BlendingMode, 'passthrough'), BASE)
        except Exception:
            pass
        m = lambda n: j(M, n + '.png')
        for a in (dict(name='Shadow between locks', color='#000000', mode='multiply', mask='occlusion', levels=(.35, .95, .6, 0.)),
                  dict(name='Darker strands', color='#4A4A4A', mode='multiply', mask='strands', levels=(0., .35, 1., 0.)),
                  dict(name='Lighter strands', color='#606060', mode='dodge', mask='strands', levels=(.62, 1.)),
                  dict(name='Dye by lock length', color='#E0559A', mask='root_to_tip', levels=(.45, .75)),
                  dict(name='Dye by head height', color='#4A90E0', mask='height', levels=(.30, .55, 1., 0.)),
                  dict(name='Ink on lock edges', color='#1A1210', mask='edge', levels=(.70, .85))):
            try:
                a['mask'] = m(a['mask'])
                if os.path.exists(a['mask']):
                    fill(inside(k), on=False, **a)
                    count += 1
            except Exception as e:
                notes.append('knob %s: %r' % (a['name'], e))
        for name, mode in (('By hand: shadows', 'multiply'), ('By hand: lights', 'normal'), ('By hand: ink and strands', 'normal')):
            p = ls.insert_paint(top)
            p.set_name(name)
            if mode != 'normal':
                p.set_blending_mode(blend(mode), BASE)
            count += 1
        for n in old:
            ls.delete_node(n)
    return count


def export_color(folder, name='hair_painter_color', size=10):
    ts = sp.textureset.all_texture_sets()[0]
    tn = ts.name() if callable(ts.name) else ts.name
    par = dict(fileFormat='png', bitDepth='8', dithering=False, sizeLog2=size, paddingAlgorithm='infinite', dilationDistance=16)
    maps = [dict(fileName=name, channels=[dict(destChannel=c, srcChannel=c, srcMapType='documentMap', srcMapName='baseColor') for c in 'RGB'], parameters=par)]
    r = sp.export.export_project_textures(dict(exportPath=folder, exportShaderParams=False, defaultExportPreset='hair', exportPresets=[dict(name='hair', maps=maps)], exportList=[dict(rootPath=tn)], exportParameters=[dict(parameters=par)]))
    return [f for v in r.textures.values() for f in v]


def new_name(path):
    'an existing project file is never written over: name.spp, name_2.spp, name_3.spp'
    a, b = os.path.splitext(path)
    n = 2
    while os.path.exists(path):
        path = '%s_%d%s' % (a, n, b)
        n += 1
    return path


def start(folder, save=None, export=None, report=None, close=False):
    'new project from the pack, or add the layers to the open project'
    folder = unpack(folder)
    mesh, info = pack_files(folder)
    fresh = not sp.project.is_open()
    STATE['todo'] = dict(folder=folder, save=save, export=export, report=report, fresh=fresh, close=close and fresh)
    if sp.project.is_open():
        finish()
        return
    sp.project.create(mesh, settings=sp.project.Settings(default_texture_resolution=int(info.get('size', 1024))))


def finish(*_):
    'runs once the project is ready'
    t, STATE['todo'] = STATE['todo'], None
    if not t:
        return
    out = []
    try:
        notes = []
        out.append('layers built: %d' % build_stack(t['folder'], t['fresh'], notes))
        out += notes
        if t['save']:
            sp.project.save_as(t['save'])
            out.append('saved: ' + t['save'])
        if t['export']:
            out += ['exported: ' + f for f in export_color(t['export'])]
        out.append('OK')
    except Exception:
        out.append('FAILED\n' + traceback.format_exc())
    log.info('Hair Layers: ' + ' | '.join(out))
    if t['report']:
        with open(t['report'], 'w') as f:
            f.write('\n'.join(out))
    if t['fresh'] and t['report'] and (t['close'] or out[-1] != 'OK'):
        sp.project.close()


def ready(e=None):
    if STATE['todo']:
        sp.project.execute_when_not_busy(finish)


def own_project(folder):
    'the open project may be replaced only if it lies in the hair pack folder and nothing in it is unsaved'
    f = os.path.normcase(os.path.abspath(sp.project.file_path() or '?'))
    return f.startswith(os.path.normcase(os.path.abspath(folder)) + os.sep) and not sp.project.needs_saving()


def look_for_jobs():
    try:
        n = os.path.join(HERE, 'hair_layers_jobs.txt')
        if STATE['todo'] or not os.path.exists(n):
            return
        t = os.path.getmtime(__file__)
        if STATE.setdefault('version', t) != t:
            STATE['timer'].stop()
            QtCore.QTimer.singleShot(50, lambda: substance_painter_plugins.reload_plugin(sys.modules[__name__]))
            return
        if sp.project.is_open() and not own_project(os.path.dirname(open(n).read().strip())):
            return
        with open(n) as f:
            folder = f.read().strip()
        if not STATE.get('hello'):
            STATE['hello'] = True
            with open(os.path.join(folder, 'plugin_status.txt'), 'w') as f:
                f.write('Hair Layers is running\nPainter %s\nblend modes: %s' % (sp.application.version_info(), sorted(ls.BlendingMode.__members__)))
        for p in sorted(glob.glob(os.path.join(folder, '*.json'))):
            done = p[:-5] + '.done.txt'
            if os.path.exists(done):
                continue
            if sp.project.is_open():
                sp.project.close()
                return
            with open(done, 'w') as f:
                f.write('started')
            try:
                with open(p) as f:
                    d = json.load(f)
                save = d.get('save')
                start(d['pack'], save if d.get('overwrite') or not save else new_name(save), d.get('export'), done, bool(d.get('close')))
            except Exception:
                STATE['todo'] = None
                with open(done, 'w') as f:
                    f.write('FAILED\n' + traceback.format_exc())
            return
    except Exception:
        log.warning('Hair Layers: ' + traceback.format_exc())


def panel():
    w = QtWidgets.QWidget()
    w.setObjectName('HairLayers')
    w.setWindowTitle('Hair Layers')
    v = QtWidgets.QVBoxLayout(w)
    msg = QtWidgets.QLabel('Pick the .zip or the layers.json that Hair Paint wrote.')
    msg.setWordWrap(True)

    def go():
        d = QtWidgets.QFileDialog.getOpenFileName(w, 'Hair pack: the .zip or layers/layers.json', '', 'Hair pack (*.zip layers.json)')[0]
        if d:
            try:
                start(d)
                msg.setText('Building ' + os.path.basename(unpack(d) if d.endswith('.json') else d) + ' ...')
            except Exception as e:
                STATE['todo'] = None
                msg.setText(str(e))

    def out():
        d = QtWidgets.QFileDialog.getExistingDirectory(w, 'Export the color map to')
        if d:
            try:
                msg.setText('\n'.join(export_color(d)))
            except Exception as e:
                msg.setText(str(e))
    for label, fn in (('Open hair pack', go), ('Export color map', out)):
        b = QtWidgets.QPushButton(label)
        b.clicked.connect(fn)
        v.addWidget(b)
    v.addWidget(msg)
    v.addStretch(1)
    return w


def start_plugin():
    w = panel()
    sp.ui.add_dock_widget(w)
    W.append(w)
    sp.event.DISPATCHER.connect(sp.event.ProjectEditionEntered, ready)
    t = QtCore.QTimer()
    t.timeout.connect(look_for_jobs)
    t.start(3000)
    STATE['timer'] = t


def close_plugin():
    if STATE['timer']:
        STATE['timer'].stop()
    try:
        sp.event.DISPATCHER.disconnect(sp.event.ProjectEditionEntered, ready)
    except Exception:
        pass
    for w in W:
        sp.ui.delete_ui_element(w)
    W.clear()


if __name__ == '__main__':
    start_plugin()
