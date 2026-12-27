'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1],data=fs.readFileSync(path.join(root,'data/atlas-research-localized.js'),'utf8');
function init(withResearch,stored=new Map([['pluginAtlasFavorites_v1','["airtable"]']])){
 const els=new Map();let doc;
 class E{constructor(){this.value='';this.children=[];this.attrs={};this.dataset={};this.style={};this.options=[{},{}];this.isConnected=true;const s=new Set;this.classList={add:x=>s.add(x),remove:x=>s.delete(x),contains:x=>s.has(x),toggle:(x,v)=>{if(v===undefined)v=!s.has(x);v?s.add(x):s.delete(x);return v}}}replaceChildren(){for(const child of this.children)child.detach();this.children=[]}detach(){this.isConnected=false;if(doc.activeElement===this)doc.activeElement=doc.body;for(const child of this.children)child.detach()}append(...x){this.children.push(...x)}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}removeAttribute(k){delete this.attrs[k]}scrollIntoView(){}focus(){doc.activeElement=this}}
 const get=id=>{if(!els.has(id))els.set(id,new E);return els.get(id)};const starter=['comic','mail','used'].map(k=>{const e=new E;e.dataset.starter=k;return e});
 doc={getElementById:get,createElement:()=>new E,querySelector:x=>starter.find(e=>x.includes(e.dataset.starter)),querySelectorAll:()=>starter,documentElement:{},body:new E,activeElement:null,addEventListener(){}};
 const opened=[];const ctx=vm.createContext({window:{open:(...args)=>opened.push(args)},document:doc,localStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)},navigator:{languages:['ja-JP']},console});
 if(withResearch)vm.runInContext(data,ctx);vm.runInContext(source,ctx);
 return {get,starter,stored,opened,active:()=>doc.activeElement,run:s=>vm.runInContext(s,ctx)};
}
function search(x,q){x.get('search').value=q;x.get('search').oninput();return Array.from(x.run('visible().map(p=>p.name)'))}
function starterSearch(x,key){x.starter.find(e=>e.dataset.starter===key).onclick();return Array.from(x.run('visible().map(p=>p.name)'))}
function favoriteFocusTest(){
 const a=init(true,new Map([['pluginAtlasFavorites_v1','["airtable"]']]));
 const starFor=()=>a.get('cards').children[0]?.children[0]?.children[2];
 search(a,'Airtable');const first=starFor();assert(first);assert.equal(first.textContent,'★');first.focus();first.onclick();const next=starFor();assert.notEqual(next,first);assert.equal(first.isConnected,false);assert.equal(next.textContent,'☆');assert.equal(a.active(),next);
 next.onclick();const added=starFor();assert.equal(added.textContent,'★');assert.equal(a.active(),added);
 a.get('myTab').onclick();const last=starFor();last.focus();last.onclick();assert.equal(a.get('cards').children.length,0);assert.equal(a.active(),a.get('myTab'));
 a.get('exploreTab').onclick();a.get('search').focus();search(a,'Airtable');assert.equal(a.active(),a.get('search'));a.get('sort').focus();a.get('sort').onchange({target:a.get('sort')});assert.equal(a.active(),a.get('sort'));
 return 'focused_star_replaced_and_last_my_favorite_fallback_and_search_sort_unchanged_mock';
}
if(process.argv.includes('--focus-only')){console.log(JSON.stringify({keyboard_focus:favoriteFocusTest(),type:'mock_DOM_not_real_browser'}));process.exit(0)}
const a=init(true),b=init(false),ids=Array.from(a.run('catalog.map(p=>p.id)'));assert.equal(ids.length,3941);assert.equal(new Set(ids).size,3941);
assert.deepEqual(ids,Array.from(b.run('catalog.map(p=>p.id)')));
assert.deepEqual(Array.from(a.run('favorites')),Array.from(b.run('favorites')));
const lang=Array.from(a.run('Object.keys(locale)'));assert.equal(lang.length,9);
const oldSearch={};for(const q of ['Ahrefs','漫画','メール','中古品を探したい']){const old=search(b,q),current=search(a,q);assert.deepEqual(current.filter(x=>old.includes(x)),old,q+' lost/changed prior results');oldSearch[q]={unchanged:JSON.stringify(old)===JSON.stringify(current),added:current.filter(x=>!old.includes(x))};}
for(const k of ['comic','mail','used'])assert.deepEqual(starterSearch(a,k),starterSearch(b,k));
const qs=[['営業地域戦略','Actively'],['リンク獲得','Ahrefs'],['ロードマップ進捗','Airtable'],['画像レイヤー分離','Canva'],['SQL集計','ClickHouse'],['ライブラリドキュメント','Context7'],['離脱分析','Datadog Experiments'],['字幕翻訳','Descript'],['キャラクター参照','fal'],['実装仕様書','Figma'],['会議文字起こし取得','Fireflies'],['コード説明','GitHub'],['予定分析','Google Calendar'],['過去の会議検索','Granola'],['分析スレッド','Hex'],['動画吹替','HeyGen'],['IT支出推計','HG Insights - RGI'],['静止画を動かす','Higgsfield'],['ホスティンガーメール検索','Hostinger Mail'],['取引段階更新','HubSpot'],['iCloud予定確認','iCloud Calendar'],['iCloudメール検索','iCloud Mail'],['メール配信分析','Klaviyo'],['課題の優先順位','Linear'],['文章からWebアプリを作る','Lovable'],['ユーザー導線','MagicPath'],['フィールド値確認','Metabase'],['営業メール下書きレビュー','Meticulate'],['最適投稿時刻','Metricool'],['Power BI図表作成','Microsoft Power BI'],['継続率分析','Mixpanel'],['担当者割り当て','monday.com'],['遅いクエリ分析','MongoDB Atlas'],['自然文データ分析','MotherDuck'],['Postgresスキーマ比較','Neon'],['調査メモ保存','Notion'],['分析モデル探索','Omni'],['API請求閲覧','OpenAI Developers'],['技術SEO監査','OpenSEO'],['発言者付き議事録','Otter.ai'],['Outlook空き時間確認','Outlook Calendar'],['Outlookメール検索','Outlook Email'],['営業シーケンス確認','Outreach'],['録音ライブラリ検索','Plaud'],['プラグイン更新','Plugin Creator'],['機能フラグ管理','PostHog'],['静止画から操作試作','Product Design'],['Railwayデプロイ確認','Railway'],['Redisデータモデル','Redis'],['Renderデプロイ失敗調査','Render'],['Replitアプリ試作','Replit'],['見込み客情報補完','Rox'],['画像内文字翻訳','Runway'],['引用文脈確認','Scite'],['SharePoint資料検索','SharePoint'],['複数店舗から商品検索','Shop'],['割引コード','Shopify'],['競合サイト流入分析','Similarweb'],['Slackチャンネル要約','Slack'],['Snowflakeスキーマ調査','Snowflake'],['割当比率確認','Statsig'],['Stripe決済導入','Stripe'],['時系列タスク整理','Structured'],['Supabase開発支援','Supabase'],['本人文体の返信案','Superhuman Mail'],['広告成果横断分析','Supermetrics Marketing Agent'],['体系的デバッグ','Superpowers'],['Teamsメッセージ検索','Teams'],['ThoughtSpot埋込み分析','ThoughtSpot SpotterCode'],['完了タスク集計','TickTick:To-Do List & Calendar'],['Webページ情報抽出','TinyFish'],['Todoistタスク検索','Todoist'],['期限付きカード確認','Trello'],['旅程の日別まとめ','Tripsy'],['Vercel配備リスク調査','Vercel'],['YouTube競合分析','vidIQ'],['VillageSQL拡張開発','VillageSQL Skills'],['CMSローカライズ','Webflow'],['広告横断効果分析','Windsor.ai'],['社内指標定義確認','WisdomAI'],['Wix店舗サイト制作','Wix'],['WordPressページ更新','WordPress'],['Zoho商談リスク確認','Zoho CRM'],['Zoom会議フォロー資料','Zoom'],['B2B企業採用シグナル調査','ZoomInfo'],['自分のPCファイル整理','Remote Desktop Commander'],['技術コード例検索','Exa'],['自前WordPressテーマ下書き','WPVibe'],['IBKR保有銘柄確認','Interactive Brokers (IBKR)'],['査読論文根拠表','Consensus'],['Garmin睡眠傾向分析','Fitness AI Connector'],['自然文Webアプリ試作','Base44'],['宿泊航空便比較','Booking.com']];for(const [q,n] of qs)assert(search(a,q).includes(n),q);
// Negative capability searches: compare the legacy candidate list, not an assumed empty list.
const negative={};for(const q of ['新規録画','コホート','個別メール送信','individual email sending','フキダシの文字だけ修正','広告を公開','CRM電話をかける','DBを復旧','実験開始','パイプライン作成','声紋保存','SNSへ投稿','署名完了','リンクを相手に送信','オフライン処理','全社閲覧','新規録音','購入確定','無条件マージ','Meet録音','連絡先編集','共有設定変更']){const old=search(b,q),current=search(a,q);assert.deepEqual(current,old,'Unverified or broader-provider capability leaked into search: '+q);negative[q]={count:old.length,unchanged:true};}
const positive=search(a,'営業先調査');assert(positive.includes('Actively'));assert(!search(b,'営業先調査').includes('Actively'));
const integrated=Array.from(a.run('Object.keys(researchData.records)'));let renders=0;
const dd=a.run('Object.values(researchData.records).find(r=>r.name==="Datadog")');if(dd){assert(dd.locales.ja.description.includes('非推奨'));assert(dd.locales.en.description.includes('Deprecated'));for(const [l,v] of Object.entries(dd.locales)){assert(!/監視|ログ|metrics|logs|RUM|traces/i.test(v.aliases),'Deprecated record capability aliases '+l)}}
for(const l of lang){a.get('lang').onchange({target:{value:l}});for(const id of integrated){
 a.run('openDetail('+JSON.stringify(id)+')');
 assert(!a.get('researchPanel').classList.contains('hide'));assert(a.get('researchHeading').textContent);const children=a.get('researchBody').children;
 assert(children[1]?.textContent);assert(a.get('dialogDescription').textContent);
 const sourceUrl=a.run('researchData.records['+JSON.stringify(id)+'].source_url');
 assert(children.some(e=>e.children?.some(a=>a.href===sourceUrl)));
 a.run('closeDetail()');renders++;
 }}
for(const id of integrated){b.run('openDetail('+JSON.stringify(id)+')');assert(b.get('researchPanel').classList.contains('hide'));b.run('closeDetail()')}
const unintegrated=ids.find(id=>!integrated.includes(id));if(unintegrated){a.run('openDetail('+JSON.stringify(unintegrated)+')');assert(a.get('researchPanel').classList.contains('hide'))}

function legacyNoticeTest(x,langs){
 const legacyId='plugin_asdk_app_69e8c7f174a08191a28b6da96c8062c4',url='https://chatgpt.com/plugins/datadog-plugin';
 const otherId=x.run('catalog.find(p=>p.name==="Datadog Experiments").id');
 const before=Array.from(x.run('favorites'));x.run('toggleFavorite('+JSON.stringify(legacyId)+')');
 for(const l of langs){
  x.get('lang').onchange({target:{value:l}});
  assert.deepEqual(search(x,'datadog'),['Datadog','Datadog Experiments']);
  const legacy=x.get('cards').children[0],other=x.get('cards').children[1];
  assert(legacy.children[1].children[0].classList.contains('legacyBadge'));
  assert(!other.children[1].children[0].classList.contains('legacyBadge'));
  assert.equal(legacy.children[0].children[2].textContent,'★');
  x.run('openDetail('+JSON.stringify(legacyId)+')');
  assert(!x.get('legacyWarning').classList.contains('hide'));assert(x.get('legacyWarningText').textContent);
  assert.equal(x.get('legacySuccessor').getAttribute('href'),url);
  assert.equal(x.get('launch').textContent,x.get('legacySuccessor').textContent);
  assert(x.get('copy').classList.contains('hide'));assert(x.get('dialogPrompt').classList.contains('hide'));
  x.get('launch').onclick();assert.deepEqual(x.opened.at(-1),[url,'_blank','noopener,noreferrer']);
  x.run('closeDetail()');x.run('openDetail('+JSON.stringify(otherId)+')');
  assert(x.get('legacyWarning').classList.contains('hide'));assert.equal(x.get('legacySuccessor').getAttribute('href'),undefined);
  assert(!x.get('copy').classList.contains('hide'));assert(!x.get('dialogPrompt').classList.contains('hide'));
  x.get('launch').onclick();assert(x.opened.at(-1)[0].startsWith('https://chatgpt.com/?q='));
  x.run('closeDetail()');
 }
 x.run('toggleFavorite('+JSON.stringify(legacyId)+')');assert.deepEqual(Array.from(x.run('favorites')),before);
 return 'nine_locales_badge_official_link_no_id_migration_and_experiments_unaffected_mock';
}
const legacyNotice=legacyNoticeTest(a,lang);

async function finish(){
 const f=init(true),pick=f.run('catalog.find(p=>p.name==="Health").id'),initial=Array.from(f.run('favorites'));
 f.run('toggleFavorite('+JSON.stringify(pick)+')');const expected=[...initial,pick];assert.deepEqual(Array.from(f.run('favorites')),expected);
 const reload=init(true,f.stored);assert.deepEqual(Array.from(reload.run('favorites')),expected);
 reload.run('globalThis.capture=null;saveJsonFile=(data,name)=>{globalThis.capture={data,name}}');reload.get('exportFavorites').onclick();
 const exported=JSON.parse(reload.run('JSON.stringify(capture.data)'));assert.equal(exported.format,'plugin-atlas-favorites');assert.equal(exported.version,1);assert.deepEqual(exported.apps.map(p=>p.id),expected);
 const empty=init(true,new Map());await empty.get('favoritesFile').onchange({target:{files:[{size:JSON.stringify(exported).length,text:async()=>JSON.stringify(exported)}],value:''}});assert.deepEqual(Array.from(empty.run('favorites')),expected);
 await empty.get('favoritesFile').onchange({target:{files:[{size:JSON.stringify(exported).length,text:async()=>JSON.stringify(exported)}],value:''}});assert.deepEqual(Array.from(empty.run('favorites')),expected);empty.run('toggleFavorite('+JSON.stringify(pick)+')');assert.deepEqual(Array.from(empty.run('favorites')),initial);
 console.log(JSON.stringify({type:'mock_DOM_not_real_browser',catalog:ids.length,integrated:integrated.length,locale_detail_renders:renders,oldSearch,starter:'pass',fallback_without_data:'pass',new_search:'pass',favorite:'toggle_reload_export_import_duplicate_toggle_pass_mock',keyboard_focus:favoriteFocusTest(),legacyNotice,negative_capability_search:negative,affirmative_search:'Actively added'}));
}
finish().catch(e=>{console.error(e);process.exitCode=1});
