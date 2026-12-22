const fs=require('fs')
eval(fs.readFileSync('paint.js','utf8'))
const scope=JSON.parse(fs.readFileSync('scope.json')),files=scope.work.concat(scope.neighbors,Object.keys(scope.groups).map(n=>'set_'+n))
const angles=[[0,0],[1.5708,0],[0,-1.5708],[.76,-.36],[-.71,.48],[2.37,-.24]]
let stats=JSON.parse(fs.readFileSync('v01_outlines.json'))
function save(key,seq){
 let m=seq.map(mesh),s=[]
 for(let [v,f,arity]of m){
  if(f.length%arity||v.length%3||!v.length)throw Error(key)
  for(let k of f)if(k*3>=v.length)throw Error(key)
 }
 let w=152
 for(let [j,[a,b]]of angles.entries()){
  const pics=m.map(model=>drawMesh(model,w,a,b,.78))
  s.push([0,1].map(i=>{
   let count=0,miss=0,extra=0
   for(let k=3;k<pics[2].length;k+=4){
    if(pics[2][k]){count++;if(!pics[i][k])miss++}
    else if(pics[i][k])extra++
   }
   return [count,miss,extra]
  }))
  if(j==0||j==3){
   let img=Buffer.alloc(w*w*3)
   for(let i=0;i<w*w;i++)for(let c=0;c<3;c++)img[3*i+c]=pics[1][4*i+3]?pics[1][4*i+c]:[23,30,39][c]
   fs.writeFileSync('thumb/'+key+'_'+j+'.ppm',Buffer.concat([Buffer.from('P6\n'+w+' '+w+'\n255\n'),img]))
  }
 }
 stats[key]=s
}
function loadShape(k){save(...k)}
fs.mkdirSync('thumb',{recursive:true})
for(let i=0;i<files.length;i++){
 if(!['meshpart352','set_w0'].includes(files[i]))continue; if(i%50==0)console.log(i,new Date().toISOString())
 eval(fs.readFileSync('data/'+files[i]+'.js','utf8'))
}
fs.writeFileSync('outlines.json',JSON.stringify(stats))
console.log(files.length)
