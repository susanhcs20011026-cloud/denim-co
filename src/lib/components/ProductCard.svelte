<script>import {zh,addProduct,basket} from '$lib/stores.js';import Icon from './Icon.svelte';export let product;</script>
<article class="product-card group">
 <a class="swatch-link" href={'/products/'+product.slug+'/'} aria-label={$zh?product.name[1]:product.name[0]}><img src={product.image} alt={$zh?product.name[1]+' — 演示纹理':product.name[0]+' — illustrative fabric texture'} loading="lazy" width="700" height="800"/><span class="swatch-label">{product.weight} OZ</span><span class="swatch-demo">{$zh?'演示面料':'DEMO FABRIC'}</span><span class="swatch-arrow"><Icon/></span></a>
 <div class="product-meta"><span>{product.id}</span><span>{product.composition[$zh?1:0]}</span></div>
 <div class="product-title"><a href={'/products/'+product.slug+'/'}><h3>{product.name[$zh?1:0]}</h3></a><button class="add-button" class:added={$basket.some(i=>i.id===product.id)} onclick={()=>addProduct(product.id,$zh)} aria-label={($zh?'加入询价：':'Add to inquiry: ')+product.name[$zh?1:0]}><Icon name={$basket.some(i=>i.id===product.id)?'check':'plus'} size={18}/></button></div>
</article>
