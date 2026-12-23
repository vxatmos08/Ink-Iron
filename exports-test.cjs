const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert'),{unzipSync}=require('fflate')
;(async()=>{
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:390,height:844}})
const requests=[]
page.on('pageerror',console.error)
page.on('request',r=>{if(/^https?:/.test(r.url())) requests.push(r.url())})
await page.goto(require('url').pathToFileURL(require('path').resolve('dist/index.html')).href)
const sample='Dear Ada,\n\nThe train leaves at midnight.\nBring the map & the key.\n\nYours,\nN.'
await page.evaluate(text=>localStorage.room14=JSON.stringify([text.repeat(12),text].map((text,i)=>({text,id:i+1,date:'23/12/2026'}))),sample)
await page.reload()
await page.waitForSelector('canvas')
await page.click('#files')
for(const i of [0,1]){
await page.locator('summary').nth(i).click()
if(!i)await page.screenshot({path:'archive.jpg'})
for(const type of i?['png','pdf']:['png','pdf','docx','md']){
const [dl]=await Promise.all([page.waitForEvent('download',{timeout:15000}),page.locator('[data-format='+type+']').nth(i).click()])
const bytes=fs.readFileSync(await dl.path())
console.log(dl.suggestedFilename(),bytes.length)
if(type==='md')assert.equal(bytes.toString(),sample)
if(type==='docx')assert(Buffer.from(unzipSync(bytes)['word/document.xml']).toString().includes('map &amp;'))
if(type==='pdf')assert.equal((await require('pdf-lib').PDFDocument.load(bytes)).getPageCount(),i?3:1)
if(type==='png'&&i)assert.equal(Object.keys(unzipSync(bytes)).length,3)
if(type==='png'&&!i){assert.equal(bytes.toString('ascii',1,4),'PNG');fs.writeFileSync('sample.png',bytes)}
}}
assert.deepEqual(requests,[])
await page.locator('article > button').first().click()
await page.waitForTimeout(2200)
assert.equal(await page.inputValue('textarea'),sample)
console.log('PASS')
}finally{await browser.close()}
})()
