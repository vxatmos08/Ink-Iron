import {blocks} from './photos.js'
﻿import { strToU8, zipSync } from "fflate";

const mime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const xml = body => strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + body);

function escapeText(value) {
  return String(value)
    .replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function paragraph(value, { align = "left", size = 24, color = "382D25",
  font = "Courier New", after = 0, rule = false, bold = false } = {}) {
  const content = escapeText(value).split("\t")
    .map(part => '<w:t xml:space="preserve">' + part + '</w:t>').join("<w:tab/>");
  return `<w:p>
    <w:pPr>
      ${rule ? '<w:pBdr><w:bottom w:val="double" w:sz="6" w:space="7" w:color="916B49"/></w:pBdr>' : ""}
      <w:spacing w:after="${after}" w:line="300" w:lineRule="auto"/>
      <w:jc w:val="${align}"/>
    </w:pPr>
    <w:r><w:rPr>
      <w:rFonts w:ascii="${font}" w:hAnsi="${font}"/>
      ${bold ? "<w:b/>" : ""}
      <w:color w:val="${color}"/>
      <w:sz w:val="${size}"/>
    </w:rPr>${content}</w:r>
  </w:p>`;
}

export async function wordBlob(d) {
  const heading = paragraph("Ink and Iron", {
    align: "center", font: "Georgia", size: 42, bold: true, rule: true, after: 360
  });
  const details = paragraph(`No. ${String(d.id).padStart(4, "0")}   ·   ${d.date}`, {
    align: "right", size: 21, color: "79543B", after: 480
  });
  const media={},rels=[]
  const body=blocks(d).map(p=>{
    if(typeof p==='string')return p.split(/\r\n?|\n/).map(line=>paragraph(line)).join('')
    const i=rels.length+1, name='media/photo'+i+'.jpg'
    media['word/'+name]=Uint8Array.from(atob(p.src.split(',')[1]),v=>v.charCodeAt(0))
    rels.push('<Relationship Id="img'+i+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="'+name+'"/>')
    const scale=Math.min(4700000/p.w,3300000/p.h)
    const dims='cx="'+Math.round(scale*p.w)+'" cy="'+Math.round(scale*p.h)+'"'
    return `<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing>
    <wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
    <wp:extent ${dims}/><wp:docPr id="${i}" name="Photo ${i}"/>
    <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
    <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
    <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
    <pic:nvPicPr><pic:cNvPr id="${i}" name="Photo"/><pic:cNvPicPr/></pic:nvPicPr>
    <pic:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="img${i}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
    <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext ${dims}/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>
    </pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`
  }).join('')
  media['word/_rels/document.xml.rels']=xml('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rels.join('')+'</Relationships>')
  const bytes = zipSync({ ...media,
    "[Content_Types].xml": xml(`
      <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
        <Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Override PartName="/word/document.xml" ContentType="${mime}.main+xml"/>
      </Types>`),
    "_rels/.rels": xml(`
      <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
        <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
      </Relationships>`),
    "word/document.xml": xml(`
      <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:background w:color="FAF3E3"/>
        <w:body>
          ${heading}${details}${body}
          <w:sectPr>
            <w:pgSz w:w="11906" w:h="16838"/>
            <w:pgMar w:top="1440" w:right="1620" w:bottom="1440" w:left="1620"
              w:header="720" w:footer="720" w:gutter="0"/>
          </w:sectPr>
        </w:body>
      </w:document>`)
  });
  return new Blob([bytes], { type: mime });
}
