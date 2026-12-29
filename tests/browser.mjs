import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
import {products} from '../src/lib/products.js';
const remote=process.env.SITE_URL;
const server=remote?null:spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173'],{stdio:'pipe'});
let logs='';server?.stderr.on('data',x=>logs+=x);server?.stdout.on('data',x=>logs+=x);
const base=(remote||'http://127.0.0.1:4173').replace(/\/$/,'');let browser;
let assertions=0;function check(value,message){assert.ok(value,message);assertions++;}
try{
 let ready=false;for(let i=0;i<(remote?120:80);i++){try{const r=await fetch(base);if(r.ok&&(!remote||(await r.text()).includes('data-photo-id'))){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,remote?1000:250));}assert.ok(ready,logs);
 browser=await chromium.launch({headless:true});const context=await browser.newContext();const page=await context.newPage();const errors=[];const outbound=[];page.setDefaultTimeout(15000);
 page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if((!r.url().startsWith(base)&&!(r.url().startsWith('https://images.pexels.com/')&&r.resourceType()==='image'))||r.method()!=='GET')outbound.push(r.url())});
 for(const width of [1440,834,390]){
  await page.setViewportSize({width,height:950});await page.goto(base);await page.getByRole('heading',{level:1}).waitFor();
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Home overflows at ${width}`);
  if(width===390){await page.getByRole('button',{name:'Toggle navigation'}).click();await page.locator('header nav').getByRole('link',{name:'Our factory',exact:true}).click();await page.waitForURL('**/factory/');check(await page.getByRole('heading',{level:1}).innerText()==='From thread to possibility.','Mobile navigation');}
 }
 await page.getByRole('button',{name:'切换中文'}).click();check(await page.locator('html').getAttribute('lang')==='zh-CN','Chinese language');await page.reload();await page.getByRole('button',{name:'Switch to English'}).waitFor();check(await page.locator('html').getAttribute('lang')==='zh-CN','Language persistence');await page.getByRole('button',{name:'Switch to English'}).click();
 await page.goto(base+'/products/');await page.locator('.product-card').first().waitFor();check(await page.locator('.product-card').count()===12,'12 products');
 await page.locator('#fabric-search').fill('经典靛蓝');await page.waitForFunction(()=>document.querySelectorAll('.product-card').length===1);check((await page.locator('.product-title h3').innerText())==='Heritage Indigo','Chinese search');
 await page.locator('#fabric-search').fill('DC-001');check(await page.locator('.product-card').count()===1,'SKU search');
 await page.locator('#fabric-search').fill('');await page.getByRole('button',{name:/^Stretch denim/}).click();await page.locator('#color').selectOption('black');await page.locator('#weight').selectOption('mid');await page.locator('#stretch').selectOption('high');await page.waitForFunction(()=>document.querySelectorAll('.product-card').length===1);check(await page.locator('.product-title h3').innerText()==='Performance Flex','Combined filters');
 await page.getByRole('button',{name:/^Reset/}).click();await page.locator('select[aria-label="Sort fabrics"]').selectOption('weight-asc');check(await page.locator('.product-title h3').first().innerText()==='Cloud Light','Weight sort');
 await page.locator('#fabric-search').fill('NOT-A-FABRIC');await page.getByRole('heading',{name:'No fabrics found'}).waitFor();await page.getByRole('button',{name:'Clear all filters'}).click();check(await page.locator('.product-card').count()===12,'Reset empty result');
 for(const name of ['Heritage Indigo','Selvedge No. 02','Heritage Indigo'])await page.getByRole('button',{name:'Add to inquiry: '+name,exact:true}).click();
 await page.goto(base+'/inquiry/');await page.locator('.shortlist-item').first().waitFor();check(await page.locator('.shortlist-item').count()===2,'Multiple fabrics, no duplicates');
 await page.locator('#qty-DC-001').fill('2500');await page.locator('h1').click();await page.reload();await page.locator('#qty-DC-001').waitFor();check(await page.locator('#qty-DC-001').inputValue()==='2500','Quantity persistence');
 await page.getByRole('button',{name:'Remove Heritage Indigo'}).click();check(await page.locator('.shortlist-item').count()===1,'Remove fabric');
 await page.getByRole('link',{name:/Request swatches/}).click();await page.waitForURL('**/inquiry/?type=sample');check(await page.getByRole('radio',{name:'Request swatches',exact:true}).isChecked(),'Same-page sample mode');check(await page.locator('#qty-DC-002').count()===0,'Sample mode hides bulk MOQ input');
 await page.getByRole('button',{name:'Submit demo request'}).click();check(await page.locator('.success-panel').count()===0,'Empty form blocked');
 await page.locator('form input[name=name]').fill('Demo Buyer');await page.locator('form input[name=email]').fill('invalid');check(await page.locator('form input[name=email]').evaluate(el=>el.validity.typeMismatch),'Invalid email blocked');await page.locator('form input[name=email]').fill('buyer@example.com');await page.locator('form input[name=company]').fill('Demo Studio');await page.locator('form input[name=country]').fill('Example Region');await page.locator('form textarea').fill('Demo sample request. No actual delivery.');await page.locator('form input[name=consent]').check();
 check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Inquiry mobile width');await page.getByRole('button',{name:'Submit demo request'}).click();await page.getByRole('heading',{name:'Your demo request is complete.'}).waitFor();check(await page.locator('.reference').innerText().then(x=>x.startsWith('DEMO-')),'Demo confirmation');check(!await page.evaluate(()=>JSON.stringify(localStorage).includes('buyer@example.com')),'No contact data in local storage');
 await page.getByRole('button',{name:'Start another request'}).click();check(await page.locator('form input[name=name]').inputValue()==='','New request clears name');
 await page.goto(base+'/contact/');await page.locator('form').waitFor();await page.locator('form input[name=name]').fill('Demo Buyer');await page.locator('form input[name=email]').fill('buyer@example.com');await page.locator('form textarea').fill('Demo contact message');await page.locator('form input[name=consent]').check();await page.getByRole('button',{name:'Submit demo message'}).click();await page.getByRole('heading',{name:'Your demo message is complete.'}).waitFor();check(true,'Contact form');
 await page.getByRole('button',{name:'Write another message'}).click();await page.locator('.faq summary').first().click();check(await page.locator('.faq details').first().getAttribute('open')!==null,'FAQ expands');
 for(const width of [1440,834,390]){
  await page.setViewportSize({width,height:950});
  for(const path of ['/products/','/products/heritage-indigo/','/factory/','/about/','/contact/','/inquiry/']){await page.goto(base+path);await page.getByRole('heading',{level:1}).waitFor();check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${path} overflows at ${width}`)}
 }
 for(const p of products){await page.goto(base+'/products/'+p.slug+'/');await page.getByRole('heading',{name:p.name[0],exact:true}).waitFor();check(true,'Deep link '+p.slug)}
 await page.goto(base+'/products/heritage-indigo/');await page.getByRole('button',{name:'Texture detail'}).click();check(await page.locator('.detail-image').evaluate(el=>el.classList.contains('close-up')),'Texture toggle');await page.getByRole('button',{name:'Request a swatch'}).click();await page.waitForURL('**/inquiry/?type=sample');check(await page.getByRole('radio',{name:'Request swatches',exact:true}).isChecked(),'Detail sample flow');
 await page.goto(base);for(const img of await page.locator('.editorial-photo').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());check(await img.getAttribute('data-fallback')==='false','Reference photo loads without fallback');check(await img.evaluate(el=>el.naturalWidth>0),'Loaded photo has real pixels')}
 await page.goto(base+'/about/');for(const img of await page.locator('.editorial-photo').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());check(await img.getAttribute('data-fallback')==='false','About reference photo loads')}
 check(errors.length===0,'Browser errors: '+errors.join('\n'));check(outbound.length===0,'Unexpected outbound or non-GET requests: '+outbound.join('\n'));
 console.log(`Browser validation passed: ${assertions} assertions; desktop, tablet and mobile; no runtime errors or outbound form requests.`);
}finally{if(browser)await browser.close();server?.kill('SIGTERM')}
