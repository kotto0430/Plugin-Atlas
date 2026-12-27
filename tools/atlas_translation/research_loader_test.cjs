'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),{webcrypto}=require('node:crypto');
const root=path.resolve(__dirname,'../..'),read=file=>fs.readFileSync(path.join(root,file)),dir='data/atlas-research-shards/';
require(path.join(root,'data/atlas-research-loader.js'));
const manifest=JSON.parse(read(dir+'manifest.json')),sandbox={};
vm.runInNewContext(read('data/atlas-research-localized.js').toString(),sandbox);
const canonical=JSON.parse(JSON.stringify(sandbox.atlasResearchV1));
const first=manifest.record_ids[0],other=manifest.groups[manifest.id_to_group[first]][1],secondGroup=Object.keys(manifest.groups).find(g=>g!==manifest.id_to_group[first]),second=manifest.groups[secondGroup][0];
const ref=manifest.refs.ja.details[manifest.id_to_group[first]];
function setup(override){
 const requests=[];
 const loader=globalThis.atlasResearchLoader.create({crypto:webcrypto,fetch:async(file,options)=>{
  requests.push({file,...options});assert(file.startsWith(dir));assert(!file.includes('..'));
  const alternative=await override?.(file,options,requests);
  return alternative??new Response(read(file));
 }});
 return {loader,requests};
}
(async()=>{
 const {loader:L,requests}=setup();
 const [m,index,another]=await Promise.all([L.getManifest(),L.loadIndex('ja'),L.loadIndex('ja')]);
 assert.equal(index,another);assert.equal(requests.length,2);assert.equal(requests[0].cache,'no-cache');assert.equal(requests[1].cache,'force-cache');
 assert.deepEqual(m,manifest);assert(Object.isFrozen(index.aliases));
 assert.deepEqual(index.aliases,Object.fromEntries(Object.entries(canonical.records).map(([id,r])=>[id,r.locales.ja.aliases])));
 assert.equal(await L.loadDetail('ja','unknown'),null);assert.equal(requests.length,2);
 const [a,b]=await Promise.all([L.loadDetail('ja',first),L.loadDetail('ja',other)]);
 assert.equal(requests.length,3);assert.equal(a.item.description,canonical.records[first].locales.ja.description);assert.equal(b.item.aliases,index.aliases[other]);
 assert.equal(await L.loadDetail('ja',first),a);assert.equal(requests.length,3);
 await L.loadDetail('ja',second);assert.equal(requests.length,4);
 const [fr,ko]=await Promise.all([L.loadIndex('fr'),L.loadIndex('ko')]);assert.equal(requests.length,6);assert.equal(fr.language,'fr');assert.equal(ko.language,'ko');
 assert.equal((await L.loadDetail('fr',first)).item.description,canonical.records[first].locales.fr.description);assert.equal(requests.length,7);
 const all=await L.loadAll();assert.deepEqual(all,canonical);assert.equal(JSON.stringify(all),JSON.stringify(canonical));assert.equal(requests.length,28);await L.loadAll();assert.equal(requests.length,28);
 assert(requests.every(r=>r.credentials==='same-origin'));assert(!requests.some(r=>r.file.includes('localized.js')));
 await assert.rejects(L.loadIndex('xx'),/unsupported/);
 let fail=true;const a1=setup((file)=>file===dir+ref.file&&fail?(fail=false,new Response('missing',{status:404})):null);
 await assert.rejects(a1.loader.loadDetail('ja',first),/HTTP 404/);
 assert.equal((await a1.loader.loadDetail('ja',first)).name,canonical.records[first].name);
 assert.equal(a1.requests.at(-1).cache,'reload');
 // Same-size corruption must fail hash, and retry must recover. No crypto fallback is never used here.
 fail=true;const a2=setup(file=>file===dir+ref.file&&fail?(fail=false,(()=>{const bytes=read(file);bytes[10]^=1;return new Response(bytes)})()):null);
 await assert.rejects(a2.loader.loadDetail('ja',first),/checksum mismatch/);
 assert.equal((await a2.loader.loadDetail('ja',first)).name,canonical.records[first].name);assert.equal(a2.requests.at(-1).cache,'reload');
 // Manifest rejects out-of-directory file refs before any shard fetch.
 fail=true;const a3=setup(file=>file.endsWith('/manifest.json')&&fail?(fail=false,(()=>{const m=JSON.parse(JSON.stringify(manifest));m.refs.ja.index.file='../wrong.json';return new Response(JSON.stringify(m))})()):null);
 await assert.rejects(a3.loader.loadIndex('ja'),/invalid file reference/);assert.equal(a3.requests.length,1);
 await a3.loader.loadIndex('ja');assert.equal(a3.requests[1].cache,'reload');
 // A partial export fails rather than silently returning a mixture.
 const last=manifest.refs.ko.details[Object.keys(manifest.groups).at(-1)].file;
 fail=true;const a4=setup(file=>file===dir+last&&fail?new Response('offline',{status:503}):null);
 await assert.rejects(a4.loader.loadAll(),/HTTP 503/);fail=false;assert.deepEqual(await a4.loader.loadAll(),canonical);
 assert.equal(a4.requests.filter(r=>r.file===dir+last).length,2);assert.equal(a4.requests.at(-1).cache,'reload');
 // Insecure local HTTP: schema/byte/ID validation still runs, but no hash claims.
 const weak=globalThis.atlasResearchLoader.create({crypto:null,fetch:async file=>new Response(read(file))});
 assert.deepEqual(await weak.loadAll(),canonical);
 console.log(JSON.stringify({test:'node_mock_fetch_not_browser',records:manifest.record_ids.length,languages:9,coldRequests:2,firstDetailAdditionalRequests:1,concurrentGroupDedup:true,unknownIdNoRequest:true,allExportRequests:28,byteIdenticalCanonicalExport:true,cacheRetry:true,checksumReject:true,manifestPathReject:true,failedExportReject:true,nonSecureSchemaFallback:true,monolithicNetworkRequests:0}));
})().catch(e=>{console.error(e);process.exitCode=1});
