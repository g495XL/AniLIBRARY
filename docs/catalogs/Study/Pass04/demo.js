const fs=require('fs');eval(fs.readFileSync('paint.js','utf8'))
let id=process.argv[2],w=344
function write(frames){
 let buf=Buffer.alloc(w*w*3*frames.length)
 for(let j=0;j<frames.length;j++){
  let pic=frames[j]
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   let a=4*(x+w*y),b=3*((Math.floor(j/3)*w+y)*3*w+j%3*w+x)
   for(let c=0;c<3;c++)buf[b+c]=pic[a+3]?pic[a+c]:[23,30,39][c]
  }
 }
 fs.writeFileSync('demo'+id+'.ppm',Buffer.concat([Buffer.from('P6\n'+w*3+' '+w*frames.length/3+'\n255\n'),buf]))
}
const d=JSON.parse(fs.readFileSync('demo'+id+'.json')).map(a=>mesh(a,0))
write([[0,0,0],[1.57,0,0],[.8,-.2,0],[3.14,0,0],[0,-1.57,1],[-.36,.35,1]].map(([a,b,k])=>drawMesh(d[k],w,a,b,1.12)))
