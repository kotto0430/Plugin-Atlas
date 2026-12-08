import re,json,subprocess,collections,sys,unicodedata,csv,io,posixpath
S=sys.argv[1]
git=lambda *a: subprocess.check_output(['git',*a])
files=set(git('ls-tree','-r','--name-only',S,'inventory').decode().splitlines())
def content(f):return git('show',S+':'+f).decode('utf-8-sig')
x=content('index.html')
roster=json.JSONDecoder().raw_decode(x[re.search(r'const catalog\s*=\s*(\[)',x).start(1):])[0]
def norm(v):
 return ' '.join(unicodedata.normalize('NFKC',v or '').casefold().split()) if isinstance(v,str) else ''
def csvrows(f):return csv.DictReader(io.StringIO(content(f)))
byproof=collections.defaultdict(list)
inputfiles=[]
def record(f,x,backing,method):
 n=x.get('display_name') or x.get('name')
 r=x.get('row_id')
 st=x.get('status') or method
 if not norm(n) or not r:return
 if x.get('continuation_of') or any(w in st for w in ('未確定','復元不可','判読困難','要確認','重複')): return
 if n.strip().lower() in ('unreadable','不明','判読不可'):return
 byproof[norm(n)].append((f,r,backing if backing in files else '',st))
for f in sorted(files):
 if re.fullmatch(r'inventory/B00[35689][^/]*/rows\.csv|inventory/B010_travel/page\d+_(?:verified|review)\.csv',f):
  inputfiles.append(f)
  for x in csvrows(f):
   m=re.search(r'p(\d+)',x.get('row_id',''))
   e=x.get('evidence') or (f'evidence/page-{m.group(1)}.png' if m else '')
   img=e if e.startswith('inventory/') else posixpath.join(posixpath.dirname(f),e)
   record(f,x,img,'行台帳')
 elif re.fullmatch(r'inventory/B01[123][^/]*/page\d+\.json',f):
  inputfiles.append(f)
  d=json.loads(content(f))
  for x in d.get('rows',[]):record(f,x,'',d.get('method','ページ転記'))
from urllib.parse import urlsplit
from itertools import chain
from pathlib import Path
# Run from repository root: python3 tools/pdf_inventory/audit_roster_evidence.py SHA OUTPUT_DIR
# Outputs summary.json and rows.json; the checkout is not modified.
R={r['id']:r for r in roster}
assert len(R)==len(roster)==3941
N=collections.defaultdict(list)
for rid,r in R.items():N[norm(r['name'])].append(rid)
def listing(u):
 if not isinstance(u,str):return ''
 p=urlsplit(u)
 if p.scheme!='https' or p.netloc!='chatgpt.com':return ''
 bits=p.path.strip('/').split('/')
 return bits[1] if len(bits)>=2 and bits[0] in ('plugins','apps') else ''
def doc(f):return json.loads(content(f))
def isdetail(f):return bool(f and f.startswith('inventory/plugin_details/') and f in files)
def aud(stem):return next(f for f in files if f.startswith('inventory/roster_audits/'+stem+'_2026-'))
D={}; names=collections.defaultdict(list)
p=subprocess.Popen(['git','cat-file','--batch'],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
for f in sorted(files):
 if not f.startswith('inventory/plugin_details/') or not f.endswith('.json') or 'catalog_name_audit_' in f:continue
 p.stdin.write((S+':'+f+'\n').encode());p.stdin.flush()
 h=p.stdout.readline().split(); d=json.loads(p.stdout.read(int(h[-1])));p.stdout.read(1)
 n=d.get('official_app_name') or d.get('official_name') or d.get('app_name') or d.get('name')
 src=d.get('sources'); src=src if isinstance(src,list) else []
 primary=list(filter(lambda u:isinstance(u,str),(d.get(k) for k in ('source_url','original_description_source','official_url','official_detail_url'))))
 urls=list(dict.fromkeys(chain(primary,(z.get('url') for z in src if isinstance(z,dict)))))
 v=d.get('verification_status') or []
 if isinstance(v,str):v=[v]
 provider=any(isinstance(t,str) and ('提供元説明のみ' in t or '提供元資料のみ' in t or 'provider_documentation_only' in t) for t in v)
 ids={listing(u) for u in urls if listing(u)}
 D[f]={'names':norm(n),'ids':ids,'provider_only_marker':provider}
 if norm(n):names[norm(n)].append(f)
p.stdin.close();p.wait()
assert len(D)>=4070
by=collections.defaultdict(list); refs=collections.defaultdict(set); imported=collections.Counter(); excluded=collections.Counter()
exact=aud('official_roster_id_crosswalk')
def add(rid,f,kind,path=None,pos=None,st=None,ident=None):
 if rid not in R:return
 if path and not isdetail(path):return
 ref=[f,kind,path,pos,st,ident]
 if ref not in by[rid]:by[rid].append(ref); imported[f]+=1
x=doc(exact)
for e in x['rows']:
 k=e['roster_id']; assert k in R and norm(e['display_name'])==norm(R[k]['name'])
 for hit in e.get('hits',[]):
  pth=hit['detail_path']
  if pth in D and k in D[pth]['ids'] and not D[pth]['provider_only_marker']:
   add(k,exact,'official_roster_id',pth,st=e['status'],ident=k)
assert sum(bool(e) for e in by.values())==120
basic=r'(communication|business|entertainment|education|travel|finance|health)(?:_recheck)?_\d+_20\d\d-\d\d-\d\d\.json'
grouptab={'communication':'inventory/B005_communication/rows.csv','health':'inventory/B008_health/rows.csv','finance':'inventory/B009_finance/rows.csv'}
def chosen(k,n,pos,f,explicit_only=False):
 ns=N[norm(n)]
 if k and k in ns:return k
 if k and k in R:
  excluded['declared_roster_id_title_mismatch']+=1;return None
 if len(ns)==1 and not explicit_only:return ns[0]
 if ns:excluded['ambiguous_roster_title_without_id']+=1
def classif(st):
 if 'scope_hold' in st:return 'scope_hold'
 if 'provider' in st or 'publisher' in st:return 'provider_only'
 if 'hold' in st or 'pending' in st or 'unresolved' in st:return 'hold'
 if st in ('official_card','official_card_name_variant','current_card_variant','current_card_same_name','current_card_with_history_unverified') or st.startswith('current_official_card'):return 'current_card'
 return 'position_linked_name_candidate'
for f in sorted(files):
 if not f.startswith('inventory/roster_audits/'):continue
 basename=f.rsplit('/',1)[-1]; m=re.fullmatch(basic,basename)
 if m or basename.startswith('pdf_image_candidate_recheck_'):
  data=doc(f)
  for r in data.get('rows') or data.get('items') or data.get('records') or []:
   if not isinstance(r,dict):continue
   h=r.get('historical_evidence') or {}
   if not isinstance(h,dict):h={}
   n=r.get('roster_name') or r.get('display_name') or r.get('name') or r.get('pdf_title') or h.get('snapshot_name')
   pos=h.get('row_id') or r.get('row_id')
   table=h.get('file')
   if not table and m:
    prefix={'business':'inventory/B013_','education':'inventory/B012_','entertainment':'inventory/B011_','travel':'inventory/B010_'}
    if m[1] in prefix:
     tables={q[0] for q in byproof[norm(n)] if q[0].startswith(prefix[m[1]]) and q[1]==pos}
     if len(tables)==1:table=next(iter(tables))
   pth=r.get('detail_path'); st=r.get('source_kind') or r.get('status') or ''
   k=chosen(r.get('roster_id'),n,pos,f)
   if not k or not pos or not isinstance(st,str):continue
   if not any((q[0]==table or q[2]==table) and q[1]==pos for q in byproof[norm(n)]):continue
   kind=classif(st)
   if kind not in ('hold','scope_hold') and not isdetail(pth):continue
   u=r.get('source_url') or r.get('official_url') or r.get('url') or r.get('candidate_source')
   ident=listing(u) or None
   if kind=='current_card' and (not ident or ident not in D[pth]['ids']):
    excluded['current_card_url_not_repeated_in_detail']+=1
    kind='position_linked_name_candidate';ident=None
   if kind=='current_card' and D[pth]['provider_only_marker']:kind='provider_only'; ident=None
   add(k,f,kind,pth,pos,st,ident)
   c=r.get('historical_chrome_evidence') or {}
   if isinstance(c,dict) and c.get('file') in files and ident and listing(c.get('url'))==ident and re.fullmatch(r'(?:plugin_asdk_app_|plugins_)[a-f0-9]{32}',ident) and kind=='current_card':
    add(k,f,'separate_archived_chrome_id',pth,pos,st,ident)
 if basename.startswith('entertainment_chrome_id_recheck_'):
  for r in doc(f)['rows']:
   if 'name_matched_roster_ids' in r:
    ident=listing(r['url']); pth=r.get('detail_path'); n=r['name']
    if pth not in D or ident not in D[pth]['ids'] or ident!=r['archived_chrome_id']:continue
    archive=next((f0 for f0 in sorted(files) if f0.startswith('inventory/B011_entertainment/chrome_scroll_') and any(o['url']==r['url'] and norm(o['name'])==norm(n) for o in doc(f0)['links'])),None)
    if not archive or not any(listing(o['url'])==ident and norm(o['name'])==norm(n) for o in r['current_public_observations']):continue
    for k0 in r['name_matched_roster_ids']:
     k=chosen(k0,n,None,f,True)
     if not k:continue
     for pos in r['pdf_rows']:
      if not any(q[0].startswith('inventory/B011_entertainment/page') and q[1]==pos for q in byproof[norm(n)]):continue
      add(k,f,'separate_archived_chrome_id',pth,pos,r['status'],ident)
    continue
   if not all(x in r for x in ['roster_id','archived_chrome_exact_url','rechecked_public_card']):continue
   k=chosen(r['roster_id'],r['name'],None,f,True); ident=listing(r['archived_chrome_exact_url'])
   if not k or not ident or ident!=r['archived_chrome_listing_id'] or not any(o['body_observed'] and listing(o['url'])==ident for o in r['rechecked_public_card']):continue
   for e in r['evidence']:
    pth=e['detail_path'];pos=e['source_row']
    if e['archive'] not in files or pth not in D or ident not in D[pth]['ids']:continue
    if not any(q[0]==e['source_table'] and q[1]==pos for q in byproof[norm(r['name'])]):continue
    add(k,f,'separate_archived_chrome_id',pth,pos,r['status'],ident)
local=aud('local_roster_crosswalk')
for r in chain(doc(local)['taglined_pdf_rows'],doc(local)['other_local_rows']):
 k=chosen(r['roster_id'],r['name'],None,local,True)
 if not k:continue
 pth=r.get('detail_path'); st=r.get('status') or r.get('prior_assessment') or 'unresolved'
 us=[r.get('current_card_or_provider_url')]+[z['url'] for z in r.get('current_observations',[])]
 ids={listing(u) for u in us if listing(u)}
 if pth in D:
  ids &= D[pth]['ids']
  kind='provider_only' if D[pth]['provider_only_marker'] or 'provider' in st else 'current_card' if ids else 'position_linked_name_candidate'
 else:kind='hold'
 add(k,local,kind,pth,st=st,ident=next(iter(sorted(ids)),None))
cons={}
for cat,stem in [('communication','communication_consolidated'),('health','health_consolidated_through_recheck5'),('finance','finance_consolidated_through_recheck7')]:
 f=aud(stem); data=doc(f); cons[cat]=f
 for r in data['rows']:
  if isinstance(r,dict):
   name,k,positions,st,pth,u=r['name'],r.get('roster_id'),r['source_row_ids'],r['status'],r.get('detail_path'),r.get('source_url')
   ident=listing(u) or None
  else:
   pos,name,k,st,pth,_=r[:6];positions=[pos];ident=(r[6] or None) if len(r)>6 else None
  k=chosen(k,name,positions[0],f,True)
  if not k:continue
  for pos in positions:
   if not any(q[0]==grouptab[cat] and q[1]==pos for q in byproof[norm(name)]):continue
   kind=classif(st)
   if kind not in ('hold','scope_hold') and not isdetail(pth):continue
   if kind=='current_card':
    if ident is None and len(D[pth]['ids'])==1:ident=next(iter(D[pth]['ids']))
    if not ident or ident not in D[pth]['ids']:
     excluded['consolidated_current_id_missing_or_ambiguous']+=1
     kind='position_linked_name_candidate';ident=None
    if D[pth]['provider_only_marker']:kind='provider_only';ident=None
   add(k,f,kind,pth,pos,st,ident)
 f=cons[cat]
creative=aud('creative_consolidated'); cr=doc(creative)
g=cr['game_maker_name_crosswalk']; k=chosen(g['roster_id'],g['image_display_name'],g['row_id'],creative,True); pth=g['existing_detail_path']; ident=listing(g['original_description']['source_url'])
assert k and pth in D and ident in D[pth]['ids']
add(k,creative,'current_card',pth,g['row_id'],'verified_app_section_title_variant',ident)
for x in cr['reviewed_overrides']:
 for k in x.get('roster_ids',[]):
  if k not in N[norm(x.get('image_title'))]:continue
  for pth in x.get('details',[]):
   if pth in D and norm(x.get('image_title'))==D[pth]['names']:
    add(k,creative,'position_linked_name_candidate',pth,x['row_id'],x['status'])
prod=aud('productivity_b003_baseline')
for r in doc(prod)['priority_recheck']:
 if r.get('display_name') and r.get('roster_id') in N[norm(r['display_name'])] and 'hold' in r.get('status',''):
  add(r['roster_id'],prod,'hold',pos=r['row_id'],st=r['status'])
status_counts=collections.Counter(); cats=collections.defaultdict(collections.Counter); overlays=collections.Counter(); review=collections.defaultdict(list)
old={'no_exact_name_detail':0,'ambiguous_name':0,'one_detail_with_official_card_url':0,'one_detail_without_official_card_url':0}
out=[]
for i,(k,r) in enumerate(R.items(),1):
 key=norm(r['name']); same=names[key]; ev=by[k]; kinds={e[1] for e in ev}; img=[q for q in byproof[key] if q[2]]
 cards={e[-1] for e in ev if e[1] in ('current_card','separate_archived_chrome_id') and e[-1]}
 byfiles=sorted({e[2] for e in ev if e[2]})
 if k.startswith('atlas-pdf-') and not r.get('description'):
  t='no_exact_name_detail' if not same else 'ambiguous_name' if len(same)>1 or len(N[key])>1 else 'one_detail_with_official_card_url' if D[same[0]]['ids'] else 'one_detail_without_official_card_url'
  old[t]+=1
 if 'official_roster_id' in kinds:kind='official_roster_id'
 elif 'scope_hold' in kinds:kind='scope_hold'
 elif len(cards)>1 or len(N[key])>1 or (len(same)>1 and not cards):kind='identity_collision'
 elif 'separate_archived_chrome_id' in kinds:kind='separate_archived_chrome_id'
 elif 'current_card' in kinds:kind='current_card'
 elif 'provider_only' in kinds:kind='provider_only'
 elif 'position_linked_name_candidate' in kinds:kind='position_linked_name_candidate'
 elif same and D[same[0]]['provider_only_marker']:kind='same_title_with_provider_only_detail'
 elif same and D[same[0]]['ids']:kind='same_title_detail_card_url_only'
 elif same:kind='same_title_detail_other'
 elif 'hold' in kinds:kind='prior_hold_without_linked_detail'
 else:kind='no_linked_detail'
 status_counts[kind]+=1; cats[r['category']][kind]+=1
 if same:overlays['at_least_one_same_title_detail']+=1
 if not same and byfiles:overlays['no_same_title_but_position_linked_detail']+=1
 if img:overlays['at_least_one_same_title_row_with_image']+=1
 if not same and not byfiles and img:overlays['no_detail_link_and_same_title_image_row']+=1
 if 'hold' in kinds:overlays['at_least_one_recorded_hold']+=1
 if 'scope_hold' in kinds:overlays['at_least_one_scope_hold']+=1
 if 'separate_archived_chrome_id' in kinds:overlays['archived_chrome_match_including_any_collision']+=1
 if kind=='identity_collision' and cards:overlays['collision_with_position_linked_current_id']+=1
 if len(cards)>1:overlays['multiple_position_linked_card_ids']+=1
 locs=[{'table':q[0],'row_id':q[1],'image':q[2]} for q in img]
 val={'pos':i,'roster_id':k,'name':r['name'],'category':r['category'],'status':kind,'historical_id_confirmed':kind=='official_roster_id','detail_ref':byfiles,'same_title_files':same,'image_rows':locs,'audit_refs':sorted({e[0] for e in ev}),'current_card_ids':sorted(cards)}
 out.append(val)
 if kind=='no_linked_detail' and img:review['image_exact_title_without_previous_detail_or_hold'].append(val)
 if kind=='no_linked_detail' and not img and byproof[key]:review['transcription_exact_title_without_previous_detail_or_hold'].append({**val,'transcription_rows':[q[:2] for q in byproof[key]]})
 if kind=='identity_collision':overlays['any_identity_collision']+=1
 if kind=='identity_collision':review['same_title_collisions'].append(val)
 if kind=='position_linked_name_candidate':
  mismatches=[e for e in ev if e[1]=='position_linked_name_candidate' and classif(e[4] or '')=='current_card']
  if mismatches:review['older_card_reference_not_repeated_or_unique_in_detail'].append({**val,'mismatched_audits':sorted({e[0] for e in mismatches})})
 if kind=='prior_hold_without_linked_detail' and img:review['previous_hold_with_image'].append(val)
assert sum(status_counts.values())==3941 and sum(old.values())==3793 and status_counts['official_roster_id']==120
def fmt(d):return json.dumps(d,ensure_ascii=False,indent=2,sort_keys=False)+'\n'
s={'checked_on':'2026-12-09','timezone':'Asia/Tokyo','baseline_dot_commit':S,'roster_count':3941,'detail_count_excluding_catalog_audit':len(D),'historical_roster_id_matches':120,'summary':status_counts,'by_roster_category':dict(cats),'nonexclusive_checks':overlays,'comparable_3793_title_only_counts':old,'method':[
 '名簿 index.html の固定順とIDを使用。Unicode NFKC・大文字小文字・空白のみ正規化。既存詳細JSONは名前・出典URL・提供元限定の状態フラグのみ参照。登録と実運用は未変更。',
 '120行は名簿の公式掲載IDが既存の同一ID照合表と詳細の公式URLに現れる行。今回は公開画面の再取得ではない。',
 'ローカルIDは旧掲載IDではない。現行カード候補は行資料の位置＋表記または個別照合表＋現存する詳細＋URLで識別。Chrome同IDは別資料でありPDF時点のIDとはしない。',
 '提供元のみと公式カードは別。現行カード候補では複数の照合済みID、または同名名簿行を優先保留。旧行別保留は後日の根拠を消さず別集計。',
 '同名で詳細が1件かつ公式URLがあっても、行とサービスの一致根拠はない。名称・出典が曖昧なものは集計から無理に補わない。除外件数は入力レコード単位、件数比較の同名URL軸は提供元判定とは異なる。'
 ],'input_sources':{'title_tables':inputfiles,'accepted_audit_files':sorted(imported),'excluded_link_attempts':excluded},'next_candidate_sets':{t:{'total':len(v),'sample':v[:12]} for t,v in review.items()},'next':'創作の同名候補から、同一掲載IDの重複記録と別提供元・別IDを分類する。次に旧調査と詳細でURLが整合しない行を再確認。掲載IDが得られない旧画像は未確定のまま扱う。','reproduce':'python3 tools/pdf_inventory/audit_roster_evidence.py '+S+' OUTPUT_DIR','comparison_with_separate_archive':'B011の過去集計24リンクのうち23名簿行を位置・名称・保存済みIDまで再接続。Daily Tarotは24リンクの一つだが、この表では位置資料と名簿表記を直接接続できなかったため現行候補に残す。旧PDFのIDは別。'}
dest=Path(sys.argv[2]);dest.mkdir(parents=True,exist_ok=True)
(dest/'summary.json').write_text(fmt(s),encoding='utf-8')
(dest/'rows.json').write_text(fmt(out),encoding='utf-8')
print(fmt({k:s[k] for k in ('summary','nonexclusive_checks','comparable_3793_title_only_counts')}))
print({k:[(z['category'],z['name']) for z in a[:12]] for k,a in review.items()})
print('accepted',len(imported),'excluded',excluded)
