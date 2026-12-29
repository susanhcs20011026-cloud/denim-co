<script>
 import {photographs} from '$lib/photographs.js';
 export let photo='folds';export let fallback='/images/hero.svg';export let alt='';export let width=1100;export let height=1200;export let eager=false;
 let failed=false;
 $: source=failed?fallback:photographs[photo].url;
</script>
<img class="editorial-photo" data-photo-id={photographs[photo].id} data-fallback={failed?'true':'false'} src={source} {alt} {width} {height} loading={eager?'eager':'lazy'} fetchpriority={eager?'high':'auto'} referrerpolicy="no-referrer" onerror={()=>{failed=true;}}/>
