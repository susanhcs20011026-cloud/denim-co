import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {products,collections,filterProducts} from '../src/lib/products.js';
test('12 distinct, bilingual products with complete demo specifications and local images',()=>{
 assert.equal(products.length,12);assert.equal(new Set(products.map(p=>p.id)).size,12);assert.equal(new Set(products.map(p=>p.slug)).size,12);
 for(const p of products){assert.ok(p.name[0]&&p.name[1]&&p.use[0]&&p.use[1]);assert.ok(p.weight>0&&p.width>0&&p.moq>0);assert.ok(collections.some(c=>c[0]===p.collection));assert.ok(existsSync('static'+p.image));}
});
test('search matches English, Chinese, product ID and composition, case-insensitively',()=>{
 assert.deepEqual(filterProducts(products,{query:'dc-001'}).map(p=>p.id),['DC-001']);
 assert.deepEqual(filterProducts(products,{query:'经典靛蓝'}).map(p=>p.id),['DC-001']);
 assert.deepEqual(filterProducts(products,{query:'  HERITAGE INDIGO  '}).map(p=>p.id),['DC-001']);
 assert.ok(filterProducts(products,{query:'lyocell'}).some(p=>p.id==='DC-008'));
});
test('multiple filters combine rather than overwrite each other',()=>{
 assert.deepEqual(filterProducts(products,{collection:'stretch',color:'black',weight:'mid',stretch:'high'}).map(p=>p.id),['DC-009']);
 assert.equal(filterProducts(products,{collection:'selvedge',color:'ecru'}).length,0);
});
test('weight boundaries partition the entire collection without overlap',()=>{
 const light=filterProducts(products,{weight:'light'}),mid=filterProducts(products,{weight:'mid'}),heavy=filterProducts(products,{weight:'heavy'});
 assert.equal(light.length+mid.length+heavy.length,12);assert.ok(mid.some(p=>p.weight===13));assert.ok(light.every(p=>p.weight<9));assert.ok(heavy.every(p=>p.weight>13));
});
test('sorts correctly without changing original editorial order',()=>{
 const ids=products.map(p=>p.id);const asc=filterProducts(products,{sort:'weight-asc'}),desc=filterProducts(products,{sort:'weight-desc'});
 assert.equal(asc[0].id,'DC-005');assert.equal(desc[0].id,'DC-010');assert.deepEqual(products.map(p=>p.id),ids);
});
test('unknown query has an empty state; clearing filters restores all fabrics',()=>{
 assert.equal(filterProducts(products,{query:'nonexistent fabric'}).length,0);assert.equal(filterProducts(products).length,12);
});
