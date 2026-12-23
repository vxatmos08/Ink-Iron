import {blocks} from './photos.js'
import {letterPages} from './letter.js'
import {wordBlob} from './word.js'
import {zipSync} from 'fflate'
import {PDFDocument} from 'pdf-lib'

function png(canvas){
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('PNG encoding failed'))))
}
async function download(d,type){
 const name='Ink-and-Iron-'+String(d.id).padStart(3,'0')
 let blob
 if(type==='md') blob=new Blob([blocks(d).map(p=>typeof p==='string'?p:'\n\n![Photo]('+p.src+')\n\n').join('')],{type:'text/markdown;charset=utf-8'})
 else if(type==='docx') blob=await wordBlob(d)
 else {
  const pages=await letterPages(d)
  if(type==='pdf'){
   const pdf=await PDFDocument.create()
   for(const page of pages){
    const img=await pdf.embedJpg(page.toDataURL('image/jpeg',.94))
    pdf.addPage([595,842]).drawImage(img,{width:595,height:842,x:0,y:0})
   }
   blob=new Blob([await pdf.save()],{type:'application/pdf'})
  }else if(pages.length===1) blob=await png(pages[0])
  else {
   const parts={}
   for(const [i,page] of pages.entries()) parts[name+'-'+String(i+1).padStart(3,'0')+'.png']=new Uint8Array(await (await png(page)).arrayBuffer())
   blob=new Blob([zipSync(parts,{level:0})],{type:'application/zip'})
   type='zip'
  }
 }
 const link=document.createElement('a')
 link.download=name+'.'+type
 link.href=URL.createObjectURL(blob)
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
export function archive(panel,docs,openDoc,title,num){
 panel.hidden=!panel.hidden
 panel.replaceChildren()
 function add(parent,tag,text){
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
 }
 add(panel,'strong',docs.length?'Filed documents':'No documents filed yet')
 add(panel,'p','Saved only in this browser on this device. Download a copy to keep it.')
 for(const d of [...docs].reverse()){
  const row=add(panel,'article','')
  const open=add(row,'button',num(d)+'   '+title(d))
  open.title='Open document'
  open.onclick=()=>openDoc(d)
  const details=add(row,'details','')
  add(details,'summary','Download ↓   ·   '+d.date)
  const actions=add(details,'div','')
  const message=add(details,'small','')
  message.role='status'
  for(const [type,label] of Object.entries({png:'Letter PNG',pdf:'PDF',md:'MD',docx:'Word'})){
   const btn=add(actions,'button',label)
   btn.dataset.format=type
   btn.onclick=async()=>{
    btn.disabled=true
    message.textContent='Preparing download…'
    try{await download(d,type);message.textContent=''}
    catch(e){console.error(e);message.textContent='Export failed. Try MD to save the text.'}
    finally{btn.disabled=false}
   }
  }
 }
}
