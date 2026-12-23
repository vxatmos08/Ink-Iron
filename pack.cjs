const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),url=(f,t)=>'data:'+t+';base64,'+fs.readFileSync(f).toString('base64')
let js=read('app.js').replace('keys.ogg',url('keys.ogg','audio/ogg')).replaceAll('</script','<\\/script')
let html=read('index.html').replace('elite.woff2',url('elite.woff2','font/woff2')).replace('prime.woff2',url('prime.woff2','font/woff2')).replace('src=app.js>',()=>'>\n'+js+'\n')
let notes=['Erika 5 recording, sampled and pitch shifted. Work With Sounds / Konrad Gutkowski, https://commons.wikimedia.org/wiki/File:WWS_Typewriter.ogg CC BY 4.0 https://creativecommons.org/licenses/by/4.0/',...['three/LICENSE','@fontsource/special-elite/LICENSE','@fontsource/courier-prime/LICENSE'].map(x=>read('node_modules/'+x))]
fs.writeFileSync('Room 14.html',html.replace('</html>',()=>'<template>'+notes.join('\n').replaceAll('<','&lt;')+'</template></html>'))

fs.copyFileSync('Room 14.html','Ink and Iron.html')

fs.mkdirSync('dist',{recursive:true})
fs.copyFileSync('Ink and Iron.html','dist/index.html')
