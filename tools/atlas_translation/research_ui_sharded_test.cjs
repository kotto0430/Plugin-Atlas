'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'../..'),read=file=>fs.readFileSync(path.join(root,file));
const html=read('index.html').toString(),source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1],loaderSrc=read('data/atlas-research-loader.js').toString(),canonicalSrc=read('data/atlas-research-localized.js').toString();
const dir='data/atlas-research-shards/',manifest=JSON.parse(read(dir+'manifest.json')),first=manifest.record_ids[0],second=manifest.record_ids[1],group=manifest.id_to_group[first];
const canon={};vm.runInNewContext(canonicalSrc,canon);const canonical=JSON.parse(JSON.stringify(canon.atlasResearchV1));
function init({override,language='ja',fileMode=false,clipboard,execCopy=()=>false,initialFavorites=[]}={}){
 const els=new Map();let doc,ctx;
 class E{constructor(){this.value='';this.children=[];this.attrs={};this.dataset={};this.style={};this.options=[{},{}];this.isConnected=true;const s=new Set;this.classList={add:x=>s.add(x),remove:x=>s.delete(x),contains:x=>s.has(x),toggle:(x,v)=>{if(v===undefined)v=!s.has(x);v?s.add(x):s.delete(x);return v}}}
 replaceChildren(){for(const child of this.children)child.detach();this.children=[]}detach(){this.isConnected=false;if(doc.activeElement===this)doc.activeElement=doc.body;for(const child of this.children)child.detach()}append(...x){this.children.push(...x)}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}removeAttribute(k){delete this.attrs[k]}scrollIntoView(){}focus(){doc.activeElement=this}select(){this.focus()}remove(){this.detach()}}
 const get=id=>{if(!els.has(id))els.set(id,new E);return els.get(id)},starter=['comic','mail','used'].map(k=>{const e=new E;e.dataset.starter=k;return e});
 const requests=[],opened=[],scrolls=[],copyAttempts=[],listeners=new Map(),stored=new Map([['pluginAtlasLang_v1',language],['pluginAtlasFavorites_v1',JSON.stringify(initialFavorites)]]);
 doc={getElementById:get,createElement:()=>new E,querySelector:x=>starter.find(e=>x.includes(e.dataset.starter)),querySelectorAll:()=>starter,documentElement:{},body:new E,head:{append(script){requests.push(script.src);setImmediate(()=>{vm.runInContext(canonicalSrc,ctx);script.onload()})}},activeElement:null,addEventListener(type,fn){listeners.set(type,fn)},execCommand(command){copyAttempts.push({command,text:doc.activeElement?.value});return execCopy(command)}};
 ctx=vm.createContext({location:{protocol:fileMode?'file:':'https:'},window:{open:(...args)=>opened.push(args),scrollTo:options=>scrolls.push(options)},document:doc,localStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)},navigator:{languages:[language],clipboard},URL,TextEncoder,TextDecoder,crypto:webcrypto,setTimeout,clearTimeout,fetch:async(file,opt)=>{requests.push(file);const response=await override?.(file,opt);return response??new Response(read(file))},console});
 vm.runInContext(loaderSrc,ctx);vm.runInContext(source,ctx);return {get,requests,opened,stored,scrolls,starter,copyAttempts,keyDown:e=>listeners.get('keydown')?.(e),active:()=>doc.activeElement,run:s=>vm.runInContext(s,ctx)};
}
const wait=async(predicate,message)=>{for(let n=0;n<200;n++){if(predicate())return;await new Promise(r=>setTimeout(r,5))}throw Error(message||'not settled')};
const names=a=>Array.from(a.run('visible().map(p=>p.name)'));
const query=(a,q)=>{a.get('search').value=q;a.get('search').oninput();return names(a)};
const setLang=(a,l)=>a.get('lang').onchange({target:{value:l}});
const open=(a,id)=>a.run('openDetail('+JSON.stringify(id)+')');
const settled=a=>a.get('researchSearchState').classList.contains('hide');
const detailText=a=>a.get('researchBody').children.map(e=>e.textContent||'').join(' ');
let release;
const gate=new Promise(r=>{release=r});
(async()=>{
 const a=init({language:'en',override:file=>file===dir+manifest.refs.ja.index.file?gate:null});
 await wait(()=>settled(a),'initial index');
 assert.equal(a.run('language'),'en');assert.equal(a.requests.length,2);assert.equal(a.requests[1],dir+manifest.refs.en.index.file);
 assert.equal(a.run('catalog.length'),3941);assert.equal(a.get('cards').children.length,3941);
 a.get('search').focus();query(a,'リンク獲得');assert(!settled(a));assert.equal(a.active(),a.get('search'));
 assert(!names(a).includes('Ahrefs'));await wait(()=>a.requests.includes(dir+manifest.refs.ja.index.file),'JA fallback requested');
 // Changing query while Japanese fallback is in flight must not apply to the new query.
 query(a,'Airtable');assert(settled(a));const before=names(a);release();await new Promise(r=>setTimeout(r,30));assert.deepEqual(names(a),before);assert(settled(a));
 query(a,'リンク獲得');await wait(()=>settled(a)&&names(a).includes('Ahrefs'),'fallback result');assert.equal(a.requests.length,3);
 query(a,'営業先調査');assert(names(a).includes('Actively')&&names(a).includes('Meticulate'));assert.equal(a.active(),a.get('search'));
 const cards=a.get('cards').children,idx=cards.findIndex(c=>c.children[0].children[1].children[0].textContent==='Actively'),button=cards[idx].children[1].children[1];
 button.focus();button.onclick();assert.equal(a.active(),a.get('dialogClose'));await wait(()=>detailText(a).includes(canonical.records[first].locales.en.description),'detail');
 assert.equal(a.requests.length,4);assert.equal(a.requests[3],dir+manifest.refs.en.details[group].file);
 assert.equal(a.active(),a.get('dialogClose'));assert.equal(a.get('researchPanel').getAttribute('lang'),'en');
 setLang(a,'ja');assert.equal(a.get('search').value,'営業先調査');await wait(()=>detailText(a).includes(canonical.records[first].locales.ja.description),'JA detail');
 a.run('closeDetail()');assert.equal(a.active().dataset.atlasFocus,'detail:'+first);
 open(a,second);await wait(()=>detailText(a).includes(canonical.records[second].locales.ja.description),'same group');
 assert.equal(a.requests.length,5);a.run('closeDetail()');
 // Explicit full export exact; no monolithic script request in hosted mode.
 a.run('globalThis.capture=null;saveJsonFile=(data,name)=>{globalThis.capture={data,name}}');await a.get('download').onclick();
 assert.equal(a.run('JSON.stringify(capture.data.researchDetails)'),JSON.stringify(canonical));assert.equal(a.requests.length,28);assert(!a.requests.some(x=>x.includes('localized.js')));
 // Failure, retry and stale detail reply after closing/switching app.
 let releaseDetail,fail=true;const delayed=new Promise(r=>{releaseDetail=r});
 const b=init({override:file=>file===dir+manifest.refs.ja.details[group].file&&fail?delayed:null});
 await wait(()=>settled(b));open(b,first);await wait(()=>b.requests.length===3);b.run('closeDetail()');open(b,second);
 releaseDetail(new Response('failed',{status:503}));await wait(()=>detailText(b).includes('取得できません'));assert.equal(b.get('dialogTitle').textContent,canonical.records[second].name);
 assert(b.get('dialogDescription').textContent);fail=false;b.get('researchBody').children[1].onclick();await wait(()=>detailText(b).includes(canonical.records[second].locales.ja.description));
 assert.equal(b.get('dialogTitle').textContent,canonical.records[second].name);assert.equal(b.active(),b.get('dialogClose'));
 // A delayed old-language success cannot replace the newer language's detail.
 let releaseEn;const enGate=new Promise(r=>{releaseEn=r});
 const race=init({language:'en',override:file=>file===dir+manifest.refs.en.details[group].file?enGate:null});
 await wait(()=>settled(race));query(race,'Actively');open(race,first);
 await wait(()=>race.requests.includes(dir+manifest.refs.en.details[group].file));
 setLang(race,'ja');await wait(()=>detailText(race).includes(canonical.records[first].locales.ja.description));
 releaseEn();await new Promise(r=>setTimeout(r,30));
 assert.equal(race.get('researchPanel').getAttribute('lang'),'ja');
 assert(detailText(race).includes(canonical.records[first].locales.ja.description));assert.equal(race.active(),race.get('dialogClose'));
 race.run('closeDetail()');
 // Failed selected index: no broken base search, retry, no swallowed export.
 let indexFail=true;const c=init({override:file=>file===dir+manifest.refs.ja.index.file&&indexFail?new Response('failed',{status:503}):null});
 await wait(()=>!c.get('researchSearchRetry').classList.contains('hide'));assert(query(c,'Airtable').includes('Airtable'));
 await wait(()=>!c.get('researchSearchRetry').classList.contains('hide'));indexFail=false;c.get('researchSearchRetry').onclick();await wait(()=>settled(c));assert.equal(c.active(),c.get('search'));
 // File mode loads old JS only, never the HTTP shards.
 // The full loader round trip has all 1,062 detail records; exercise actual
 // async UI for all nine selected languages and the legacy link (never open it).
 const legacyId='plugin_asdk_app_69e8c7f174a08191a28b6da96c8062c4',legacyUrl='https://chatgpt.com/plugins/datadog-plugin';
 a.run('closeDetail()');
 for(const l of manifest.languages){
  setLang(a,l);await wait(()=>settled(a));open(a,first);await wait(()=>detailText(a).includes(canonical.records[first].locales[l].description));
  assert.equal(a.get('researchPanel').getAttribute('lang'),l);a.run('closeDetail()');
  open(a,legacyId);assert(!a.get('legacyWarning').classList.contains('hide'));assert.equal(a.get('legacySuccessor').getAttribute('href'),legacyUrl);
  assert(a.get('copy').classList.contains('hide'));a.run('closeDetail()');
 }
 assert.equal(a.requests.length,28);
 let exportFail=true;const end=manifest.refs.ko.details[Object.keys(manifest.groups).at(-1)].file;
 const e=init({override:file=>file===dir+end&&exportFail?new Response('failed',{status:503}):null});await wait(()=>settled(e));
 e.run('globalThis.capture=null;saveJsonFile=(data,name)=>{globalThis.capture={data,name}}');await e.get('download').onclick();
 assert.equal(e.run('capture'),null);assert(e.get('researchExportMessage').textContent.includes('失敗'));assert.equal(e.get('download').disabled,false);
 exportFail=false;await e.get('download').onclick();assert.equal(e.run('JSON.stringify(capture.data.researchDetails)'),JSON.stringify(canonical));
 const d=init({fileMode:true});await wait(()=>settled(d));assert.deepEqual(d.requests,['data/atlas-research-localized.js']);assert(query(d,'リンク獲得').includes('Ahrefs'));open(d,first);assert(detailText(d).includes(canonical.records[first].locales.ja.description));





 // Search-width equivalence without modifying the raw query, IDs, or displayed text.
 const normUi=init();await wait(()=>settled(normUi));
 const searchPairs=[['Gmail','Ｇｍａｉｌ'],['Airtable','Ａｉｒtable'],['Gmail','　Ｇｍａｉｌ　'],['メルカリ','ﾒﾙｶﾘ'],['マンガ','ﾏﾝｶﾞ'],['パ','ﾊﾟ']];
 for(const [plain,variant] of searchPairs){
  const baseNames=query(normUi,plain);await wait(()=>settled(normUi));const expected=names(normUi);assert(expected.length>0,'fixture has results: '+plain);
  query(normUi,variant);await wait(()=>settled(normUi));const actual=names(normUi);
  assert(actual.length===expected.length&&actual.every((n,i)=>n===expected[i]),'width equivalence: '+plain+' vs '+variant+' ('+actual.length+' vs '+expected.length+')');
  assert.equal(normUi.get('search').value,variant);assert.deepEqual(actual,expected);
 }
 assert.equal(query(normUi,'Ｇｍａｉｌ')[0],'Gmail');
 for(const [a,b] of [['ＡＢＣ１２３','abc123'],['ﾊﾟﾋﾟﾌﾟﾍﾟﾎﾟ','パピプペポ'],['e\u0301','é'],['①','①'],['²','²'],['ﬀ','ﬀ']]){assert.equal(normUi.run('normalizeSearchText('+JSON.stringify(a)+')'),b)}
 assert.notEqual(normUi.run("normalizeSearchText('é')"),normUi.run("normalizeSearchText('e')"));
 const rawQuery='Ｇｍａｉｌ';query(normUi,rawQuery);await wait(()=>(normUi.get('searchCompletionStatus').textContent||'').startsWith(rawQuery+': '));assert.equal(normUi.get('search').value,rawQuery);
 assert.equal(normUi.requests.length,2,'no extra locale index for normalized Japanese-interface queries');
 const fallbackNorm=init({language:'en'});await wait(()=>settled(fallbackNorm));assert.equal(fallbackNorm.requests.length,2);
 query(fallbackNorm,'ﾘﾝｸ獲得');await wait(()=>settled(fallbackNorm)&&names(fallbackNorm).includes('Ahrefs'));assert.equal(fallbackNorm.requests.length,3);assert(fallbackNorm.requests.includes(dir+manifest.refs.ja.index.file));
 const normalizedFallback=names(fallbackNorm);query(fallbackNorm,'リンク獲得');assert.deepEqual(names(fallbackNorm),normalizedFallback);assert.equal(fallbackNorm.requests.length,3);
 assert.equal(query(fallbackNorm,'ｚｚｙｙｑｘｘｎｏｒｅｓｕｌｔ').length,0);
 console.log(JSON.stringify({fullwidthLatin:true,halfwidthKana:true,voicedKana:true,ideographicSpace:true,canonicalAccent:true,nonWidthCompatibilityPreserved:true,rawQueryAndAnnouncementPreserved:true,sameResultAndRank:true,boundedJapaneseFallback:true,noAdditionalOtherLocaleRequests:true,zeroUnrelatedResults:true,realBrowser:false}));

 // Home is a native button: reset navigation and scroll, retain language and favorites.
 assert(/<button[^>]*id="brandHome"[^>]*type="button"/.test(html));
 let resolveHomeJa;const homeJaGate=new Promise(r=>{resolveHomeJa=r});
 const home=init({language:'fr',initialFavorites:[first,second],override:file=>file===dir+manifest.refs.ja.index.file?homeJaGate:null});
 await wait(()=>settled(home));home.starter[0].onclick();assert(home.run('starterFilter!==null'));home.get('brandHome').onclick();assert.equal(home.run('starterFilter'),null);assert.equal(home.get('search').value,'');assert.equal(home.get('cards').children.length,3941);home.get('starterDismiss').onclick();
 query(home,'リンク獲得');await wait(()=>home.requests.includes(dir+manifest.refs.ja.index.file));
 home.get('myTab').onclick();home.get('mobileCategories').onchange({target:{value:'Sales'}});
 home.get('sort').value='cat';const bh=home.get('brandHome');bh.focus();bh.onclick();
 assert.equal(home.run('view'),'all');assert.equal(home.run('category'),'all');assert.equal(home.run('starterFilter'),null);assert.equal(home.get('search').value,'');assert.equal(home.get('sort').value,'cat');
 assert.equal(home.run('language'),'fr');assert.equal(home.run('JSON.stringify(favorites)'),JSON.stringify([first,second]));assert(home.get('starter').classList.contains('hide'));assert.equal(home.stored.get('pluginAtlasIntroDismissed_v1'),'1');
 assert.equal(home.get('cards').children.length,3941);assert.equal(home.get('exploreTab').getAttribute('aria-pressed'),'true');assert.equal(home.active(),bh);
 assert.equal(JSON.stringify(home.scrolls.at(-1)),JSON.stringify({top:0,left:0,behavior:'auto'}));assert.equal(bh.getAttribute('aria-label'),home.run("'Plugin Atlas: '+homeLabels.fr"));
 await wait(()=>home.get('searchCompletionStatus').textContent===home.get('resultCount').textContent);
 resolveHomeJa();await new Promise(r=>setTimeout(r,350));assert.equal(home.get('searchCompletionStatus').textContent,home.get('resultCount').textContent);assert.equal(home.get('cards').children.length,3941);assert.equal(home.active(),bh);
 // A screen reader can distinguish named actions and toggle state; the star keeps its name while pressed changes.
 const cardFor=(x,id)=>x.get('cards').children.find(c=>c.children[0].children[2].dataset.atlasFocus==='star:'+id);
 let card1=cardFor(home,first),card2=cardFor(home,second);
 const star1=card1.children[0].children[2],star2=card2.children[0].children[2],detail1=card1.children[1].children[1];
 assert.notEqual(star1.getAttribute('aria-label'),star2.getAttribute('aria-label'));assert.equal(star1.getAttribute('aria-pressed'),'true');assert.equal(star2.getAttribute('aria-pressed'),'true');
 assert.equal(star1.textContent,'★');assert(star1.getAttribute('aria-label').includes(canonical.records[first].name));
 assert(detail1.getAttribute('aria-label').includes(detail1.textContent));assert(detail1.getAttribute('aria-label').includes(canonical.records[first].name));
 const starLabel=star1.getAttribute('aria-label');star1.focus();star1.onclick();card1=cardFor(home,first);
 const changed=card1.children[0].children[2];assert.equal(changed.getAttribute('aria-label'),starLabel);assert.equal(changed.getAttribute('aria-pressed'),'false');assert.equal(changed.textContent,'☆');assert.equal(home.active(),changed);changed.onclick();
 assert.equal(cardFor(home,first).children[0].children[2].getAttribute('aria-pressed'),'true');assert.equal(home.active().dataset.atlasFocus,'star:'+first);
 query(home,canonical.records[first].name);
 for(const lang of manifest.languages){setLang(home,lang);const c=cardFor(home,first),star=c.children[0].children[2],detail=c.children[1].children[1];assert.equal(bh.getAttribute('aria-label'),home.run("'Plugin Atlas: '+homeLabels[language]"));assert.equal(star.getAttribute('aria-label'),home.run("t('saved')+': '")+canonical.records[first].name);assert.equal(detail.getAttribute('aria-label'),home.run("t('detail')+': '")+canonical.records[first].name);assert.equal(star.getAttribute('aria-pressed'),'true')}
 console.log(JSON.stringify({nativeHomeButton:true,resetQueryViewCategoryStarter:true,preserveLanguageFavoritesSortDismissal:true,scrollToTop:true,focusPreserved:true,staleSearchAnnouncementIgnored:true,namedStarAndDetails:true,stableToggleLabelAndPressedState:true,nineLocaleActionLabels:true,realBrowser:false,realScreenReader:false}));

 // Import only exact IDs, documented legacy aliases, or unambiguous names when no ID was supplied.
 const fv=init({initialFavorites:[first]});await wait(()=>settled(fv));
 const catId=name=>fv.run('byName.get('+JSON.stringify(name.toLowerCase())+')'),favoritesOf=x=>JSON.parse(x.run('JSON.stringify(favorites)'));
 const gmail=catId('Gmail'),airtable=catId('Airtable'),canva=catId('Canva'),drive=catId('Google Drive'),box=catId('Box'),dropbox=catId('Dropbox'),adkraft=catId('AdKraft');
 const data=apps=>JSON.stringify({format:'plugin-atlas-favorites',version:1,apps});
 const importRaw=(x,raw,size=raw.length)=>x.get('favoritesFile').onchange({target:{files:[{size,text:async()=>raw}],value:'fixture.json'}});
 const importApps=(x,apps)=>importRaw(x,data(apps));
 const unknownId='plugin_asdk_app_fixture_unknown_not_a_roster_id';
 const fixture=[{id:'gmail',name:'Gmail old name'},{id:'airtable',name:'Airtable old name'},{id:canva,name:'Gmail'},{id:'drive',name:'Canva'},{name:'Box'},{id:'',name:'Dropbox'},{id:gmail,name:'Gmail'},{id:unknownId,name:'AdKraft'},{id:'unrecognized-v1-id',name:'AdKraft'},{id:'__proto__',name:'Gmail'},{id:2,name:'Slack'},{name:'no such app'}];
 await importApps(fv,fixture);
 const wanted=[first,gmail,airtable,canva,drive,box,dropbox];
 assert.deepEqual(favoritesOf(fv),wanted,'legacy alias must survive stale name; unknown ID must not match name');
 assert(!favoritesOf(fv).includes(adkraft));assert.deepEqual(JSON.parse(fv.stored.get('pluginAtlasFavorites_v1')),wanted);
 assert(fv.get('favoriteMessage').textContent.includes(fv.run("importUnresolvedLabels.ja.replace('{n}','5')")));
 await importApps(fv,fixture);assert.deepEqual(favoritesOf(fv),wanted);
 for(const lang of manifest.languages){setLang(fv,lang);await importApps(fv,[{id:unknownId,name:'AdKraft'}]);assert.equal(fv.get('favoriteMessage').textContent,fv.run("t('importNoNew')+' · '+importUnresolvedLabels[language].replace('{n}','1')"));assert.deepEqual(favoritesOf(fv),wanted)}
 setLang(fv,'ja');
 await importRaw(fv,'{invalid');assert.equal(fv.get('favoriteMessage').textContent,fv.run("t('importInvalid')"));
 await importRaw(fv,data([]),1048577);assert.equal(fv.get('favoriteMessage').textContent,fv.run("t('importTooBig')"));assert.deepEqual(favoritesOf(fv),wanted);
 fv.run('globalThis.favoriteExport=null;saveJsonFile=(d,n)=>{globalThis.favoriteExport={d,n}}');fv.get('exportFavorites').onclick();
 const exported=JSON.parse(fv.run('JSON.stringify(favoriteExport)'));assert.equal(exported.d.format,'plugin-atlas-favorites');assert.equal(exported.d.version,1);assert.deepEqual(exported.d.apps.map(x=>x.id),wanted);
 const restored=init();await wait(()=>settled(restored));await importRaw(restored,JSON.stringify(exported.d));assert.deepEqual(favoritesOf(restored),wanted);
 const oldStorage=init({initialFavorites:['gmail','gmail','airtable',first]});await wait(()=>settled(oldStorage));assert.deepEqual(favoritesOf(oldStorage),[gmail,airtable,first]);
 const allAliases=JSON.parse(fv.run('JSON.stringify(aliases)'));assert.equal(Object.keys(allAliases).length,42);
 assert(Object.values(allAliases).every(name=>fv.run('catalog.filter(p=>p.name.toLowerCase()==='+JSON.stringify(name.toLowerCase())+').length')===1));
 console.log(JSON.stringify({oldShortIdWithStaleName:true,aliasPrecedesConflictingName:true,exactIdPrecedesName:true,uniqueNameWithoutId:true,unknownIdNotNameMapped:true,prototypeKeyRejected:true,invalidTypeRejected:true,unresolvedStatusNineLanguages:true,duplicatesIgnored:true,existingFavoritesRetained:true,storagePersisted:true,exportV1RoundTrip:true,oldStorageMigrationUnchanged:true,all42AliasesUnique:true,invalidFileRejected:true,sizeLimitRetained:true,realUserFavorites:false}));

 // Copy the chosen Japanese example, distinguish real success and fallback failure, restore focus.
 assert(/id="copyStatus"[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/.test(html));
 const writes=[];let reject=false,legacyResult=false,throwLegacy=false,holdCopy=null;
 const cp=init({clipboard:{writeText:async text=>{writes.push(text);if(holdCopy)return holdCopy;if(reject)throw Error('denied')}},execCopy:()=>{if(throwLegacy)throw Error('denied');return legacyResult}});
 await wait(()=>settled(cp));query(cp,'Gmail');
 const gmailCard=cp.get('cards').children.find(c=>c.children[0].children[1].children[0].textContent==='Gmail'),openGmail=gmailCard.children[1].children[1],copy=cp.get('copy'),status=cp.get('copyStatus');
 openGmail.focus();openGmail.onclick();assert.equal(cp.active(),cp.get('dialogClose'));
 const promptButton=cp.get('exampleList').children[0];assert(promptButton);promptButton.onclick();
 const example=cp.get('dialogPrompt').textContent,buttonLabel=copy.textContent;assert(example.includes('件名'));
 copy.focus();await copy.onclick();assert.equal(writes.at(-1),example);assert.equal(status.textContent,cp.run('copyLabels.ja[0]'));assert.equal(copy.textContent,buttonLabel);assert.equal(cp.active(),copy);
 reject=true;legacyResult=true;await copy.onclick();assert.deepEqual(cp.copyAttempts.at(-1),{command:'copy',text:example});assert.equal(status.textContent,cp.run('copyLabels.ja[0]'));assert.equal(cp.active(),copy);
 legacyResult=false;await copy.onclick();assert.equal(status.textContent,cp.run('copyLabels.ja[1]'));assert.equal(copy.textContent,buttonLabel);assert.equal(cp.active(),copy);
 throwLegacy=true;await copy.onclick();assert.equal(status.textContent,cp.run('copyLabels.ja[1]'));assert.equal(cp.active(),copy);throwLegacy=false;
 let releaseCopy;holdCopy=new Promise((_,rejectCopy)=>{releaseCopy=rejectCopy});const oldCopy=copy.onclick(),beforeFallback=cp.copyAttempts.length;
 cp.get('exampleList').children[1].onclick();assert.equal(status.textContent,'');releaseCopy(Error('denied'));await oldCopy;assert.equal(cp.copyAttempts.length,beforeFallback);assert.equal(status.textContent,'');holdCopy=null;
 for(const lang of manifest.languages){setLang(cp,lang);assert.equal(status.textContent,'');await copy.onclick();assert.equal(status.textContent,cp.run('copyLabels[language][1]'));assert.equal(copy.textContent,cp.run("t('copy')"))}
 setLang(cp,'ja');let resolveCopy;holdCopy=new Promise(r=>{resolveCopy=r});const pending=copy.onclick();let prevented=false;cp.keyDown({key:'Escape',preventDefault(){prevented=true}});assert(prevented);assert.equal(cp.active().dataset.atlasFocus,openGmail.dataset.atlasFocus);resolveCopy();await pending;assert.equal(status.textContent,'');holdCopy=null;
 const unavailable=init({execCopy:()=>false});await wait(()=>settled(unavailable));open(unavailable,first);await unavailable.get('copy').onclick();assert.equal(unavailable.get('copyStatus').textContent,unavailable.run('copyLabels.ja[1]'));
 console.log(JSON.stringify({copyExactJapaneseExample:true,stableLabel:true,clipboardSuccess:true,legacyTrueSuccess:true,legacyFalseFailure:true,legacyThrowFailure:true,clipboardUnavailableFailure:true,staleExampleRejected:true,staleClosedDialogIgnored:true,nineLocaleCopyStatus:true,focusRestored:true,escapeRestoresOpener:true,realClipboard:false,realScreenReader:false}));

 // Persistent result announcement: delayed fallback, stale results, true zero, IME, and partial failure.
 assert(/id="searchCompletionStatus"[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/.test(html));
 const spoken=x=>x.get('searchCompletionStatus').textContent||'';
 let releaseJa;const delayedJa=new Promise(r=>{releaseJa=r});
 const ann=init({language:'en',override:file=>file===dir+manifest.refs.ja.index.file?delayedJa:null});
 await wait(()=>settled(ann));ann.get('search').focus();const initial=spoken(ann);
 query(ann,'リンク獲得');await new Promise(r=>setTimeout(r,350));assert.equal(spoken(ann),initial);assert(!names(ann).includes('Ahrefs'));
 releaseJa();await wait(()=>settled(ann)&&names(ann).includes('Ahrefs'));await wait(()=>spoken(ann)==='リンク獲得: 1 Results');assert.equal(ann.active(),ann.get('search'));
 query(ann,'zzyyqxxnoresult');await wait(()=>spoken(ann)==='zzyyqxxnoresult: 0 Results');
 ann.get('search').oncompositionstart();ann.get('search').value='営業';ann.get('search').oninput({isComposing:true});await new Promise(r=>setTimeout(r,350));assert.equal(spoken(ann),'zzyyqxxnoresult: 0 Results');
 ann.get('search').value='営業先調査';ann.get('search').oncompositionend();await wait(()=>spoken(ann).startsWith('営業先調査: ')&&names(ann).includes('Actively')&&names(ann).includes('Meticulate'));assert.equal(ann.active(),ann.get('search'));
 let failJa=true;const part=init({language:'en',override:file=>file===dir+manifest.refs.ja.index.file&&failJa?new Response('failed',{status:503}):null});
 await wait(()=>settled(part));query(part,'リンク獲得');await wait(()=>spoken(part).includes('results may be incomplete'));assert(spoken(part).startsWith('リンク獲得: 0 Results'));failJa=false;part.get('researchSearchRetry').onclick();await wait(()=>spoken(part)==='リンク獲得: 1 Results');
 let staleRelease;const stale=init({language:'en',override:file=>file===dir+manifest.refs.ja.index.file?new Promise(r=>{staleRelease=r}):null});await wait(()=>settled(stale));query(stale,'リンク獲得');await wait(()=>staleRelease);query(stale,'Airtable');await wait(()=>spoken(stale).startsWith('Airtable: '));const latest=spoken(stale);staleRelease();await new Promise(r=>setTimeout(r,350));assert.equal(spoken(stale),latest);
 for(const l of manifest.languages){setLang(ann,l);query(ann,'zzyyqxxnoresult');await wait(()=>settled(ann));await wait(()=>spoken(ann)==='zzyyqxxnoresult: '+ann.get('resultCount').textContent)}
 console.log(JSON.stringify({searchCompletionStatus:true,delayedJapaneseFallback:true,zero:true,IMEIntermediateSuppressed:true,partialErrorAndRetry:true,staleQueryAnnouncementIgnored:true,nineLocaleCountLabels:true,realScreenReader:false}));
 console.log(JSON.stringify({type:'mock_DOM_fetch_not_browser',roster:3941,startupRequests:2,japaneseFallback:true,queryAndFocusPreserved:true,staleQueryIgnored:true,staleDetailLanguageIgnored:true,detailsOnDemand:true,detailRetry:true,selectedLocaleFailureRetry:true,canonicalExport:true,exportFailureRetry:true,nineLocaleUI:true,nineLocaleLegacy:true,offlineFileFallback:true,hostedMonolithRequests:0}));
})().catch(e=>{console.error(e);process.exitCode=1});
