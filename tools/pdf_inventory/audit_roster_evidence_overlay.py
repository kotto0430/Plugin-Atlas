"""Replay the existing roster audit, then apply verified position/ID supplements."""
import collections,csv,io,json,re,subprocess,sys,tempfile,unicodedata
from pathlib import Path
from urllib.parse import urlsplit

def run(sha,dest):
 def git(*args): return subprocess.check_output(['git',*args])
 sha=git('rev-parse',sha).decode().strip()
 def load(p): return git('show',sha+':'+p).decode('utf-8-sig')
 def doc(p): return json.loads(load(p))
 prefix='inventory/roster_audits/'
 hist=doc(prefix+'roster_evidence_2026-12-09.json')
 files=set(git('ls-tree','-r','--name-only',sha,'inventory').decode().splitlines())
 with tempfile.TemporaryDirectory() as work:
  script=Path(work)/'original.py'; script.write_text(load('tools/pdf_inventory/audit_roster_evidence.py'))
  subprocess.run([sys.executable,str(script),sha,work],stdout=subprocess.DEVNULL,check=True)
  base=json.loads((Path(work)/'summary.json').read_text()); roster=json.loads((Path(work)/'rows.json').read_text())
 def norm(x):return ' '.join(unicodedata.normalize('NFKC',x or '').casefold().split())
 def ident(u):
  if not isinstance(u,str):return None
  p=urlsplit(u); a=p.path.strip('/').split('/')
  if p.scheme!='https' or p.netloc!='chatgpt.com' or len(a)!=2 or a[0] not in ('plugins','apps'):return None
  return a[1] if re.fullmatch(r'(?:plugin_asdk_app_|plugins_|Plugin_|plugin_connector_(?:1p_)?)[0-9a-f]{32}',a[1]) else None
 byid={r['roster_id']:r for r in roster}
 hits=collections.defaultdict(list); skips=collections.Counter(); used=collections.Counter(); cache={}
 def made(p):
  if p not in cache:cache[p]=doc(p)
  return cache[p]
 def table_row(p,position):
  if p not in files:return None
  if p.endswith('.csv'):
   if p not in cache:cache[p]={x['row_id']:x for x in csv.DictReader(io.StringIO(load(p)))}
   return cache[p].get(position)
  if p not in cache:cache[p]={x['row_id']:x for x in doc(p)['rows'] if x.get('row_id')}
  return cache[p].get(position)
 def add(src,rid,name,table,pos,detail=None,u=None,declared=None,collision=False,defer=False):
  row=byid.get(rid); proof=table_row(table,pos)
  if not row or not proof or norm(row['name'])!=norm(name) or norm(proof.get('display_name') or proof.get('name'))!=norm(name):
   skips[src+'#position_or_title']+=1;return
  if defer:
   hits[rid].append(dict(audit=src,table=table,position=pos,scope_deferred=True));used[src]+=1;return
  if not detail or detail not in files or not detail.startswith('inventory/plugin_details/'):
   skips[src+'#detail_unavailable']+=1;return
  if collision:
   hits[rid].append(dict(audit=src,table=table,position=pos,detail=detail,competing_ids=True));used[src]+=1;return
  i=ident(u)
  if not i or i!=declared:
   skips[src+'#explicit_id_required']+=1;return
  d=made(detail)
  urls=[d.get(k) for k in ('source_url','original_description_source','official_url','official_detail_url')]+[x.get('url') for x in d.get('sources',[]) if isinstance(x,dict)]
  if i not in {ident(x) for x in urls}:
   skips[src+'#id_not_preserved_in_detail']+=1;return
  vs=d.get('verification_status',[])
  if isinstance(vs,str):vs=[vs]
  if any(isinstance(x,str) and any(w in x for w in ('提供元説明のみ','提供元資料のみ','provider_documentation_only')) for x in vs):
   skips[src+'#provider_only_detail']+=1;return
  hits[rid].append(dict(audit=src,table=table,position=pos,detail=detail,official_id=i,official_url=u));used[src]+=1
 for p in sorted(files):
  if not re.fullmatch(r'inventory/roster_audits/(education|travel)_hold_recheck_\d+_2026-12-09\.json',p):continue
  for a in doc(p)['rows']:
   b=a.get('historical_evidence') or {}; st=a.get('source_kind')
   if st not in ('current_official_card','scope_deferred_in_recheck'):continue
   add(p,a.get('roster_id'),a.get('name'),b.get('file',''),b.get('row_id'),a.get('detail_path'),a.get('source_url'),a.get('current_official_plugin_id'),defer=st=='scope_deferred_in_recheck')
 for fn,num in [('health',10),('finance',19)]:
  start=6 if fn=='health' else 8
  for j in range(start,num+1):
   p=prefix+f'{fn}_recheck_{j}_2026-12-09.json'
   for a in doc(p)['rows']:
    b=a.get('historical_evidence') or {}
    if a.get('status')!='current_official_card':continue
    add(p,a.get('roster_id'),a.get('display_name'),b.get('file',''),b.get('row_id'),a.get('detail_path'),a.get('official_url'),a.get('current_official_plugin_id'))
 cr='inventory/B006_creative/rows.csv'
 p=prefix+'creative_existing_detail_recheck_1_2026-12-09.json'
 for a in doc(p)['rows']:add(p,a['roster_id'],a['display_name'],cr,a['image_position'],a['existing_detail_path'],a['official_url'],a['current_official_plugin_id'])
 p=prefix+'creative_same_id_recheck_2_2026-12-09.json'
 for a in doc(p)['rows']:
  for e in a['existing_details']:add(p,a['roster_id'],a['display_name'],cr,a['image_position'],e['path'],a['official_url'],a['current_official_plugin_id'])
 p=prefix+'creative_distinct_id_recheck_3_2026-12-09.json'
 for a in doc(p)['comparisons']:
  for x in a['image_positions']:
   # Record the conflict independently of whether every candidate is currently readable.
   for e in a['candidates']:
    for k in e['existing_detail_evidence']:
     assert e['saved_id'] in x['candidate_ids']
     add(p,x['roster_id'],a['roster_label'],cr,x['image_position'],k['detail_path'],collision=True)
     if e['status']=='current_official_card_body_verified':add(p,x['roster_id'],a['roster_label'],cr,x['image_position'],k['detail_path'],e['official_url'],e['saved_id'])
 p=prefix+'communication_and_handoff_recheck_2026-12-09.json'
 for a in doc(p)['rows']:
  b=a.get('historical_evidence') or {}
  if not a.get('current_official_plugin_id') or not a.get('roster_id'):continue
  for pos in b.get('positions',[]):add(p,a['roster_id'],a['display_name'],b['file'],pos,a.get('existing_detail_path') or a.get('new_detail_path'),a['official_url'],a['current_official_plugin_id'])
 counts=collections.Counter(); cats=collections.defaultdict(collections.Counter); changes=[]; linked_id_count=0
 for r in roster:
  rid=r['roster_id']; old=r['status']; x=hits[rid]; ids=set(r['current_card_ids'])|{e['official_id'] for e in x if 'official_id' in e}
  if any(ident('https://chatgpt.com/plugins/'+i) for i in ids):linked_id_count+=1
  new=old
  if old=='official_roster_id':pass
  elif old=='scope_hold' or any(e.get('scope_deferred') for e in x):new='scope_hold'
  elif len(ids)>1 or any(e.get('competing_ids') for e in x):new='identity_collision'
  elif old in ('separate_archived_chrome_id','current_card'):pass
  elif any('official_id' in e for e in x):
   # The remaining duplicate paths may be disambiguated only if each carries this ID.
   same=r['same_title_files']
   same_identity=lambda p: bool({ident(made(p).get(k)) for k in ('source_url','official_url','original_description_source','official_detail_url')} & ids)
   if old!='identity_collision' or (len(ids)==1 and same and all(same_identity(p) for p in same)):
    new='current_card'
  cats[r['category']][new]+=1;counts[new]+=1
  if x and (new!=old or ids!=set(r['current_card_ids']) or new in ('scope_hold','identity_collision')):
   refs=sorted({e['audit'] for e in x}); paths=sorted({e['detail'] for e in x if 'detail' in e})
   changes.append(dict(pos=r['pos'],roster_id=rid,name=r['name'],category=r['category'],before=old,after=new,explicit_current_ids=sorted(i for i in ids if ident('https://chatgpt.com/plugins/'+i)),supplementary_detail_paths=paths,audit_refs=refs))
 assert sum(counts.values())==len(roster)==3941
 assert counts['official_roster_id']==hist['historical_roster_id_matches']==120
 assert base['detail_count_excluding_catalog_audit']>=4070
 assert counts['scope_hold']>=base['summary']['scope_hold']
 result=dict(checked_on='2026-12-09',timezone='Asia/Tokyo',input_commit=sha,original_snapshot=prefix+'roster_evidence_2026-12-09.json',roster_rows=len(roster),repo_detail_files=base['detail_count_excluding_catalog_audit'],historical_official_id_matches=120,any_linked_explicit_current_ids=linked_id_count,initial_saved_snapshot=hist['summary'],base_replay_current_tree=base['summary'],current_rollup=counts,by_roster_category=cats,recorded_overlay_transitions=dict(collections.Counter(z['before']+' → '+z['after'] for z in changes)),verified_overlay_position_entries_per_audit=dict(sorted(used.items())),not_promoted=dict(sorted(skips.items())),method=['元の全体照合を最新コミットで再実行後、公式本文が追補された位置の根拠を追加。元資料の位置・名簿名・ファイル・明示IDの完全一致を必須とする。','短縮URL・スラッグのみ、提供元だけ、本文取得不可は新たな明示IDに計上しない。同名別IDの競合と範囲保留を優先し、別IDを統合しない。','再集計であり稼働確認・翻訳・公開・過去ID検証の追加ではない。行単位。一つのファイルが全体または全掲載の完了を意味しない。','別途取った位置資料に日付差のある重複が含まれるため、関係するファイル・監査を保存し、元データは置換しない。'],overlay_rows=changes)
 Path(dest).write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps({k:result[k] for k in ('base_replay_current_tree','current_rollup','recorded_overlay_transitions','not_promoted')},ensure_ascii=False))
if __name__=='__main__':run(*sys.argv[1:])
