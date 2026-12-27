/* Plugin Atlas research data: selected-language index, on-demand details, explicit full export.
 * No app connections or user data. The hosted path never loads the monolithic JS.
 * A manifest is pinned for the page session; retry clears only failed requests.
 */
(function (g) {
 'use strict';
 const LANGUAGES=['ja','en','eo','fr','es','de','pt','zh','ko'];
 const DIR='data/atlas-research-shards/';
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const string=x=>typeof x==='string'&&x.trim().length>0;
 const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
 const require=(ok,why)=>{if(!ok)throw new Error('Atlas research: '+why)};
 const sameKeys=(o,keys)=>object(o)&&Object.keys(o).length===keys.length&&keys.every(k=>own(o,k));
 const unique=a=>Array.isArray(a)&&new Set(a).size===a.length;
 const freeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
 function sourceMatches(url,id){
  try{const u=new URL(url);return u.origin==='https://chatgpt.com'&&u.pathname==='/plugins/'+id&&!u.username&&!u.password}catch{return false}
 }
 function https(url){try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
 function checkRef(ref,prefix){
  require(object(ref)&&hex(ref.sha256)&&ref.file===prefix+'-'+ref.sha256+'.json'&&Number.isSafeInteger(ref.bytes)&&ref.bytes>0&&ref.bytes<=20*1024*1024,'invalid file reference');
 }
 function checkManifest(m){
  require(object(m)&&m.kind==='research_shard_manifest'&&m.schema_version===1&&hex(m.canonical_sha256),'invalid manifest');
  require(JSON.stringify(m.languages)===JSON.stringify(LANGUAGES),'invalid language list');
  require(unique(m.source_batches)&&m.source_batches.every(string),'invalid source batches');
  require(unique(m.record_ids)&&m.record_ids.every(id=>typeof id==='string'&&/^[a-zA-Z0-9_~-]+$/.test(id)&&!['__proto__','constructor','prototype'].includes(id)),'invalid record IDs');
  require(sameKeys(m.id_to_group,m.record_ids)&&object(m.groups)&&sameKeys(m.refs,LANGUAGES),'invalid manifest maps');
  const groups=Object.keys(m.groups),seen=new Set();
  for(const key of groups){
   const ids=m.groups[key];require(/^\d{3}$/.test(key)&&unique(ids)&&ids.length>0&&ids.length<=100,'invalid group');
   for(const id of ids){require(own(m.id_to_group,id)&&m.id_to_group[id]===key&&!seen.has(id),'invalid group member');seen.add(id)}
  }
  require(seen.size===m.record_ids.length,'incomplete groups');
  for(const lang of LANGUAGES){
   const entry=m.refs[lang];require(object(entry)&&sameKeys(entry.details,groups),'invalid locale refs');
   checkRef(entry.index,'index-'+lang);
   for(const key of groups)checkRef(entry.details[key],'details-'+lang+'-'+key);
  }
  require(object(m.legacy)&&Object.keys(m.legacy).every(id=>m.record_ids.includes(id)&&object(m.legacy[id])&&string(m.legacy[id].version)&&https(m.legacy[id].successor_url)),'invalid legacy map');
  return m;
 }
 function checkIndex(data,m,lang){
  require(object(data)&&data.schema_version===1&&data.kind==='alias_index'&&data.language===lang,'wrong index');
  require(sameKeys(data.aliases,m.record_ids)&&Object.values(data.aliases).every(string),'invalid aliases');
  require(Array.isArray(data.labels)&&data.labels.length===12&&data.labels.every(string)&&string(data.notice),'invalid labels');
  return data;
 }
 function checkDetail(data,m,lang,group,index){
  require(object(data)&&data.schema_version===1&&data.kind==='detail_shard'&&data.language===lang&&data.group===group,'wrong detail shard');
  require(sameKeys(data.records,m.groups[group]),'invalid detail IDs');
  for(const [id,r] of Object.entries(data.records)){
   require(object(r)&&r.identity_status==='exact_roster_fixed_id'&&r.live_tested===false&&['name','provider','version','checked_on','source_language'].every(k=>string(r[k]))&&sourceMatches(r.source_url,id),'invalid detail identity: '+id);
   require(Array.isArray(r.provider_sources)&&r.provider_sources.every(https),'invalid provider sources');
   const p=r.provider_plan_reference;
   require(p===null||object(p)&&p.scope==='provider_SEO_MCP_not_verified_for_listing'&&string(p.observed_on)&&Array.isArray(p.rows)&&p.rows.every(row=>Array.isArray(row)&&row.length===3&&string(row[0])&&(row[1]===null||Number.isFinite(row[1]))&&Number.isFinite(row[2])),'invalid plan metadata');
   require(sameKeys(r.item,['description','conditions','data','aliases'])&&Object.values(r.item).every(string)&&r.item.aliases===index.aliases[id],'invalid locale item: '+id);
  }
  return data;
 }
 async function sha256(buffer,crypto){
  if(!crypto?.subtle)return null; // Non-secure local HTTP: structural and byte checks still apply.
  const hash=await crypto.subtle.digest('SHA-256',buffer);
  return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('');
 }
 function create({fetch:fetcher=g.fetch?.bind(g),crypto=g.crypto}={}){
  require(typeof fetcher==='function','fetch unavailable');
  let manifestPromise;
  const indexes=new Map(),details=new Map(),failedFiles=new Set();
  const memo=(cache,key,make)=>{
   if(cache.has(key))return cache.get(key);
   const p=Promise.resolve().then(make);cache.set(key,p);
   p.catch(()=>{if(cache.get(key)===p)cache.delete(key)});
   return p;
  };
  async function read(file,ref){
   try{
    const response=await fetcher(DIR+file,{cache:failedFiles.has(file)?'reload':ref?'force-cache':'no-cache',credentials:'same-origin'});
    require(response.ok,'HTTP '+response.status+' for '+file);
    const bytes=await response.arrayBuffer();
    if(ref){require(bytes.byteLength===ref.bytes,'wrong byte length: '+file);const digest=await sha256(bytes,crypto);require(digest===null||digest===ref.sha256,'checksum mismatch: '+file)}
    const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));failedFiles.delete(file);return data;
   }catch(e){failedFiles.add(file);throw e}

  }
  function getManifest(){
   if(!manifestPromise){
    const p=read('manifest.json').then(checkManifest).then(freeze);manifestPromise=p;
    p.catch(()=>{if(manifestPromise===p){manifestPromise=undefined;failedFiles.add('manifest.json')}});
   }
   return manifestPromise;
  }
  async function loadIndex(lang){
   require(LANGUAGES.includes(lang),'unsupported language');
   const m=await getManifest(),ref=m.refs[lang].index;
   return memo(indexes,ref.file,async()=>{try{return freeze(checkIndex(await read(ref.file,ref),m,lang))}catch(e){failedFiles.add(ref.file);throw e}});
  }
  async function loadGroup(lang,group){
   const m=await getManifest();require(LANGUAGES.includes(lang)&&own(m.groups,group),'unknown locale/group');
   const index=await loadIndex(lang),ref=m.refs[lang].details[group];
   return memo(details,ref.file,async()=>{try{return freeze(checkDetail(await read(ref.file,ref),m,lang,group,index))}catch(e){failedFiles.add(ref.file);throw e}});
  }
  async function loadDetail(lang,id){
   require(LANGUAGES.includes(lang),'unsupported language');
   const m=await getManifest();if(!own(m.id_to_group,id))return null;
   const shard=await loadGroup(lang,m.id_to_group[id]);return shard.records[id];
  }
  // Export is explicitly requested: bounded sequential reads, no incomplete result.
  async function loadAll(){
   const m=await getManifest(),out={schema_version:1,source_batches:m.source_batches,labels:{},notice:{},records:{}};
   for(const id of m.record_ids)out.records[id]=null;
   for(const lang of LANGUAGES){
    const idx=await loadIndex(lang);out.labels[lang]=idx.labels;out.notice[lang]=idx.notice;
    for(const group of Object.keys(m.groups)){
     const shard=await loadGroup(lang,group);
     for(const id of m.groups[group]){
      const {item,live_tested,...meta}=shard.records[id];
      if(out.records[id]===null)out.records[id]={...meta,locales:{},live_tested};
      const {locales,live_tested:previousLive,...previousMeta}=out.records[id];
      require(JSON.stringify(meta)===JSON.stringify(previousMeta)&&live_tested===previousLive,'metadata mismatch: '+id);
      locales[lang]=item;
     }
    }
   }
   const digest=await sha256(new TextEncoder().encode(JSON.stringify(out)+'\n'),crypto);
   require(digest===null||digest===m.canonical_sha256,'canonical checksum mismatch');
   return freeze(out);
  }
  return Object.freeze({getManifest,loadIndex,loadDetail,loadAll});
 }
 g.atlasResearchLoader=Object.freeze({create});
})(globalThis);
