const cache=new WeakMap()
export function imageFor(pic){
 if(!cache.has(pic)){
  const img=new Image()
  img.src=pic.src
  cache.set(pic,img)
 }
 return cache.get(pic)
}
export async function makePhoto(file){
 const bmp=await createImageBitmap(file)
 const canvas=document.createElement('canvas')
 const scale=Math.min(1,1100/bmp.width,950/bmp.height)
 const w=canvas.width=Math.max(1,Math.round(bmp.width*scale))
 const h=canvas.height=Math.max(1,Math.round(bmp.height*scale))
 const c=canvas.getContext('2d')
 c.fillStyle='white';c.fillRect(0,0,w,h)
 c.drawImage(bmp,0,0,w,h);bmp.close()
 const data=c.getImageData(0,0,w,h),p=data.data
 for(let i=0;i<p.length;i+=4){
  const l=.299*p[i]+.587*p[i+1]+.114*p[i+2]
  const tone=Math.max(0,Math.min(1,(l-8)/240))
  const fleck=(Math.random()-.5)*24*(1-tone)
  for(let k=0;k<3;k++){
   const sepia=[52,39,31][k]
   p[i+k]=sepia+(255-sepia)*tone+.24*(p[i+k]-l)+fleck
  }
 }
 c.putImageData(data,0,0)
 const pic={src:canvas.toDataURL('image/jpeg',.82),w,h}
 await imageFor(pic).decode()
 return pic
}
export function printPhoto(ctx,pic,x,y,width,height){
 const img=imageFor(pic)
 if(!img.naturalWidth)return
 const scale=Math.min(width/pic.w,height/pic.h)
 const w=pic.w*scale,h=pic.h*scale
 ctx.save()
 ctx.globalCompositeOperation='multiply'
 ctx.globalAlpha=.94
 ctx.drawImage(img,x+(width-w)/2,y+(height-h)/2,w,h)
 ctx.restore()
}
export function blocks(d){
 const list=[]
 let start=0
 for(let i=0;i<d.text.length;i++){
  const pic=d.photos?.[d.text[i]]
  if(!pic)continue
  if(i>start)list.push(d.text.slice(start,i))
  list.push(pic);start=i+1
 }
 if(start<d.text.length||!list.length)list.push(d.text.slice(start))
 return list
}

