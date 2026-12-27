'use strict';
// Generated data remains a derivative of the validated pilot builder.
// All current roster IDs/order and original translation batches stay intact.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const DIR='data/atlas-research-shards',MAX_GROUP=100;
const encode=v=>JSON.stringify(v)+'\n',hash=s=>crypto.createHash('sha256').update(s,'utf8').digest('hex');
function createShards(catalog,canonical){
 assert.equal(canonical.schema_version,1);
 const languages=Object.keys(canonical.labels);
 assert.deepEqual(languages,['ja','en','eo','fr','es','de','pt','zh','ko']);
 assert.deepEqual(Object.keys(canonical.notice),languages);
 const catalogIndex=new Map(catalog.map((p,i)=>[p.id,{p,i}]));assert.equal(catalogIndex.size,catalog.length);
 const records=canonical.records,recordIds=Object.keys(records),groupIds={},idToGroup={};
 for(const id of recordIds){
  const r=records[id],entry=catalogIndex.get(id);
  assert(entry&&entry.p.name===r.name&&r.identity_status==='exact_roster_fixed_id'&&r.live_tested===false,'Not an eligible exact roster row: '+id);
  assert.equal(new URL(r.source_url).pathname.split('/').at(-1),id,'URL ID mismatch: '+id);
  assert.deepEqual(Object.keys(r.locales),languages);
  const group=String(Math.floor(entry.i/MAX_GROUP)).padStart(3,'0');idToGroup[id]=group;(groupIds[group]??=[]).push(id);
 }
 const groups=Object.keys(groupIds).sort();for(const group of groups)assert(groupIds[group].length<=MAX_GROUP);
 const files={},refs={};
 const put=(prefix,payload)=>{const content=encode(payload),digest=hash(content),file=prefix+'-'+digest+'.json';files[DIR+'/'+file]=content;return {file,sha256:digest,bytes:Buffer.byteLength(content)}};
 const legacyId='plugin_asdk_app_69e8c7f174a08191a28b6da96c8062c4',successor='https://chatgpt.com/plugins/datadog-plugin';
 const legacy=records[legacyId]?.version==='13.0.0'&&records[legacyId].provider_sources?.includes(successor)?{[legacyId]:{version:'13.0.0',successor_url:successor}}:{};
 for(const lang of languages){
  const aliases={};for(const id of recordIds){const a=records[id].locales[lang].aliases;assert(typeof a==='string'&&a.trim());aliases[id]=a}
  const index=put('index-'+lang,{schema_version:1,kind:'alias_index',language:lang,aliases,labels:canonical.labels[lang],notice:canonical.notice[lang]});
  const details={};
  for(const group of groups){
   const local={};
   for(const id of groupIds[group]){
    const {locales,...metadata}=records[id],item=locales[lang];
    for(const field of ['description','conditions','data','aliases'])assert(typeof item[field]==='string'&&item[field].trim(),id+' '+lang+' '+field);
    local[id]={...metadata,item};
   }
   details[group]=put('details-'+lang+'-'+group,{schema_version:1,kind:'detail_shard',language:lang,group,records:local});
  }
  refs[lang]={index,details};
 }
 const manifest={schema_version:1,kind:'research_shard_manifest',canonical_sha256:hash(encode(canonical)),languages,source_batches:canonical.source_batches,record_ids:recordIds,id_to_group:idToGroup,groups:groupIds,legacy,refs};
 files[DIR+'/manifest.json']=encode(manifest);
 return {manifest,files};
}
function writeShards(root,catalog,canonical){const out=createShards(catalog,canonical);for(const [rel,content] of Object.entries(out.files)){const file=path.join(root,rel);fs.mkdirSync(path.dirname(file),{recursive:true});if(fs.existsSync(file)&&!rel.endsWith('/manifest.json')){assert.equal(fs.readFileSync(file,'utf8'),content,'Immutable shard content mismatch: '+rel);continue}fs.writeFileSync(file,content,'utf8')}return out.manifest}
module.exports={createShards,writeShards,hash,encode,DIR,MAX_GROUP};
