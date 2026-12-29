import {error} from '@sveltejs/kit';
import {products} from '$lib/products.js';
export function entries(){return products.map(p=>({slug:p.slug}));}
export function load({params}){const product=products.find(p=>p.slug===params.slug);if(!product)error(404,'Fabric not found');return {product};}
