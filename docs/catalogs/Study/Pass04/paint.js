// Flat orthographic previews of the evaluated models with real quad edges.
function bytes(b){
 if(typeof Buffer!=='undefined')return Buffer.from(b,'base64')
 return Uint8Array.from(atob(b),c=>c.charCodeAt(0))
}
function mesh([v,f,big],j){
 let a=bytes(v),b=bytes(f)
 return [new Int16Array(a.buffer,a.byteOffset,a.byteLength/2),big?new Uint32Array(b.buffer,b.byteOffset,b.byteLength/4):new Uint16Array(b.buffer,b.byteOffset,b.byteLength/2),j==1?4:3]
}
function drawMesh([verts,idx,step],w,yaw,pitch,scale=1,wire=false,edges=false){
 let a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch)
 const P=new Float32Array(verts.length),zbuf=new Float32Array(w*w).fill(1e7)
 const rgba=new Uint8ClampedArray(4*w*w),m=scale*w/67000
 for(let i=0;i<P.length;i+=3){
  let x=m*verts[i],y=m*verts[i+1],z=m*verts[i+2],v=y*a-x*b
  P[i]=w/2+x*a+y*b; P[i+1]=w/2-z*c+v*d; P[i+2]=v*c+z*d
 }
 let rims
 if(edges){
  rims=new Map()
  for(let i=0;i<idx.length;i+=step)for(let h=0;h<step;h++){
   let x=idx[i+h],y=idx[i+(h+1)%step],k=Math.min(x,y)*1000000+Math.max(x,y)
   rims.set(k,(rims.get(k)||0)+1)
  }
 }
 function tri(I,J,K,diag){
  let x=P[I],y=P[I+1],z=P[I+2],u=P[J]-x,v=P[J+1]-y,t=P[J+2]-z,p=P[K]-x,q=P[K+1]-y,r=P[K+2]-z
  let D=u*q-v*p
  if(Math.abs(D)<.0001)return
  let nx=v*r-t*q,ny=t*p-u*r
  let L=103+130*Math.max(0,(.48*nx+.66*ny+.58*D)*Math.sign(D)/Math.sqrt(nx*nx+ny*ny+D*D))
  let x0=Math.max(0,Math.ceil(x+Math.min(0,u,p))),x1=Math.min(w-1,x+Math.max(0,u,p))
  let y0=Math.max(0,Math.ceil(y+Math.min(0,v,q))),y1=Math.min(w-1,y+Math.max(0,v,q))
  let A=0,B=0,C=0,T=0,U=0,V=0
  if(wire||edges){
   A=diag==1?0:.48*Math.sqrt(p*p+q*q)/Math.abs(D)
   B=diag==2?0:.48*Math.sqrt(u*u+v*v)/Math.abs(D)
   C=.48*Math.sqrt((u-p)**2+(v-q)**2)/Math.abs(D)
   if(edges){
    T=(rims.get(Math.min(I,K)/3*1000000+Math.max(I,K)/3)==1)?A*3:0
    U=(rims.get(Math.min(I,J)/3*1000000+Math.max(I,J)/3)==1)?B*3:0
    V=(rims.get(Math.min(J,K)/3*1000000+Math.max(J,K)/3)==1)?C*3:0
   }
  }
  for(let h=y0;h<=y1;h++)for(let j=x0;j<=x1;j++){
   let f=((j-x)*q-(h-y)*p)/D,g=((h-y)*u-(j-x)*v)/D
   if(f<-.00001||g<-.00001||f+g>1.00001)continue
   let k=h*w+j,dist=z+t*f+r*g
   if(dist>=zbuf[k])continue
   zbuf[k]=dist
   let l=wire&&(f<A||g<B||1-f-g<C)?37:L
   let e=edges&&(f<T||g<U||1-f-g<V)
   rgba[k*4]=e?255:l*.92;rgba[k*4+1]=e?103:l*.98;rgba[k*4+2]=e?61:l*1.04;rgba[k*4+3]=255
  }
 }
 for(let i=0;i<idx.length;i+=step){
  const I=idx[i]*3,J=idx[i+1]*3,K=idx[i+2]*3
  tri(I,J,K,step==4?1:0)
  if(step==4)tri(I,K,idx[i+3]*3,2)
 }
 if(!wire&&!edges){
  for(let y=2;y<w-2;y++)for(let x=2;x<w-2;x++){
   let k=x+y*w,z=zbuf[k];if(z>1e5)continue
   let s=0
   for(let off of [1,w,w-1,w+1]){
    let t=z-zbuf[k+off],u=z-zbuf[k-off]
    if(t>-w*.3&&u>-w*.3)s+=Math.min(1,Math.max(0,(t+u)*.55))
   }
   let factor=1-.075*s
   for(let j=0;j<3;j++)rgba[4*k+j]*=factor
  }
 }
 return rgba
}
