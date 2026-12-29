import { writable, derived } from 'svelte/store';
import { products } from './products.js';
export const language=writable('en');
export const zh=derived(language,l=>l==='zh');
export const basket=writable([]);
export const toast=writable('');
let timer;
export function notify(message){toast.set(message);clearTimeout(timer);timer=setTimeout(()=>toast.set(''),3500);}
export function addProduct(id, chinese=false){if(!products.some(p=>p.id===id))return;basket.update(items=>items.some(i=>i.id===id)?items:[...items,{id,quantity:products.find(p=>p.id===id)?.moq||1000}]);notify(chinese?'已加入询价清单':'Added to your inquiry list');}
export function removeProduct(id){basket.update(items=>items.filter(i=>i.id!==id));}
export function setQuantity(id,quantity){basket.update(items=>items.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(10000000,Math.floor(Number(quantity)||1)))}:i));}
export function hydrate(){
 try{const l=localStorage.getItem('denim-language');if(l==='zh'||l==='en')language.set(l);const b=JSON.parse(localStorage.getItem('denim-basket')||'[]');if(Array.isArray(b))basket.set(b.filter(i=>products.some(p=>p.id===i.id)&&Number.isFinite(i.quantity)&&i.quantity>0).filter((i,n,a)=>a.findIndex(x=>x.id===i.id)===n));}catch{}
 const a=language.subscribe(l=>{document.documentElement.lang=l==='zh'?'zh-CN':'en';try{localStorage.setItem('denim-language',l)}catch{}});
 const b=basket.subscribe(v=>{try{localStorage.setItem('denim-basket',JSON.stringify(v))}catch{}});return()=>{a();b()};
}
