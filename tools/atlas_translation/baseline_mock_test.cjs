/* Baseline 2026-12-27 JST; index blob 27fc7d17ee843cc9e0651a6c2913c06326f3b9db, unchanged from Terra.
   Run: node tools/atlas_translation/baseline_mock_test.cjs index.html
   This is a mock DOM, not a browser, accessibility tree, or visual layout inspection.
   Executed successfully on cloud Node: 3941 unique IDs and all nine locale render labels.
   Ahrefs -> Ahrefs; 漫画 -> Canva/Higgsfield/MagicPath/Runway;
   メール -> Gmail/iCloud Mail/Outlook Email/Superhuman Mail/Hostinger Mail;
   中古品を探したい -> Mercari/Shop/Shopify; fullwidth Ａｈｒｅｆｓ -> no result.
   All three starter examples returned their expected named candidates.
   Old short Airtable favorite migrated to correct exact ID; My Apps returned Airtable.
   Detail title/description and simulated focus position correct; language changes clear query.
   Both original inline scripts passed node --check. Actual Chromium launch failed because
   the browser executable is absent; Playwright headless-shell download returned HTTP 403.
   Real browser testing still required. No user account, external app, or publication operation.
*/
const vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
const elements=new Map(),stored=new Map([['pluginAtlasFavorites_v1','["airtable"]']]);
class E {
 constructor(){this.value='';this.children=[];this.dataset={};this.attrs={};this.style={};this.options=[{},{}];this.isConnected=true;const s=new Set();this.classList={add:x=>s.add(x),remove:x=>s.delete(x),contains:x=>s.has(x),toggle:(x,v)=>{if(v===undefined)v=!s.has(x);v?s.add(x):s.delete(x);return v}};}
 replaceChildren(){this.children=[]} append(...x){this.children.push(...x)} setAttribute(k,v){this.attrs[k]=v} getAttribute(k){return this.attrs[k]} scrollIntoView(){} focus(){doc.activeElement=this}
}
const get=id=>{if(!elements.has(id))elements.set(id,new E);return elements.get(id)};
const starter=['comic','mail','used'].map(key=>{const el=new E;el.dataset.starter=key;return el});
const doc={getElementById:get,createElement:()=>new E,querySelector:s=>starter.find(e=>s.includes(e.dataset.starter)),querySelectorAll:()=>starter,documentElement:{},body:new E,activeElement:null,addEventListener(){}};
const context=vm.createContext({document:doc,localStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)},navigator:{languages:['ja-JP']},console});
vm.runInContext(source,context);
const run=s=>vm.runInContext(s,context);
const all=run('catalog.length'),unique=run('new Set(catalog.map(x=>x.id)).size'),langs=run('Object.keys(locale)');
const search={};for(const q of ['Ahrefs','漫画','メール','中古品を探したい','Ａｈｒｅｆｓ']){get('search').value=q;get('search').oninput();search[q]=run('visible().slice(0,5).map(x=>x.name)')}
const starterResults={};for(const el of starter){el.onclick();starterResults[el.dataset.starter]=run('visible().map(x=>x.name)')}
get('search').value='漫画';get('search').oninput();get('lang').onchange({target:{value:'en'}});const languageClearsSearch=get('search').value==='';
const favorite=run('favorites.slice()');get('myTab').onclick();const favoriteView=run('visible().map(x=>x.name)');
get('exploreTab').onclick();const selected=run('catalog.find(x=>x.name==="Airtable").id');run(`openDetail(${JSON.stringify(selected)})`);const detail={title:get('dialogTitle').textContent,description:get('dialogDescription').textContent,focus:doc.activeElement===get('dialogClose')};run('closeDetail()');
const langRender=[];for(const l of langs){get('lang').onchange({target:{value:l}});langRender.push({lang:l,documentLang:doc.documentElement.lang,total:get('totalCount').textContent})}
console.log(JSON.stringify({test_type:'node_vm_mock_dom_not_real_browser',all,unique,langs,search,starterResults,languageClearsSearch,favorite,favoriteView,detail,langRender},null,2));

