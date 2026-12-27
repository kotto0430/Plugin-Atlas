'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),zlib=require('node:zlib');
const {createShards,hash,encode,DIR,MAX_GROUP}=require('./build_research_shards.cjs');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),data=fs.readFileSync(path.join(root,'data/atlas-research-localized.js'),'utf8');
const catalog=JSON.parse(html.split('\n').find(l=>l.startsWith('const catalog=')).slice('const catalog='.length).replace(/;$/,''));
const canonical=JSON.parse(data.split('globalThis.atlasResearchV1 = ')[1].trim().replace(/;$/,''));
const {manifest:m,files}=createShards(catalog,canonical);
assert.equal(catalog.length,3941);assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
assert.equal(m.canonical_sha256,hash(encode(canonical)));assert.deepEqual(m.record_ids,Object.keys(canonical.records));
assert.equal(Object.keys(files).length,1+m.languages.length*(1+Object.keys(m.groups).length));
const load=ref=>{const raw=files[DIR+'/'+ref.file];assert.equal(hash(raw),ref.sha256);assert.equal(Buffer.byteLength(raw),ref.bytes);assert.equal(fs.readFileSync(path.join(root,DIR,ref.file),'utf8'),raw);return JSON.parse(raw)};
const restored={schema_version:1,source_batches:m.source_batches,labels:{},notice:{},records:{}},measurements={};
for(const lang of m.languages){
 const ref=m.refs[lang],idx=load(ref.index);assert.equal(idx.language,lang);assert.equal(idx.kind,'alias_index');restored.labels[lang]=idx.labels;restored.notice[lang]=idx.notice;
 assert.deepEqual(Object.keys(idx.aliases),m.record_ids);
 for(const id of m.record_ids)assert.equal(idx.aliases[id],canonical.records[id].locales[lang].aliases);
 const detailSizes=[];
 for(const [group,ids] of Object.entries(m.groups)){
  assert(ids.length<=MAX_GROUP);const detail=load(ref.details[group]);assert.equal(detail.language,lang);assert.equal(detail.kind,'detail_shard');assert.equal(detail.group,group);assert.deepEqual(Object.keys(detail.records),ids);
  detailSizes.push(ref.details[group].bytes);
  for(const [id,r] of Object.entries(detail.records)){assert.equal(m.id_to_group[id],group);const {item,...meta}=r;assert.equal(item.aliases,idx.aliases[id]);if(!restored.records[id])restored.records[id]={...meta,locales:{}};else{const {locales,...prevMeta}=restored.records[id];assert.deepEqual(meta,prevMeta)}restored.records[id].locales[lang]=item}
 }
 measurements[lang]={indexBytes:ref.index.bytes,indexGzip:zlib.gzipSync(files[DIR+'/'+ref.index.file]).length,maxDetailBytes:Math.max(...detailSizes),detailRequests:detailSizes.length};
}
assert.deepEqual(restored,canonical);assert.equal(fs.readFileSync(path.join(root,DIR,'manifest.json'),'utf8'),files[DIR+'/manifest.json']);
const modified=JSON.parse(JSON.stringify(canonical)),first=m.record_ids[0],firstGroup=m.id_to_group[first];modified.records[first].locales.ja.description+=' test-only modification';const next=createShards(catalog,modified).manifest;
assert.notEqual(next.canonical_sha256,m.canonical_sha256);for(const lang of m.languages){assert.deepEqual(next.refs[lang].index,m.refs[lang].index);for(const group of Object.keys(m.groups)){if(lang==='ja'&&group===firstGroup)assert.notEqual(next.refs[lang].details[group].file,m.refs[lang].details[group].file);else assert.deepEqual(next.refs[lang].details[group],m.refs[lang].details[group])}}
const bad=JSON.parse(JSON.stringify(canonical));bad.records[first].identity_status='name_only';assert.throws(()=>createShards(catalog,bad),/eligible/);
const missing=JSON.parse(JSON.stringify(canonical));delete missing.records[first].locales.ko;assert.throws(()=>createShards(catalog,missing));
console.log(JSON.stringify({type:'node_data_partition_not_browser',roster:catalog.length,records:m.record_ids.length,languages:m.languages.length,groups:Object.fromEntries(Object.entries(m.groups).map(([k,v])=>[k,v.length])),completeRoundTrip:true,immutableChangedShardOnly:true,identityAndMissingLocaleReject:true,fullBytes:Buffer.byteLength(data),fullGzip:zlib.gzipSync(data).length,manifestBytes:Buffer.byteLength(files[DIR+'/manifest.json']),manifestGzip:zlib.gzipSync(files[DIR+'/manifest.json']).length,measurements}));
