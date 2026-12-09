# プラグイン詳細の調査記録

ChatGPTのプラグイン詳細画面で、一覧の名前・短い説明だけでは機能が分かりにくい項目を優先して確認する。

各JSONには表示時の名前、提供元、バージョン、出典URL、英文の説明または確認した抜粋、日本語の要点、制約、確認状況を記録する。機能・対象・制約は提供元の画面表示に基づく。実際の動作、料金、対象地域は別途確認し、推測で埋めない。詳細画面の「続きを読む」は展開し、ページを下まで確認する。正式なプラグイン詳細ページの識別子と、一覧本体のサイト内仮IDは区別する。

## 記録項目

- `official_app_name`: ChatGPTのプラグイン詳細画面に表示された名前。別媒体の商標や同名アプリとの同一性は未確認。
- `original_description`: 詳細画面に表示された説明原文（英語以外の場合は言語も記録）。全文を取得できない場合は抜粋と明記し、出典を残す。
- `summary_ja`: 説明に基づく日本語の要点。
- `usage_tags`: 説明から確認できる用途だけを配列で記録。
- `verification_status`: 「公式説明を確認済み」「機能未検証」「説明だけでは不明」などを必要に応じて併記。公式説明を確認しても、実動作を検証したとは扱わない。
- `source_url`、提供元、観察日、必要な制約も記録。分からない項目は推測せず不明とする。

## 確認済み

- [Palimpsest](palimpsest_2026-11-14.json) — 公開記録・資料の出典、改訂や利用制限を調査。候補として記録、一覧本体未追加。
- [TradingCursor](tradingcursor_2026-11-14.json) — 株式、暗号資産、為替、ETFの複数シグナル分析。名前は一覧本体にあり。
- [IBI SMART](ibi_smart_2026-11-14.json) — 口座情報を閲覧する連携。プラットフォーム自体の取引機能と、この連携が読み取りのみと説明する範囲を区別。名前は一覧本体にあり。
- [Economic Mind](economic_mind_2026-11-14.json) — 市場規模・予測・競合情報のデータベース。名前は一覧本体にあり。

- [S&P Global - Deterministic](sp_global_deterministic_2026-11-14.json) — 自然言語による企業情報や財務・市場データの検索。名前は一覧本体にあり。

- [VODER](voder_2026-11-14.json) — Xeroなどの会計情報への質問。
- [Third Bridge](third_bridge_2026-11-14.json) — 専門家コンテンツやデータを企業・金融分析に活用。
- [CB Insights](cb_insights_2026-11-14.json) — 非上場企業や競合の調査。
- [Cube](cube_2026-11-14.json) — 実績・予算・予測の参照や差異分析。同名製品との同一性は未検証。
- [Parqet](parqet_2026-11-14.json) — 連携口座の資産や配当を確認し、ポートフォリオの記録を管理。実際の売買は行わないと説明。

- [Massive](massive_2026-11-14.json) — 株式、先物、為替などの市場データ。
- [Bigdata.com](bigdata_com_2026-11-14.json) — 出典付きの金融・企業リサーチ。情報源の範囲は権限などに依存。
- [Unusual Whales](unusual_whales_2026-11-14.json) — オプションの取引動向や市場データ。
- [Moneytree](moneytree_2026-11-14.json) — 連携データを使った残高や支出傾向の確認。
- [CryptoAudit](cryptoaudit_2026-11-14.json) — 暗号資産のチャートや指標、市場分析。

- [Rallies](rallies_2026-11-14.json) — 米国株の調査と連携した保有資産の確認。取引は執行しないと説明。
- [Synci](synci_2026-11-14.json) — 銀行・証券・暗号資産口座の読み取り連携。銀行の記載対象地域に注意。
- [Kubera](kubera_2026-11-14.json) — 資産・負債の確認と保有情報の更新例。
- [Co-Invest](co_invest_2026-11-14.json) — Liquidの市場調査と資産配分の検討。注文の扱いは要確認。
- [Accounting（OpenAI）](accounting_openai_2026-11-14.json) — 会計ソフトやワークブックでの記帳・報告・監査の支援。

- [StrategyTune: Backtesting](strategytune_backtesting_2026-11-14.json) — 過去の市場データを使った取引戦略の検証。
- [LONA™](lona_2026-11-14.json) — 文章やPythonを使った戦略作成と過去データの検証。
- [HyperFrames by HeyGen](hyperframes_by_heygen_2026-11-14.json) — HTML・CSSなどを使った動画制作。
- [Creative Claw](creative_claw_2026-11-14.json) — 絵コンテやキャラクターを使った動画・画像・音声制作。
- [Creative Production（OpenAI）](creative_production_openai_2026-11-14.json) — 企画や商品画像を基にした広告・SNS向け画像案の検討。

- [Krea](krea_2026-11-14.json) — 画像・動画・3D素材の作成と管理。
- [Pollo AI](pollo_ai_2026-11-14.json) — 動画・画像・音楽・音声の生成と編集。
- [Mobbin](mobbin_2026-11-14.json) — 実際のアプリ画面を使ったUI設計の参考調査。
- [Refero](refero_2026-11-14.json) — 製品画面・操作フローのデザイン調査。
- [to3D](to3d_2026-11-14.json) — 画像からシンプルな3D glTFモデルを作成。
- [BioRender](biorender_2026-11-14.json) — 科学図のテンプレート検索と下書き作成。
- [MyFonts](myfonts_2026-11-14.json) — 画像や説明文からフォント候補を探す。
- [VideoZero](videozero_2026-11-14.json) — 数学などの概念を説明する動画の作成。
- [Instavar Video Templates](instavar_video_templates_2026-11-14.json) — Remotion向け動画テンプレート。詳細の一部は説明だけでは不明。
- [MagicPath](magicpath_2026-11-14.json) — アプリ・ウェブ画面の共有キャンバスでの設計・試作。

- [Vulca](vulca_2026-11-14.json) — ビジュアルの方向性・文化的表現の調査と評価。画像生成等は対象外と説明。一覧本体に名称なし。

- [Worldkeep](worldkeep_2026-11-14.json) — 創作世界の設定を承認を経て整理し、グラフ表示。
- [Dramatica](dramatica_2026-11-14.json) — 認証済み作家の保存済み物語構造の確認・検証。
- [Inkroost: Comic & Manga Maker](inkroost_2026-11-14.json) — 漫画・ウェブトゥーンの企画と作画、アニメ化を案内。

- [NoveLand for Writers](noveland_for_writers_2026-11-14.json) — 小説・脚本の人物設定、伏線、相関図などを管理。
- [ShotClick: Screenplay & Script](shotclick_2026-11-14.json) — 脚本形式で編集し別案を管理。接続にStudioプランが必要と説明。

- [PictureBooks](picturebooks_2026-11-14.json) — 既存クレジットを使って非公開の絵本を作成。
- [Character Creator](character_creator_2026-11-14.json) — キャラクターの設定・外見・画像用プロンプトを考案。アフィリエイトリンクの記載あり。

- [Character Maker](character_maker_2026-11-14.json) — MegaScenesでオリジナルキャラクター画像を作成。Character Creatorとは表示名・提供元が異なる。
- [Game Maker AI](game_maker_ai_2026-11-14.json) — ゲーム企画と難易度の検討。ゲームそのものの作成・実行・公開は行わないと説明。


- [RunComfy](runcomfy_2026-11-14.json) — クラウドでComfyUIのワークフローを実行し、画像・動画の生成や独自LoRAの学習を行う。
- [AI Video and Image by AIRP](ai_video_and_image_by_airp_2026-11-14.json) — 対話で画像・ロゴ・動画の制作内容を整理し、ManyMotionsで制作するためのリンクを作る。
- [FLORA](flora_2026-11-14.json) — 会話から画像やムードボードなどのビジュアル素材を生成・整理・改善する。
- [Screel](screel_2026-11-14.json) — シーンごとの絵コンテや静止画を基に動画を制作し、音声や音楽も追加する。
- [Kive](kive_2026-11-14.json) — 保存済みの商品や素材を参照し、ブランドに沿った商品画像・動画を作成・編集する。
- [Mirelo](mirelo_2026-11-14.json) — 文章や動画から効果音・環境音を生成、既存音声の編集やMIDI・楽譜への変換を行う。
- [Midify](midify_2026-11-14.json) — コード進行やハーモニーを検討し、会話でMIDIの楽曲構成を作る。
- [Subdivide](subdivide_2026-11-14.json) — テンポや拍子、細分音符、テンポの変化を指定できるメトロノームを作る。
- [VisualSong](visualsong_2026-11-14.json) — 端末内の音声ファイルに反応する映像表現をChatGPT内に表示する。
- [Appllama](appllama_2026-11-14.json) — 売上上位のモバイルアプリの画面、操作フロー、オンボーディングや課金画面を調べるためのデザイン資料。


- [Alpix](alpix_2026-11-14.json) — 共有キャンバス上でAIと一緒にドット絵を描く。
- [Vectorize](vectorize_2026-11-14.json) — ロゴ画像を編集可能なSVGに変換し、色・曲線・背景などを調整する。
- [Shapesoda](shapesoda_2026-11-14.json) — 既存画像をSVG・PDF・EPS・DXFなどに変換し、色や背景を調整する。
- [Vectali](vectali_2026-11-14.json) — ロゴやイラストをSVG・PDF・EPS・DXFに変換し、元画像と比較する。
- [Rasterless](rasterless_2026-11-14.json) — アイコンやロゴなどをSVGに変換し、元画像と比較する。


- [B&A: Draw Sketches](ba_draw_sketches_2026-11-14.json) — ホワイトボードに手描きや図形、矢印、文字で考えを描く。
- [B&A: Sketch](ba_sketch_2026-11-14.json) — ホワイトボードでスケッチや図、メモを作る。
- [drawDash - Sketch Challenge!](drawdash_sketch_challenge_2026-11-14.json) — お題に沿って絵を描き、ChatGPTが何を描いたか当てるゲーム。
- [Amazing Drawing](amazing_drawing_2026-11-14.json) — 絵や図を描き、ChatGPTに説明・分析・感想などを依頼する。
- [unsketch](unsketch_2026-11-14.json) — 商品写真から広告画像や短い動画を作成し、会話で修正・字幕編集する。


- [mnml AI](mnml_ai_2026-11-14.json) — スケッチや建築モデルの画像から建築・内装の写実的な画像を生成・修正する。
- [AI Architectures](ai_architectures_2026-11-14.json) — 既成の間取りを検索し、アカウント連携で説明やスケッチからCAD図面を作る。
- [Floor Plans](floor_plans_2026-11-14.json) — 部屋の構成や保存済みスケッチから、俯瞰の間取りイメージを生成する。
- [WalkMyPlan — Floor Plans in 3D](walkmyplan_floor_plans_in_3d_2026-11-14.json) — 会話や既存図面から住宅の3D間取りを作り、歩行表示や編集を行う。
- [HZplan](hzplan_2026-11-14.json) — 間取り画像や寸法から編集可能な住宅プランを作り、家具配置や2D・3D・VR表示を検討する。


- [Architecture Designer](architecture_designer_2026-11-14.json) — 建築や内装、リフォームの企画、間取り案、材料や照明、チェックリストなどを検討する。
- [PropertyPrompt](propertyprompt_2026-11-14.json) — 実寸を一つ以上使い、間取りから家具を配置できる3Dモデルを作る。
- [Rayon](rayon_2026-11-14.json) — 接続済みRayonのプロジェクトで間取り・家具配置を検討し、表やプレゼン資料を作る。
- [kernelCAD](kernelcad_2026-11-14.json) — 文章で寸法を変更できるCAD部品や組立モデルを作り、3D確認や図面出力を行う。
- [Comic Strips](comic_strips_2026-11-14.json) — 文章で各コマ・人物・台詞を指定し、吹き出し付きの3・4・6コマ漫画を作る。


- [Fantasy Maps](fantasy_maps_2026-11-14.json) — 文章で架空の国や都市、ダンジョンなどの地図画像を作る。
- [Character Art](character_art_2026-11-14.json) — 文章から創作キャラクターの肖像・全身像・三面図を作る。
- [Pixel Art](pixel_art_2026-11-14.json) — 文章から8・16ビット風のドット絵やスプライトシートを作る。
- [Book Covers by Abracadabrax](book_covers_by_abracadabrax_2026-11-14.json) — 書名や著者、ジャンルを指定して電子書籍・印刷本の表紙画像を作る。
- [Coloring Pages by Abracadabrax](coloring_pages_by_abracadabrax_2026-11-14.json) — 文章から、対象年齢に合わせた線の細かさの印刷用塗り絵を作る。


- [PersonalizedComics](personalizedcomics_2026-11-14.json) — 写真の人物を登場させ、表紙・2ページの物語・裏表紙からなる短編漫画を作る。
- [AI Manga Studio](ai_manga_studio_2026-11-14.json) — 漫画の企画・ネーム・コマ・吹き出しや画像配置を、連携した作品に対して会話で編集する。
- [Image Translator](image_translator_2026-11-14.json) — 保存済みの漫画ページなどの画像内の文字を翻訳して差し替えた画像を作る。
- [Anifusion](anifusion_2026-11-14.json) — 物語やコマごとの脚本から非公開の漫画を作り、Anifusionでレイアウトや文字を編集する。
- [TicToon](tictoon_2026-11-14.json) — 参加済みTicToonチャンネルに、画像と文章を漫画のスレッドとして投稿する。


- [MangaBoom](mangaboom_2026-11-14.json) — 文章や会話から、縦スクロール形式などのカラー漫画を作る。
- [Story Writer](story_writer_2026-11-14.json) — 物語の発想、構成、人物、台詞、推敲や出版準備を支援する。
- [Firemoon Storyboard Studio](firemoon_storyboard_studio_2026-11-14.json) — 指示や参考画像から2〜6枚の絵コンテを作り、短い動画をつなぐ。
- [Storybook Maker](storybook_maker_2026-11-14.json) — 短い物語の挿絵を1ページずつ生成し、絵本制作を支援する。
- [Storytailor](storytailor_2026-11-14.json) — Storytailorの物語の作成・閲覧・続き・翻訳や登場人物を管理する。


- [StoryCrest](storycrest_2026-11-14.json) — 子どもを主人公にした絵本の表紙・あらすじを作り、外部サイトで印刷本を注文できる。
- [Kids Book Maker](kids_book_maker_2026-11-14.json) — 大人が子ども向けに、挿絵・読み上げ・字幕のある絵本を作る。
- [Storyblocks](storyblocks_2026-11-14.json) — ストック動画・音楽・効果音・画像を検索して確認する。

- [Conversational Narrative](conversational_narrative_2026-11-15.json) — 専門的な考えを会話調に書き直し、文章を点検する。
- [Anime Stories](anime_stories_2026-11-15.json) — オリジナル物語の短いアニメ動画を作る。
- [Short Story Lovers](short_story_lovers_2026-11-15.json) — 作家アカウントの下書きや公開を管理する。
- [Animation Maker](animation_maker_2026-11-15.json) — アニメの企画や制作工程を検討する。
- [Bedtime Story Maker](bedtime_story_maker_2026-11-15.json) — 子ども向け物語を音声で読み上げる。
- [gilmOS](gilmos_2026-11-15.json) — 脚本、映像素材と制作予定を管理する。
- [Topview 3D Builder](topview_3d_builder_2026-11-15.json) — 人物やカメラの配置を3Dで組み立てて映像の構図を検討する。

- [Zovo Love Story Poster](zovo_love_story_poster_2026-11-15.json) — 記念日から経過日数や節目を計算し、ポスターPDFと予定表を作る。
- [Memory Book of Voice Messages](memory_book_of_voice_messages_2026-11-15.json) — 一人の音声メッセージを文字起こしして回想録にまとめる。日本語の印刷と配送地域に制限あり。

- [Short Films（ManyMotions）](short_films_manymotions_2026-11-15.json) — 物語の概要から短編映画を制作。同名・同提供元の2ページを比較し、関係は未確認。

- [Meminto – Write Your Book](meminto_write_your_book_2026-11-15.json) — 本の構想・執筆や対応する原稿の取り込みを支援する。
- [papergarden](papergarden_2026-11-15.json) — 物語と挿絵のある絵本を制作し、印刷本を注文する。
- [KitCut](kitcut_2026-11-15.json) — アイデアや画像からナレーション付きアニメ動画を作る。
- [LongStories](longstories_2026-11-15.json) — 物語や脚本から動画やシリーズを制作・編集する。

- [Social Images](social_images_2026-11-15.json) — SNSごとのサイズに合わせた新規投稿画像を作る。
- [Website Builder（AI Research Plus）](website_builder_ai_research_plus_2026-11-15.json) — サイトの構成・文章・コード作成やページ改善を支援する。
- [Brix36](brix36_2026-11-15.json) — 映画や音楽動画の企画・絵コンテ・動画を扱う。
- [Sequencer](sequencer_2026-11-15.json) — 画像・動画・音声の生成と編集、動画の書き出しを行う。
- [Reverie Movies](reverie_movies_2026-11-15.json) — 絵コンテから映像や音楽動画を制作する。

- [Social Media Posts（MegaScenes）](social_media_posts_megascenes_2026-11-15.json) — 指定した文字を載せたSNS画像を作る。
- [Video Lab](video_lab_2026-11-15.json) — 動画の企画・脚本・絵コンテやプロンプトを作る。
- [Imago](imago_2026-11-15.json) — 利用できる画像ツールを使った画像制作・編集や図解を支援する。
- [AI Video Generator（Syed Fasih Haider Raza Rizvi）](ai_video_generator_fasih_2026-11-15.json) — 動画の企画・脚本・生成用プロンプトなどを用意する。
- [Designly（Mamdouh Abo Ammar）](designly_mamdouh_2026-11-15.json) — 広告やSNSの構図・文字・画像表現の検討と改善を支援する。

- [VideoGen - AI Video Generator](videogen_ai_video_generator_2026-11-15.json) — 文章・画像などから動画を作成・編集し、MP4を書き出す。
- [Martini](martini_2026-11-15.json) — 共有プロジェクトで映像を企画・生成・編集する。
- [PixVerse (Legacy; EOL soon)](pixverse_legacy_2026-11-15.json) — 画像・動画制作の旧版。新しいページへの移行を案内。
- [PixVerse](pixverse_2026-11-15.json) — 画像・短編動画や映像企画を扱う新しいページ。

- [Simple Photo Gallery](simple_photo_gallery_2026-11-15.json) — アップロードした写真をアルバムや共有ギャラリーに整理する。
- [Ridvay: Carousels & Posters](ridvay_carousels_posters_2026-11-15.json) — 編集可能なSNS投稿やポスターを作る。
- [Memolio](memolio_2026-11-15.json) — 家族の思い出を水彩風の挿絵が付いた記念本にする。
- [Semblora](semblora_2026-11-15.json) — 脚本・絵コンテや映像制作を扱う。
- [AISTLabs](aistlabs_2026-11-15.json) — 商品写真から短い商品動画や画像・音声を作る。
- [HeyGen](heygen_2026-11-15.json) — アバター動画・画像・音声・動画翻訳を扱う。

- [Autodesk Product Help](autodesk_product_help_2026-11-15.json) — Autodesk製品の公式ヘルプを検索する。
- [AI Graphic Design（Superdesign）](ai_graphic_design_superdesign_2026-11-15.json) — ポスターやスライドを作り、参考画像をムードボードに集める。
- [Arcads](arcads_2026-11-15.json) — 商品や企画から広告画像・動画を制作する。

- [Everygen](everygen_2026-11-15.json) — 短い動画や画像、音声、脚本の制作を扱う。
- [AI Voice Generator（Level 2 Labs）](ai_voice_generator_level2_2026-11-15.json) — 文章からナレーション音声を作る。
- [fal](fal_2026-11-15.json) — 画像・動画・音声・3Dなどを生成する。
- [Magnific](magnific_2026-11-15.json) — 画像・動画などの制作や編集、キャンペーン制作を扱う。
- [OpenArt](openart_2026-11-15.json) — 複数のモデルを使って画像や動画などを作る。
- [invideo](invideo_2026-11-15.json) — 動画のタイムライン編集や書き出しを扱う。
- [AI Video Maker（InfoseekAI）](ai_video_maker_infoseek_2026-11-15.json) — 短い動画を制作。説明では定額契約は不要で、使用量に応じた料金が発生する。

- [Visla Video Maker](visla_video_maker_2026-11-15.json) — 文書やPDFなどを基に台本とナレーション動画を作る。
- [OpusClip: Video Editing](opusclip_video_editing_2026-11-15.json) — 動画の切り抜き・字幕編集・SNS投稿予約を扱う。
- [VEED Video Generator](veed_video_generator_2026-11-15.json) — キャラクターと声を選んで動画を作る。
- [Genspark AI Slides](genspark_ai_slides_2026-11-15.json) — テーマや内容からスライドを生成する。
- [sync. labs](sync_labs_2026-11-15.json) — 動画の吹き替え・口の動きの同期や発話修正を扱う。
- [BlitzReels](blitzreels_2026-11-15.json) — 録画から字幕付きの短い動画を編集・出力する。
- [ImagineArt](imagineart_2026-11-15.json) — 画像・動画・音楽・広告を制作し、既存素材を編集する。
- [Sparki](sparki_2026-11-15.json) — 手元の動画を自然言語で編集し、クラウドでレンダリングする。
- [Tesseract（Mirage）](tesseract_mirage_2026-11-15.json) — 動画やモーショングラフィックスを制作。同名の2ページを比較。
- [Riverside](riverside_2026-11-15.json) — 動画・ポッドキャストの編集、投稿、配信管理を扱う。

- [Videomagic](videomagic_2026-11-15.json) — 話題や資料から説明動画を作る。会話情報の送信範囲は実挙動未確認。
- [Frameo.AI](frameo_ai_2026-11-15.json) — 物語や写真から画像・音声を組み合わせた短い動画を作る。
- [Shutterstock](shutterstock_2026-11-15.json) — ストック素材を検索。ダウンロード可否の説明が食い違うため要確認。

- [Synthesia](synthesia_2026-11-15.json) — 資料や台本から動画を作り、会話で修正する。
- [AI Music Maker（InfoseekAI）](ai_music_maker_infoseek_2026-11-15.json) — 文章や歌詞、任意の音声を参考に楽曲を生成する。
- [B12 Website Generator](b12_website_generator_2026-11-15.json) — 事業や企画の説明からウェブサイトを作る。
- [Deep Art AI](deep_art_ai_2026-11-15.json) — 画像や動画を生成し、動画の進捗を確認する。

- [Morphix](morphix_2026-11-15.json) — 画像・動画の生成、商品写真や広告素材の制作、画像の補正を扱う。

- [Color Designer - Palette Maker](color_designer_palette_maker_2026-11-15.json) — 文章から配色を提案し、パレットの色を編集する。
- [Orshot](orshot_2026-11-15.json) — テンプレートから画像・動画・PDFを作り、SNS投稿・予約や分析を扱う。
- [Apixel](apixel_2026-11-15.json) — 文章から画像を生成する。画像内の文字の精度は未検証。
- [Loomly](loomly_2026-11-15.json) — SNSの投稿予定や素材を確認し、下書き・アイデアを作る。
- [Instant Website / Insta Website Builder（Pyxl）](instant_website_pyxl_2026-11-15.json) — 説明からサイトを作り編集・公開。同じ提供元・サイトの2ページの関係は未確認。
- [LogoGenic Image Generator](logogenic_image_generator_2026-11-15.json) — 説明やスタイルを指定して画像を生成する。
- [TalkGen](talkgen_vidline_2026-11-15.json) — 写真やアバターを使って話す人物の動画を作る。
- [Hypernatural](hypernatural_2026-11-15.json) — ChatGPTの会話を基に物語や広告の動画を作る。

- [Kolbo.AI](kolbo_ai_2026-11-15.json) — 画像・動画・音声・3Dなどの制作と整理。動画編集の対象範囲は説明とスキル欄の読み分けが必要。

- [AI Song Maker（Syed Fasih Haider Raza Rizvi）](ai_song_maker_fasih_2026-11-15.json) — 歌詞や曲の構成、音楽生成用プロンプトを作る。アフィリエイト表示の記述差と音声生成の範囲は要確認。

- [Krikey AI Animation](krikey_ai_animation_2026-11-15.json) — 3Dキャラクターと題材を選び、音楽付きアニメーション動画を作る。
- [Image to Video（Syed Fasih Haider Raza Rizvi）](image_to_video_fasih_2026-11-15.json) — 画像から動画制作のプロンプトや企画を支援。直接生成とアフィリエイト表示の条件は未確認。

- [Pixlie](pixlie_2026-11-15.json) — 動画生成用の指示文と絵コンテ案を作る。ChatGPT内での動画レンダリングは行わないと説明。

- [UX Pilot](ux_pilot_2026-11-15.json) — 言葉からワイヤーフレームや複数画面のUIを作る。
- [Font Pairing: Design & Brands](font_pairing_design_brands_2026-11-15.json) — 用途や雰囲気に応じて見出し・アクセント・本文の書体を提案する。

- [Glinded for Birthday Videos](glinded_birthday_videos_2026-11-15.json) — 写真や動画と音楽を使って記念動画を作る。
- [VoiceLabs](voicelabs_2026-11-15.json) — 音声合成や文字起こしを扱う。声の複製は対象外と説明。
- [Grapes Studio](grapes_studio_2026-11-15.json) — ウェブサイトやメールのページ、レイアウト、文章を作成・編集する。

- [Impeccable](impeccable_2026-11-15.json) — コーディングエージェントとUIの制作・評価・改善。
- [Montage](montage_2026-11-15.json) — 動画を取り込み、指定箇所の切り抜きと編集。
- [Havi: Slides & PPT Maker](havi_slides_ppt_maker_2026-11-15.json) — スライドの作成・編集とPPT・PDF出力。既存ファイルは開けないと説明。
- [Motionvid](motionvid_2026-11-15.json) — 台本から音楽やナレーション付きの動画を制作。有料プランの記載あり。
- [Interior Company](interior_company_2026-11-15.json) — 内装の情報、費用概算、デザイン相談。
- [Supericons](supericons_2026-11-15.json) — SVGアイコンの検索とプレビュー。
- [kernelCAD](kernelcad_2026-11-15.json) — パラメトリックCADの作成、確認と書き出し。
- [123 Piano](123_piano_2026-11-15.json) — 鍵盤を演奏し、AIと演奏について話す。
- [AI Image Generator（Syed Fasih Haider Raza Rizvi）](ai_image_generator_fasih_2026-11-15.json) — 画像制作・プロンプト作成。直接生成の範囲と広告リンクの表示条件は未確認。

- [AI Color Picker - Design Tool](ai_color_picker_design_tool_2026-11-15.json) — 色を選び、配色や読みやすさを相談する。
- [Faceless Video Maker（Syed Fasih Haider Raza Rizvi）](faceless_video_maker_fasih_2026-11-15.json) — 顔出し動画の企画・台本・映像用プロンプト。直接生成と広告リンクの表示条件は未確認。

- [Morphed](morphed_2026-11-15.json) — AI画像・動画の制作とクレジット見積もり。
- [Pika](pika_2026-11-15.json) — 写真・動画を使った映像、画像、音楽の制作。
- [01 Superdesign](01_superdesign_2026-11-15.json) — UIやスライド、告知画像の制作・比較。
- [Logo Generator（B12）](logo_generator_b12_2026-11-15.json) — ロゴを作り、SVG・PNGを出力。
- [FashionTrendAI](fashiontrendai_2026-11-15.json) — ファッション動向を分析し企画やデザインを支援。
- [Pablooo.club Benchmark library](pablooo_club_benchmark_library_2026-11-15.json) — アプリ画面の実例を検索・比較。

- [Glinded for Memorial Videos](glinded_memorial_videos_2026-11-15.json) — 写真や動画を追悼・記念映像にまとめる。
- [Kopi - Shopify Email Creator](kopi_shopify_email_creator_2026-11-15.json) — EC向け販促メールのHTML作成・修正。
- [Clipwave Video & Image Maker](clipwave_video_image_maker_2026-11-15.json) — アカウントとクレジットを使い画像・動画を生成。
- [Vocuno](vocuno_2026-11-15.json) — 楽曲生成、音声編集やパート分離。
- [UI UX Designer（Syed Fasih Haider Raza Rizvi）](ui_ux_designer_fasih_2026-11-15.json) — UI・UX設計を支援。広告リンクの表示条件は未確認。

- [Pixelixe](pixelixe_2026-11-15.json) — 連携したアカウントで販促画像を作成し、既存のデザインから別案を作る。
- [AI Photo Editor（Syed Fasih Haider Raza Rizvi）](ai_photo_editor_fasih_2026-11-15.json) — 写真編集を支援。直接編集の範囲と広告リンクの表示条件は未確認。

- [Infographic Artist](infographic_artist_2026-11-15.json) — デザイン原則や事例の調査・批評と企画。メイン説明はフランス語。
- [Faces（Perhaps Inc.）](faces_perhaps_2026-11-15.json) — 対話型プレゼンの作成・編集・公開。
- [VIXNODE](vixnode_2026-11-15.json) — サイトの作成・編集・公開と管理。
- [Gradient Maker - Linear Color](gradient_maker_linear_color_2026-11-15.json) — グラデーションの提案・調整とCSS・色コード。
- [DepositPhotos](depositphotos_2026-11-15.json) — 写真・動画・音楽などの検索。素材の利用条件とダウンロード方法は未検証。
- [Simple SoapCalc](simple_soapcalc_2026-11-15.json) — 手作り石けんの材料の量を計算。精度と安全性は未検証。
- [Flipbook - Publuu](flipbook_publuu_2026-11-15.json) — PDFをオンラインで共有できるフリップブックに変換。
- [Davia Creation](davia_creation_2026-11-15.json) — 非公開ゲーム草案の世界観やルール、マップを編集。
- [Poster Maker（POSTER APP LLP）](poster_maker_poster_app_2026-11-15.json) — テンプレートからポスターを探して文字を入れ、編集。
- [Whiteboard by Athena AI](whiteboard_athena_ai_2026-11-15.json) — 図表や画面案などを共同ホワイトボードに保存・共有。

- [Sonilo](sonilo_2026-11-15.json) — 音楽・効果音を作り動画の音声をミックス。
- [Flipsnack](flipsnack_2026-11-15.json) — PDFから電子冊子を作り、公開・分析を管理。直接アップロードの範囲は未検証。
- [Kittl](kittl_2026-11-15.json) — 商品画像やモックアップ、販促動画を作る。
- [Image Generator（The Doers Firm）](image_generator_the_doers_firm_2026-11-15.json) — 画像制作の指示文や生成素材を用意。
- [Image Generator（B12）](image_generator_b12_2026-11-15.json) — ウェブサイト用画像と代替テキストを用意。
- [Spline](spline_2026-11-15.json) — 対話型3Dシーンやウェブページを作成・編集。
- [Wixel](wixel_2026-11-15.json) — ロゴ・画像・プレゼン・動画の作成と編集。
- [Clueso](clueso_2026-11-15.json) — 画面録画や資料から説明動画・手順書を制作。
- [Make A Viz](make_a_viz_2026-11-15.json) — 図表やマインドマップを作成・編集。
- [SSHOW](sshow_2026-11-15.json) — プレゼンの編集・再生。エディターを閉じた状態での読み取りは説明が異なり未確認。

- [Maze](maze_2026-11-15.json) — ユーザー調査やセッション結果を検索・確認。
- [AI Fashion Designer（F Word）](ai_fashion_designer_f_word_2026-11-15.json) — 衣服のデザインや作品集の制作を支援。
- [PrintTiler](printtiler_2026-11-15.json) — 一枚の画像を複数枚に分割印刷するレイアウトを作る。

- [PosterMyWall](postermywall_2026-11-15.json) — テンプレートを探し、PosterMyWall上で編集する。
- [Dazzly](dazzly_2026-11-15.json) — ウェブサイト制作や商品販売を支援。ChatGPT連携からの操作範囲は未確認。

- [GifGen - GIFs](gifgen_gifs_2026-11-15.json) — 文章や画像からループGIFを作る。
- [12ui Design](12ui_design_2026-11-15.json) — UIの参考を探し、画像からコード化する。
- [DevMotion](devmotion_2026-11-15.json) — 編集可能なアニメーション動画を制作。
- [3aqel Arabic Creative](3aqel_arabic_creative_2026-11-15.json) — アラビア語の広告デザインや音声を作る。
- [skima](skima_2026-11-15.json) — 建物の初期段階の間取り案や外観モデルを作る。
- [Sitelas](sitelas_2026-11-15.json) — サイトを作成し、公開後も管理する。
- [Goldie](goldie_2026-11-15.json) — オンデマンド印刷向けの商品企画・デザインを支援。
- [PoolVisionIA](poolvisionia_2026-11-15.json) — 庭の写真にプールを設置したイメージを作る。説明はフランス語。
- [Magic Hour AI](magic_hour_ai_2026-11-15.json) — 画像・動画・音声を生成・編集。

- [Sequel.io](sequel_io_2026-11-15.json) — ウェビナーの文字起こしからブログやSNS向け文章を作る。
- [Butter](butter_2026-11-15.json) — 広告動画を作り、ブラウザーで編集する。
- [Logo Designer（Syed Fasih Haider Raza Rizvi）](logo_designer_fasih_2026-11-15.json) — ロゴやブランド素材の制作を支援。広告リンクの表示条件は未確認。

- [Novel Writer（Syed Fasih Haider Raza Rizvi）](novel_writer_fasih_2026-11-15.json) — 小説の構想・執筆・推敲を支援。広告リンクの表示条件は未確認。

- [Pexafy Stock Photos](pexafy_stock_photos_2026-11-15.json) — 文章や参考画像から写真素材を検索。認証・利用枠の条件は未確認。

- [Flixly](flixly_2026-11-15.json) — 画像・動画の生成モデルや費用を比較し、生成状況を確認。
- [Planner5D: Plan, Build, Create](planner5d_plan_build_create_2026-11-15.json) — 間取りや家具配置を作成し、2D・3Dで検討。
- [Aspicio](aspicio_2026-11-15.json) — DXF図面のレイヤー・寸法・文字を確認。
- [Atlas Cloud](atlas_cloud_2026-11-15.json) — 複数のAIモデルを使って画像・動画・音声などを生成。
- [Graphic Design Studio（Syed Fasih Haider Raza Rizvi）](graphic_design_studio_fasih_2026-11-15.json) — 印刷物やSNSのデザインを支援。広告リンクの表示条件は未確認。

- [Malloy Studio](malloy_studio_2026-11-15.json) — 動画用の動くタイトルや図表を作る。
- [Tripo 3D](tripo_3d_2026-11-15.json) — 文章や画像から3Dモデルを制作・編集。
- [Taste（Saul Martí）](taste_saul_marti_2026-11-15.json) — フロントエンド画面のデザインと実装を支援。
- [Tolstoy](tolstoy_2026-11-15.json) — EC向け商品写真・動画・広告を制作。
- [Cardboard](cardboard_2026-11-15.json) — 動画を会話で編集。書き出し解像度の条件は未確認。

- [AINSOF](ainsof_2026-11-15.json) — 映像向け楽曲の検索・試聴やライセンス支援を依頼。
- [Heyzine Flipbooks](heyzine_flipbooks_2026-11-15.json) — 文書から電子冊子を作り公開・管理。
- [GIF Maker（Syed Fasih Haider Raza Rizvi）](gif_maker_syed_2026-11-15.json) — GIFの制作や編集を支援。広告リンクの表示条件は未確認。

- [Drivethrough](drivethrough_2026-11-15.json) — 会話でサイトを作り、共有・公開や版の復元を行う。
- [Uxia](uxia_2026-11-15.json) — UX調査のテスト案と結果を扱う。Uxia MCPサーバーが必要。
- [The Altiora Codex Oracle](altiora_codex_oracle_2026-11-15.json) — 個人の内省や着想向けのカードリーディング。
- [CutPro](cutpro_2026-11-16.json) — 画像・動画・音声の制作や短尺動画への編集を支援。
- [AdKraft](adkraft_2026-11-16.json) — 商品写真からナレーション付き動画広告を作る。クレジットを使用。
- [Flatma](flatma_2026-11-16.json) — 家具の寸法や材料を調整できる3Dモデルを作る。
- [Air（Air Inc）](air_inc_2026-11-16.json) — ブランドやライブラリを扱う。具体的な操作範囲は説明だけでは不明。
- [DropTrack](droptrack_2026-11-16.json) — 楽曲を分析し、提出先の発見や販促を支援。
- [Thumbnail Maker（Syed Fasih Haider Raza Rizvi）](thumbnail_maker_fasih_2026-11-16.json) — サムネイルの企画・改善を支援。広告リンクの表示条件は未確認。

- [PostNitro](postnitro_2026-11-16.json) — SNSのカルーセルや画像を作り、投稿を予約。
- [Embroidery File Converter](embroidery_file_converter_2026-11-16.json) — 画像の刺繍データ化や刺繍ファイル形式の変換。
- [Widemile](widemile_2026-11-16.json) — 映像などの企画・絵コンテ・素材生成を支援。
- [Treza](treza_2026-11-16.json) — 動画の生成・編集と確認後のSNS投稿を支援。
- [Artlist](artlist_2026-11-16.json) — 画像・動画・音声の生成や楽曲検索。
- [Laotan AI Copywriting](laotan_ai_copywriting_2026-11-16.json) — 複数の文案作成エージェントを切り替えて文章を編集。
- [NewsTune Studio](newstune_studio_2026-11-16.json) — ポッドキャストを制作し公開ページやRSSを管理。
- [Ullbek](ullbek_2026-11-16.json) — 会話でウェブサイトを作成・修正し公開。
- [Pitch](pitch_2026-11-16.json) — プレゼン資料の作成・検索・共有。
- [Web Design（Syed Fasih Haider Raza Rizvi）](web_design_fasih_2026-11-16.json) — ウェブデザインやHTML/CSSモックアップを支援。広告リンクの表示条件は未確認。

- [Carat](carat_2026-11-16.json) — 画像・動画・音声や広告素材を生成・編集。
- [MotionDesign](motiondesign_2026-11-16.json) — GSAPを使った動きの多いウェブ画面を制作。
- [WonderWorks](wonderworks_2026-11-16.json) — 絵コンテや画像・動画・音楽を作る。
- [Taste（ALEXANDER ETHAN KEHR）](taste_alexander_kehr_2026-11-16.json) — 保存したデザイン参考を検索。同名のSaul Martí提供のTasteとは別。
- [Art Designer（Syed Fasih Haider Raza Rizvi）](art_designer_fasih_2026-11-16.json) — イラストや漫画の構想・プロンプト・講評を支援。直接生成の範囲は未確認。
- [Yaps Video Captions](yaps_video_captions_2026-11-16.json) — ローカルで文字起こしし字幕を動画に焼き込む。
- [AdsTurbo](adsturbo_2026-11-16.json) — 広告向け動画・商品画像の生成と編集。Pro以上が必要との説明。
- [Quickads](quickads_2026-11-16.json) — 広告の調査・制作・実施と分析を支援。
- [Text to Speech（Syed Fasih Haider Raza Rizvi）](text_to_speech_fasih_2026-11-16.json) — 読み上げ用の原稿や音声設定を準備。広告リンクの表示条件は未確認。

- [Cartoon Yourself（Syed Fasih Haider Raza Rizvi）](cartoon_yourself_fasih_2026-11-16.json) — 写真をもとに漫画風の似顔絵やアバターの制作を支援。広告リンクの表示条件は未確認。

- [Incarn](incarn_2026-11-16.json) — 古い家族写真に動きを加えて短い動画にする。
- [Room Renovation Visualizer](room_renovation_visualizer_2026-11-16.json) — 部屋の写真や間取りからリフォーム案を視覚化。
- [GifGen - Sticker Maker](gifgen_sticker_maker_2026-11-16.json) — 同じキャラクターの表情違いのステッカーを作る。
- [Logos & app icons](logos_and_app_icons_2026-11-16.json) — ロゴやアプリアイコンの案・納品仕様を検討。
- [AppLaunchFlow](applaunchflow_2026-11-16.json) — アプリのストア画像や宣伝動画を作成・編集。
- [Astria](astria_2026-11-16.json) — 画像・動画や商品写真、人物写真の制作を支援。
- [StitchDesign](stitchdesign_2026-11-16.json) — Google Stitch用のデザイン方針をDESIGN.mdにまとめる。
- [Kapwing](kapwing_2026-11-16.json) — 動画・音声の翻訳、字幕、吹き替え。口の動きへの同期は対象外と説明。
- [GIF Creator（The Doers Firm）](gif_creator_doers_2026-11-16.json) — アイデアや画像からGIFアニメーションを制作。
- [Lawh.ai](lawh_ai_2026-11-16.json) — 編集可能なレイヤー付きデザインを作成しPhotoshop形式で書き出す。

- [Nonica](nonica_2026-11-16.json) — Revit用のローカルMCP連携の導入・接続・機能を案内。
- [Yaps Background Remover](yaps_background_remover_2026-11-16.json) — 画像の背景をローカルで除去してPNGに保存。
- [Voiceover Lab（Syed Fasih Haider Raza Rizvi）](voiceover_lab_fasih_2026-11-16.json) — ナレーション原稿や話し方を準備。広告リンクの表示条件は未確認。

- [Voice Cloning（Syed Fasih Haider Raza Rizvi）](voice_cloning_fasih_2026-11-16.json) — 本人または許可のある声のクローンについて録音・設定などを支援。広告リンクの表示条件は未確認。

- [DesignSystem](designsystem_2026-11-16.json) — UIのデザインシステムを初期化・文書化。
- [Framer](framer_2026-11-16.json) — Framerのサイトを作成・修正しCMSや公開を管理。
- [Voicepanel](voicepanel_2026-11-16.json) — 実際の人から製品へのフィードバックを集める。調査手順は未確認。
- [Aholo Lux3D](aholo_lux3d_2026-11-16.json) — 3D素材制作のタスクとオフラインプレビューを管理。
- [Yaps Audio Cleaner](yaps_audio_cleaner_2026-11-16.json) — 録音のノイズをローカルで除去。
- [AI Film Pipeline Master](ai_film_pipeline_master_2026-11-16.json) — 映像の企画から脚本・絵コンテ・プロンプトまで計画。
- [Templated](templated_2026-11-16.json) — テンプレートから画像・PDF・動画を生成。
- [Uwear](uwear_2026-11-16.json) — ファッション商品の画像や動画を制作。
- [ShirtLab](shirtlab_2026-11-16.json) — 画像や文字を黒いシャツに配置してデザイン。
- [Blog Generator（B12）](blog_generator_b12_2026-11-16.json) — B12上のブログサイトを生成。

- [Musamimuk](musamimuk_2026-11-16.json) — ポスターや画像の制作、背景除去などを支援。画像生成にはコインを使用。
- [Diagram Builder（B12）](diagram_builder_b12_2026-11-16.json) — 業務の流れなどを図にしSVGで出力。
- [Pedra](pedra_2026-11-16.json) — 不動産写真の編集や紹介動画、360度ツアーの制作を支援。
- [BrandKit](brandkit_2026-11-16.json) — ブランドガイドやロゴのビジュアル制作を支援。
- [Yaps Video Clipping](yaps_video_clipping_2026-11-16.json) — 話す動画の無音を検出・カットし別のMP4に出力。
- [Details.so](details_so_2026-11-16.json) — ウェブデザインの参考や部品を探し、実装を支援。
- [Awesome DESIGN.md](awesome_design_md_2026-11-16.json) — 参考資料を使って製品・画面のデザイン分析と改善を支援。
- [UXCritique](uxcritique_2026-11-16.json) — UXや情報の優先順位を評価し改善点を整理。
- [Swish Sports Court Builder](swish_sports_court_builder_2026-11-16.json) — スポーツコートを2D・3Dでデザイン。
- [ImageToCode](image_to_code_2026-11-16.json) — 参考画像に沿ったフロントエンドの実装を支援。

- [Studio by Memes](studio_by_memes_2026-11-17.json) — ブランド向け画像・動画の制作やSNS投稿の計画を支援。
- [Meshy 3D](meshy_3d_2026-11-17.json) — 文章や画像から3Dモデルを作り、ゲーム制作や印刷向けの編集を支援。
- [Klap](klap_2026-11-17.json) — 長い公開動画から字幕付きショート動画を作成し投稿を予約。
- [VOSU](vosu_2026-11-17.json) — 画像・動画・3Dモデルを生成。
- [UIAudit](uiaudit_2026-11-17.json) — UIのアクセシビリティや性能など技術的な問題を点検。
- [MeiGen Gallery](meigen_gallery_2026-11-17.json) — 参考画像の検索、画像・動画の生成や編集。候補数の説明に相違あり。

- [PlayDrop](playdrop_2026-11-17.json) — ブラウザーゲームの制作、非公開テスト、公開を支援。
- [EmpirioLabs AI](empiriolabs_ai_2026-11-17.json) — 画像・動画・音声の生成やOCR、検索、開発向け処理。
- [Rendemo](rendemo_2026-11-17.json) — 操作できる製品デモやツアーを制作。
- [Redesign（Saul Martí）](redesign_saul_marti_2026-11-17.json) — 既存サイトやアプリの画面デザインを改善。
- [ShapeUI](shapeui_2026-11-17.json) — 実装前にUX・UIの方針を整理。
- [Studio Ghibli Anime Creator（The Doers Firm）](studio_ghibli_anime_creator_2026-11-17.json) — 写真やアイデアからアニメ調の場面づくりを支援。
- [Zim Studio](zim_studio_2026-11-17.json) — 広告向けの画像・動画・音声や絵コンテの制作を支援。
- [Hansora AI](hansora_ai_2026-11-17.json) — 画像・動画・音声を生成。詳しい対応範囲は未確認。
- [Writing Assistant（Matthew Lane）](writing_assistant_matthew_lane_2026-11-17.json) — 書き手の文体や意図を持つ下書きの改善を支援。
- [AI Headshot Generator（Syed Fasih Haider Raza Rizvi）](ai_headshot_generator_fasih_2026-11-17.json) — プロフィール写真の企画・撮影条件・生成結果の確認を支援。広告リンクの表示条件は未確認。

- [Property Video](property_video_2026-11-17.json) — 不動産紹介用の短い動画台本や撮影指示を作成。
- [FreeTTS](freetts_2026-11-17.json) — 文章の読み上げや複数の声による音声制作。
- [Content Lab](content_lab_2026-11-17.json) — 学習者が保存したブランド情報を使いSNS投稿文や動画台本を作成。
- [Marq](marq_2026-11-17.json) — ブランドのテンプレートやデータで資料・SNS素材を制作。
- [Orisu](orisu_2026-11-17.json) — 商品写真から広告画像や動画を制作。動画への音声合成は未確認。

- [WebMockup](webmockup_2026-11-17.json) — ウェブの各セクションのデザイン参考画像を作る。
- [Email Love](email_love_2026-11-17.json) — Figmaでのメール制作と配信向け個別化を支援。
- [MobileMockup](mobilemockup_2026-11-17.json) — モバイル画面と操作フローのデザイン案を画像で作る。
- [Fuji X100VI Look Emulator](fuji_x100vi_look_emulator_2026-11-17.json) — X100VI風の画像編集を支援。
- [Polish（Saul Martí）](polish_saul_marti_2026-11-17.json) — 公開前のUIを仕上げる。
- [Fashion & Style Finder](fashion_style_finder_2026-11-17.json) — 靴や服の選び方と着こなしを提案。
- [Flav.IA — Fotos de Imóveis](flav_ia_fotos_de_imoveis_2026-11-17.json) — 不動産写真の調整や広告企画。原文はポルトガル語。
- [Vivideo](vivideo_2026-11-17.json) — 文章や画像からAI動画を制作。
- [Icon Design（ailuntz）](icon_design_ailuntz_2026-11-17.json) — アイコン案の比較とApple Icon Composer向け素材の準備。原文は中国語。
- [Meme Marketing Agent](meme_marketing_agent_2026-11-17.json) — 線画を使ったミームの制作を支援。
- [MixMatter](mixmatter_2026-11-17.json) — 元画像を印刷物風のコラージュに再構成。
- [Viral Hook Suite 1.0](viral_hook_suite_1_0_2026-11-17.json) — ドイツ語の短尺動画用文章や見出しを作成。
- [Hen Screenshots](hen_screenshots_2026-11-17.json) — アプリストア用画像や端末モックアップを作成。
- [Sandcastles](sandcastles_2026-11-17.json) — 短尺動画のチャンネルや人気の形式を調査。
- [Viral 80 Trend](viral_80_trend_2026-11-17.json) — 写真やアイデアを4つの時代の画像案に展開。
- [Viral Hook Suite](viral_hook_suite_2026-11-17.json) — ドイツ語のSNS向け文章を作成。同提供元の1.0とは別ページで関係未確認。
- [HardenUI](hardenui_2026-11-17.json) — UIのエラーや多言語対応など例外的なケースへの対応を支援。
- [SlidesAI](slidesai_2026-11-17.json) — メモや文書から編集可能なプレゼン資料を制作。
- [YouTube Thumbnail Creator（The Doers Firm）](youtube_thumbnail_creator_doers_2026-11-17.json) — サムネイルの構想、画像制作、評価を支援。
- [Vivu](vivu_2026-11-17.json) — 登録済み動画の場面検索、要約、管理。

- [Parallax Card](parallax_card_2026-11-17.json) — 画像や作品を使った立体的なカード制作を支援。
- [Ad Army](ad_army_2026-11-17.json) — 広告向け画像・動画の制作や素材管理。アカウントとクレジットが必要。
- [CaseWrite](casewrite_2026-11-17.json) — Charleston DPS職員向けの報告書作成を支援。
- [Julius: PowerPoint & Slides](julius_powerpoint_slides_2026-11-17.json) — 文章や対応文書から編集可能なPowerPointを作成。

- [TTS Studio: AI Text to Speech](tts_studio_ai_text_to_speech_2026-11-17.json) — 入力した文章を音声に変換し、声や速度などを調整。

- [WonderWhy](wonderwhy_2026-11-17.json) — 商品写真からマーケティング仮説と広告案を作成。
- [Topo de Bolo Express](topo_de_bolo_express_2026-11-17.json) — ケーキ飾りの写真から印刷・カット用データを作成。受講生向け、原文はポルトガル語。

- [Nox Design](nox_design_2026-11-17.json) — 服のデザインを抽出・デジタル化。原文はスペイン語。
- [Brancha](brancha_2026-11-17.json) — 複数の制作案をツリー状の画面で比較し展開。

- [Viral Hook Suite — Shared Code](viral_hook_suite_shared_code_2026-11-17.json) — ドイツ語のSNS文章を作成。新しい会話ごとにコードを要求すると説明。

- [text-to-cad（earthtojake）](text_to_cad_6ac09476_2026-11-17.json) — 3Dモデル・図面の作成や製造向け確認。別URLの同名掲載を併記し、同一性は未確認。

- [Melius](melius_2026-11-17.json) — 商品広告の画像案を企画・生成。動画やアバターの対応範囲は未確認。

- [Humanizer AI（AE-Intelligence）](humanizer_ai_ae_intelligence_2026-11-17.json) — 文章の意味を保ちながら表現や文体を調整。

- [Doitong](doitong_2026-11-22.json) — 動画・画像・音楽や短編映像を制作。
- [Cadabra AI](cadabra_ai_2026-11-22.json) — 商品広告の画像や動画、短編映像を制作。
- [English Query Refiner](english_query_refiner_2026-11-22.json) — 英語表現を整えて二言語で回答。具体的な対応言語は未確認。
- [About Me – AI Life Box](about_me_ai_life_box_2026-11-22.json) — 自分を表す物を詰めた箱の画像を作成。原文はベトナム語。
- [PartForge](partforge_2026-11-22.json) — 3Dプリント用部品の設計を支援。データ共有範囲は未確認。

- [MapPoster](mapposter_2026-11-22.json) — 思い出の場所を使った地図ポスターを制作。
- [Hermoso: AI Marketing Agent](hermoso_ai_marketing_agent_2026-11-22.json) — 広告制作・競合調査・SNS投稿や広告運用を支援。
- [Insurance Agent Content Studio](insurance_agent_content_studio_2026-11-22.json) — 保険代理店向けSNS投稿やキャンペーンの制作を支援。
- [Tattoos Wizard](tattoos_wizard_2026-11-22.json) — タトゥーの料金目安や彫師、ケア情報を検索。
- [LYRC](lyrc_2026-11-22.json) — 楽曲から歌詞付き動画を制作。楽曲の追加方法には説明の相違あり。

- [ModRetro Chromatic Plugin](modretro_chromatic_plugin_2026-11-22.json) — CodexでChromatic向けゲームを制作し、対応カートリッジへの書き込みを支援。
- [Crealix](crealix_2026-11-22.json) — アイデアや台本から音声・字幕・音楽付き動画を制作。クレジットを使用。

- [esigna](esigna_2026-11-22.json) — メール署名をデザインし、プレビューや編集を行う。
- [Super Map World](super_map_world_2026-11-22.json) — 世界や国の地図画像を投影法や色、境界などで検索。
- [Pray Production Studio](pray_production_studio_2026-11-22.json) — 映像プロジェクトの検索や予告編の企画・生成を支援。
- [Lovart](lovart_2026-11-22.json) — 文章や参考画像から画像・動画を生成し、画像を編集。
- [Polymend](polymend_2026-11-22.json) — 3Dモデルを点検・修復し、印刷用のSTLと3MFを出力。
- [3D CAD Converter](3d_cad_converter_2026-11-22.json) — Windows上でCAD・3Dファイルの形式変換を支援。
- [SignalGrade](signalgrade_2026-11-22.json) — 楽曲の音量・周波数・ステレオなどを分析し、参考音源と比較。
- [Doublespeed](doublespeed_2026-11-22.json) — SNS向け動画やカルーセルを作り、投稿の予約や下書き共有を支援。
- [Human Prose Editor](human_prose_editor_2026-11-22.json) — 書き手の文体や意味を保ちながら、文章の構造や表現を見直す。
- [ViewMax](viewmax_2026-11-22.json) — 企画文から動画・画像・ナレーション・音楽や効果音を生成。

- [NameSTL](namestl_2026-11-22.json) — 名前入りの3Dプリント用デザインを作成し、プレビュー・保存。
- [QynTro AI](qyntro_ai_2026-11-22.json) — 画像・動画・音楽・音声や3Dモデル、スライドを制作。
- [Ruwana](ruwana_2026-11-22.json) — 素材や企画から広告・写真・映像などの制作を支援。
- [RiffAds](riffads_2026-11-22.json) — AI出演者を使った動画広告と画像・音声の制作や編集。
- [Cyber AI](cyber_ai_2026-11-22.json) — 画像・動画・音楽・音声や3Dモデルをアカウントの残高で生成。
- [Shorts Generator](shorts_generator_2026-11-22.json) — 企画文や最大4枚の静止画から15秒動画を制作・仕上げ。
- [FXI Studio](fxi_studio_2026-11-22.json) — 静止画や動画を生成し、複数ショットをつないだ映像を制作。
- [Canvora](canvora_2026-11-22.json) — ブランドの設定を使い、SNS投稿や広告・資料向け画像を制作。
- [SkeuDesign](skeudesign_2026-11-22.json) — アイコン素材を検索・比較し、利用可能なPNGを出力。
- [Generate Greetings](generate_greetings_2026-11-22.json) — 祝い事などの挨拶文やカードを13言語で作成。

- [McSill Ultra 5.0](mcsill_ultra_5_0_2026-11-22.json) — 物語や原稿の構成・人物・対話などを分析し、改稿を支援。
- [AI Video Enhancer Studio](ai_video_enhancer_studio_2026-11-22.json) — Windows上で動画の高解像度化・手ぶれ補正・ノイズ除去を支援。
- [Namsiang Thai Voice](namsiang_thai_voice_2026-11-22.json) — タイ語音声の配役や感情・間合いを指定し、ドラマやナレーションを制作。
- [APODICTIC Development Editor](apodictic_development_editor_2026-11-22.json) — 小説や論考の構造を分析し、優先順位付きの改稿計画を作成。
- [UnifyAI](unifyai_2026-11-22.json) — ChatGPT内で動画と画像の制作を支援。
- [SMC Schrijversstem](smc_schrijversstem_2026-11-22.json) — SMCの文体に沿う文章の作成・評価・修正を支援。
- [Scribe Animator Director](scribe_animator_director_2026-11-22.json) — Scribe Animator向けの編集可能なホワイトボード動画や説明場面を制作。
- [WebCAD](webcad_2026-11-22.json) — 機械部品や簡単な機構の設計、画像表示、STEP出力を支援。
- [Eden](eden_2026-11-22.json) — 公開SNS投稿の調査や分析、下書き保存と承認後の投稿予約を支援。
- [3D Website Creator](3d_website_creator_2026-11-22.json) — 3Dウェブサイトの場面・動き・構成・表示確認を計画。

- [Bildy](bildy_2026-11-22.json) — 会話から画像・動画を生成・編集し、動画の切り出しや結合を行う。
- [Algorithmic Ink](algorithmic_ink_2026-11-22.json) — 写真を幾何学的な線画に変換し、SVG・PNGとして出力。
- [Songs To Your Eyes](songs_to_your_eyes_2026-11-22.json) — 映画や動画の場面・長さに合うライセンス楽曲を検索。

- [UGCBuilder](ugcbuilder_2026-11-22.json) — 商品写真と企画からランディングページ用画像やUGC動画を制作。
- [Photoroom](photoroom_2026-11-22.json) — 商品写真の背景・色などを編集し、商品画像や短い動画を制作。
- [Video Generator（MegaScenes）](video_generator_megascenes_2026-11-22.json) — 文章から数秒の動画クリップを制作。
- [VoxelDraft](voxeldraft_2026-11-22.json) — ボクセルモデルを作成・確認し、OBJ/MTLなどに出力。
- [SuperCool](supercool_2026-11-22.json) — 動画・画像・サイト・資料・音楽などの制作を支援。
- [Syllaby](syllaby_2026-11-22.json) — 企画や映像から短い縦動画を制作し、SNSへの投稿・予約を支援。

- [Rainbrand](rainbrand_2026-11-23.json) — ブランド情報・指針・素材の共有や更新。
- [BusbySim](busbysim_2026-11-23.json) — システムのSysML v2モデル作成・構文確認・図表示。
- [Sleek](sleek_2026-11-23.json) — アプリの複数画面のデザイン案を作成・編集。
- [Agent-Native Design](agent-native-design_2026-11-23.json) — 会話で対話型プロトタイプを作りワークスペース上で改善。
- [Outfit Preview: Virtual Try-On](outfit-preview-virtual-try-on_2026-11-23.json) — 人物写真と衣服の写真から試着イメージを作成。
- [Boy or Girl Names](boy-or-girl-names_2026-11-23.json) — 頭文字などを指定して赤ちゃんの名前を探す。
- [Samautomation Video](samautomation-video_2026-11-23.json) — 画像・動画・ナレーション・字幕をMP4にまとめる。
- [Segmind](segmind_2026-11-23.json) — 画像・音声・動画の生成を支援。
- [KDP Coloring Book Studio](kdp-coloring-book-studio_2026-11-23.json) — 会話から複数ページのぬり絵本を企画・制作。
- [varg.ai](varg-ai_2026-11-23.json) — 画像・動画・音声・音楽の生成と広告動画の制作。

- [ShareCube](sharecube_2026-11-23.json) — 文書をHTMLやMarkdownとして共有し、コメントや版を管理する。
- [QuickStage](quickstage_2026-11-23.json) — 物件写真に家具や装飾を仮想配置する。
- [Fenestra](fenestra_2026-11-23.json) — 建築スケッチや画像からパースを作成・編集する。
- [AI Video Maker – Dora](ai-video-maker-dora_2026-11-23.json) — 文章や写真から短い動画や画像を作る。
- [Inspire by KGL](inspire-by-kgl_2026-11-23.json) — 出典付きの言葉を探し、カードに載せる。
- [theprintspace](theprintspace_2026-11-23.json) — 写真や作品の印刷・額装を設定し注文する。
- [NOLGIA](nolgia_2026-11-23.json) — プリセットや手持ち素材で画像・動画・音声を制作する。
- [Gigapixel AI](gigapixel-ai_2026-11-23.json) — 画像や動画の拡大・高画質化と生成を支援する。

- [WFI — WhatFontIs](wfi-whatfontis_2026-11-23.json) — 画像から似たフォントの候補を探す。
- [BlockGPT](blockgpt_2026-11-23.json) — 文章や公開画像からMinecraft用建築データを作る。
- [getimg](getimg_2026-11-23.json) — 画像・動画・音声などの生成や編集を行う。
- [SC Adelsdorf Matchreporter](sc-adelsdorf-matchreporter_2026-11-23.json) — SC Adelsdorf のSNS向け試合レポート作成を支援する。
- [OceanToken](oceantoken_2026-11-23.json) — 複数のAIモデルを検索し、文章・画像・動画・音声などを生成する。
- [Lazybird](lazybird_2026-11-23.json) — 台本からナレーション音声や動画プロジェクトを作る。
- [Runchat](runchat_2026-11-23.json) — 設計ワークフローを構築し、対応するCADツールと連携する。
- [Revid](revid_2026-11-23.json) — 短尺動画を作成し、SNS投稿の準備や調査を支援する。
- [Pretty](pretty_2026-11-23.json) — 資料や指示からPowerPoint用プレゼンを作成・修正する。
- [appdesigns](appdesigns_2026-11-23.json) — アプリ画面からストア掲載用スクリーンショットを作る。

- [Cav](cav_2026-11-23.json) — Cavalryでモーショングラフィックスの制作・レンダリングを支援する。
- [TrackGleam](trackgleam_2026-11-23.json) — 楽曲の音量や音質の確認と公開準備を支援し、外部の制作ツールへ案内する。
- [Tatty — Tattoo ideas & design](tatty-tattoo-ideas-design_2026-11-23.json) — タトゥーの参考例を探し、オリジナルのデザイン案を作成・修正する。
- [Kombai](kombai_2026-11-23.json) — Codexでページや製品UIのデザイン案を作り、編集可能なキャンバスで比較・修正する。
- [AI Video Maker Gem](ai-video-maker-gem_2026-11-23.json) — 文章や参考画像・動画から動画を生成し、編集・延長する。
- [YouWorkForThem](youworkforthem_2026-11-23.json) — フォント・グラフィック・写真を検索し、類似フォントや素材の詳細を確認する。
- [WizPrompt Studio](wizprompt-studio_2026-11-23.json) — 楽曲のアイデアから音楽生成用のプロンプトや歌詞を作り、企画や版を管理する。

- [AVSBL Website Builder](avsbl-website-builder_2026-11-23.json) — AVSBLのウェブサイト下書きを会話で作成・編集する。
- [Gradients Studio](gradients-studio_2026-11-23.json) — サイトやスライド向けのグラデーション背景を作成・調整する。
- [Dịch Anh Việt](dich-anh-viet_2026-11-23.json) — 医療従事者や学習者向けに英語・ベトナム語の翻訳や用語学習、OET練習を支援する。
- [MeltFlex](meltflex_2026-11-23.json) — 室内や外観の写真からデザイン案を作り、仮想家具配置や動画化を支援する。
- [Mondovo](mondovo_2026-11-23.json) — 事業の説明からウェブサイトを設計・編集し、公開や運用を支援する。

- [Moon & Star Map](moon-star-map_2026-11-23.json) — 指定した日時の月相や星空を確認し、記念用のポスターを作る。
- [Daydream](daydream_2026-11-23.json) — 文章から最大2分のインスト曲を作り、パートごとに再生・調整する。
- [Your Color Palette](your-color-palette_2026-11-23.json) — 自撮り写真を用いたパーソナルカラーの候補と配色を表示する。
- [Fablyn](fablyn_2026-11-23.json) — 短い説明動画やスライドを作成・修正し、Fablynで確認する。
- [ScoreStarling](scorestarling_2026-11-23.json) — 音声や楽譜画像などを編集可能な楽譜に変換し、さまざまな形式に書き出す。
- [Raylight](raylight_2026-11-23.json) — Raylightのブラウザ編集画面で製品紹介やアプリ紹介の動画を制作・編集する。
- [Designelier](designelier_2026-11-23.json) — 統一したスタイルのアイコンや小さなイラストのセットを生成する。

- [Renoise](renoise_2026-11-23.json) — 広告や短編などの動画・画像・音楽の生成と素材分析を支援する。
- [Theme Emporium](theme-emporium_2026-11-23.json) — UIテーマやデザイントークンを確認し、専用ウィジェット内で配色などを試す。
- [OpenClip](openclip_2026-11-23.json) — 動画から共有向けの場面を探し、字幕を付けて書き出す。
- [RoomLab.app](roomlab-app_2026-11-23.json) — 室内・物件写真から家具配置や内装変更のイメージを作る。
- [KozyGrid](kozygrid_2026-11-23.json) — アイデアや画像から太い糸のブランケット用の編み図を作り、編集する。
- [GoFaceless](gofaceless_2026-11-23.json) — 写真とテンプレートを使った短い動画や顔出しなしの動画を制作する。
- [SoeMind](soemind_2026-11-23.json) — 小規模事業向けに広告動画・商品画像・音声などを制作する。
- [PrintNexus Toolbox](printnexus-toolbox_2026-11-23.json) — 画像から単色の平らなリソフェイン用3Dモデルを作成する。
- [style-my-space.com](style-my-space-com_2026-11-23.json) — 写真や説明から、予算に応じた部屋の模様替えや買い物の計画を提案する。
- [Rephrasy](rephrasy_2026-11-23.json) — AIで書いた下書きの表現を調整し、読みやすさを確認する。

- [convert3d](convert3d_2026-11-23.json) — 3D・CADファイルを別形式に変換し、3Dプレビューする。
- [PromptKosh](promptkosh_2026-11-23.json) — 公開スタイルのプロンプトを探し、ChatGPTの画像機能で画像を作る。
- [Print Ready](print-ready_2026-11-23.json) — 寸法や写真をもとに、3Dプリント向けの部品を設計する。
- [aicut](aicut_2026-11-23.json) — 短い動画や画像・音声を制作し、確認後のSNS投稿を支援する。
- [Flownato](flownato_2026-11-23.json) — 実在するモバイルアプリの画面や操作フローを探し、UI設計の参考にする。
- [Poolday](poolday_2026-11-23.json) — Pooldayのワークスペースで動画や画像の制作を依頼し、進捗や修正を管理する。
- [AppScreenshotStudio](appscreenshotstudio_2026-11-23.json) — アプリストア掲載用のスクリーンショットを作り、レイアウトなどを調整する。
- [LivePair](livepair_2026-11-23.json) — 画像・動画生成のプロンプトとその生成例を検索する。
- [PrintMap](printmap_2026-11-23.json) — 場所やスタイルを指定して、地図ポスターを作成・編集する。
- [Aaina Product Photos](aaina-product-photos_2026-11-23.json) — 商品写真から架空のモデルが着用・所持する商品画像を作成する。

- [Blendstra](blendstra_2026-11-23.json) — 3Dモデルを生成・確認・修正し、権限を指定して共有する。
- [Restream](restream_2026-11-23.json) — 複数プラットフォームへのライブ配信の予定・配信・管理を支援する。
- [Podigee](podigee_2026-11-23.json) — ポッドキャストのエピソード、文字起こし、配信状況や分析を管理する。
- [Alpenmarketing QR-Code](alpenmarketing-qr-code_2026-11-23.json) — URLや連絡先などからPNG形式のQRコードを作る。
- [Art Overlay](art-overlay_2026-11-23.json) — 手描きで画像を紙や壁などに写すための下絵と手順を用意する。
- [SpriteCook](spritecook_2026-11-23.json) — ゲーム向けスプライト、タイル、アニメーションやUI素材を作る。
- [Batch Banana](batch-banana_2026-11-23.json) — 画像・動画の生成や画像編集、複数プロンプトの一括処理を支援する。
- [Pixara](pixara_2026-11-23.json) — 画像・動画・音声の生成や編集、動画への素材の組み立てを行う。
- [Handymade](handymade_2026-11-23.json) — 手作り化粧品や石けん向けの材料、商品情報や資料を探す。
- [AutoSprite](autosprite_2026-11-23.json) — 2Dゲーム向けにキャラクターのアニメーションとスプライトシートを作る。

- [Logos do Brasil](logos_do_brasil_2026-11-23.json) — ブラジルのロゴ公開カタログでブランドや形式・出典・利用条件を調べる。
- [Moodle: Mood Board plan+design](moodle_mood_board_plan_design_2026-11-23.json) — 対話型のムードボードを作成・編集する。
- [Idea Generator](idea_generator_2026-11-23.json) — 概念を分解・組み合わせて制約を保ちながら新しい発想を生み出す。
- [Typography Studio](typography_studio_2026-11-23.json) — フォントの設計・字間調整・表示見本の確認を支援する。
- [Nova Creative](nova_creative_2026-11-23.json) — 画像・動画・音声・3D素材の生成ワークフローを作り、設定や見積もりを確認する。
- [Predis.ai](predis_ai_2026-11-23.json) — アイデアや商品URLから広告動画・画像やSNS投稿用素材を制作する。
- [Rawnd](rawnd_2026-11-23.json) — カメラのRAW内のJPEG表示や撮影情報の確認、写真の仕上げ候補選びを支援する。
- [YouCam](youcam_2026-11-23.json) — 顔や肌の特徴に基づく美容提案、メイクや髪型のプレビュー、写真編集を支援する。
- [Nafy AI Song Generator](nafy_ai_song_generator_2026-11-23.json) — 楽曲やインストの生成、カバー、楽曲の延長や声の変更を支援する。
- [Eddie](eddie_2026-11-23.json) — Eddieのプロジェクト内の映像を確認・編集し、完成動画や編集タイムラインを出力する。

- [AI Video Maker FX](ai-video-maker-fx_2026-11-23.json) — 文章や画像をもとに動画を生成し、既存動画の編集・延長を支援する。
- [Rebrand](rebrand_2026-11-23.json) — 公開デザインカタログからブランドやビジュアル素材を検索し、似た参考例を探す。

- [Bloomroom](bloomroom_2026-11-23.json) — 花や容器を選び、編集可能なデジタル3Dの花束を作る。
- [Animx](animx_2026-11-23.json) — 文章や静止画から画像・動画を生成し、進捗を確認する。
- [Vidova](vidova_2026-11-23.json) — 素材の内容を確認し、字幕や音楽を加えて動画の編集・出力を支援する。
- [Video Grab](video-grab_2026-11-23.json) — 再利用可能な動画とライセンス・出典表記を探し、自分の動画の公式書き出し手順を案内する。
- [Inkdrop](inkdrop_2026-11-23.json) — 画像をTシャツなどの商品に配置し、選択肢や完成イメージを確認する。
- [MAP Audio](map-audio_2026-11-23.json) — 録音の波形・音量を解析し、ビートや音声エフェクトを扱う。
- [App Listing Screenshots](app-listing-screenshots_2026-11-23.json) — アプリストア掲載用の画像を、見出しや端末枠を付けて作成する。
- [Packaging Design Assistant](packaging-design-assistant_2026-11-23.json) — 商品のパッケージ案、表示面、印刷準備やモックアップを検討する。
- [Moda - Slides & Designs](moda-slides-designs_2026-11-23.json) — 編集可能なスライドや販促・SNS向け素材を作成し、各形式に書き出す。
- [Phoenix One Prompt Studio](phoenix-one-prompt-studio_2026-11-23.json) — 画像・動画生成に使うプロンプトや映像演出の指示を作る。

- [ULLIMO](ullimo_2026-11-23.json) — 保存済みの音声・動画プロジェクトやトークン残高を確認し、音声生成を管理する。
- [Flat](flat_2026-11-23.json) — 楽譜を作成・検索し、MusicXMLやMIDIで書き出す。
- [Misar.Blog](misar-blog_2026-11-23.json) — ブログ記事の執筆・公開予定や反応の確認を支援する。
- [Adly](adly_2026-11-23.json) — ブランドに合わせたSNS投稿や広告の制作・予約投稿を支援する。 TikTok対応状況は説明間に相違があり未確認。

- [Clypmint: AI Video Editor](clypmint-ai-video-editor_2026-11-23.json) — 映像や台本から動画を作り、字幕やクリップの編集を支援する。
- [Image to Video (MegaScenes)](image-to-video-megascenes_2026-11-23.json) — MegaScenesの画像ライブラリから画像を選び、動きを指定して短い動画を作る。
- [TeamTime Make It Real](teamtime-make-it-real_2026-11-23.json) — 衣類のデザインを商品としてプレビューし、購入者や店舗所有者の操作を支援する。
- [Contenta Converter](contenta-converter_2026-11-23.json) — Windows上で画像の一括変換・縮小やPDFの画像化を支援する。

- [Viral Hook Engine](viral-hook-engine_2026-11-23.json) — SNS投稿の冒頭を、収録された型を使って作成・調整する。
- [AI Jingle Maker](ai-jingle-maker_2026-11-23.json) — 音声と既存の音素材を組み合わせ、短いジングルを制作する。
- [Print Shop by BYB](print-shop-by-byb_2026-11-23.json) — 画像からステッカーやラベルの印刷用プレビューと注文リンクを作る。
- [Glif](glif_2026-11-23.json) — 画像・動画・音声を同じプロジェクトで作成し、後から続きを編集する。
- [Globestudio](globestudio_2026-11-23.json) — ドット地図や3D地球儀のデザインリンクと埋め込みコードを作る。
- [AI Voiceover](ai-voiceover_2026-11-23.json) — 文章からナレーション音声を作り、MP3のリンクを返す。
- [Text to Speech (MegaScenes)](text-to-speech-megascenes_2026-11-23.json) — 台本を読み上げた音声をMegaScenesで作成する。
- [Wonder](wonder_2026-11-23.json) — 実際のHTML・CSSを使うキャンバスで画面の設計や編集を支援する。
- [Cattalog](cattalog_2026-11-23.json) — 表データや画像を使って商品カタログを作成・編集し、PDFに出力する。
- [One4Wall](one4wall_2026-11-23.json) — 雰囲気や色からスマートフォン向け壁紙を探し、表示・保存する。

- [refern Notan Generator](refern-notan-generator_2026-11-23.json) — 画像を2〜5段階の明暗に分け、絵や写真の構図を確認する。
- [Songtekst schrijven](songtekst-schrijven_2026-11-23.json) — 主にオランダ語で記念日などのオリジナル歌詞を作り、音節や韻を確認する。
- [Linepace Teleprompter](linepace-teleprompter_2026-11-23.json) — 原稿をスクロール表示し、スピーチの読み上げ時間を見積もる。
- [Ember Websites](ember-websites_2026-11-23.json) — 事業紹介やポートフォリオなどのサイトを会話で作り、プレビュー・公開する。
- [Faceless.video](faceless-video_2026-11-23.json) — 顔出しなしの動画を作り、SNSへの投稿を自動化すると説明する。
- [Music Generator (MegaScenes)](music-generator-megascenes_2026-11-23.json) — ジャンルや雰囲気を指定して、インストゥルメンタル曲を作る。
- [Gulab](gulab_2026-11-23.json) — 画像や短い動画を生成し、Gulabのプロジェクトで管理する。
- [PINOC](pinoc_2026-11-23.json) — 文章や動画から3Dキャラクター向けの動きや環境を作る。
- [UlazAI Media](ulazai-media_2026-11-23.json) — 対応モデルを選び、提供枠を使った非公開の1K画像生成を支援する。
- [DesignerBox](designerbox_2026-11-23.json) — 商品写真から広告やネットショップ向けの画像を作成・編集する。

- [Formatry](formatry_2026-11-23.json) — 商品写真や文章から広告を作成・編集し、画像や動画に出力する。
- [Fuzzbucket](fuzzbucket_2026-11-23.json) — ブランドに合わせた画像・動画・音声・文章の制作をワークスペースで管理する。
- [Luma AI](luma-ai_2026-11-23.json) — 画像や動画を生成し、動画の延長や画角の変更を行う。
- [CookUp](cookup_2026-11-23.json) — 保存した音楽セッションを再生・編集し、楽曲やビートの制作を支援する。
- [Diorama](diorama_2026-11-23.json) — 文章から小さな3Dボクセルの風景を作り、会話で変更する。
- [Ringoz](ringoz_2026-11-23.json) — 入力した言葉を歌う着信音やアラームを作る。
- [1TapEdit AI Studio](1tapedit-ai-studio_2026-11-23.json) — 画像・動画・ナレーションを生成する。
- [Video Crop](video-crop_2026-11-23.json) — 短い動画の中央を横長・縦長・正方形に切り抜く。
- [Media Studio (MegaScenes)](media-studio-megascenes_2026-11-23.json) — 複数のモデルから選び、画像・動画・音声や音楽を生成する。
- [HeyTurbine](heyturbine_2026-11-23.json) — ブランド調査・コンテンツ制作の説明と内包アプリ欄の読み取り専用の説明が異なり、対応範囲は未確認。


- [Krumzi](krumzi_2026-11-23.json) — SNS用の編集可能な画像やカルーセルを作成・出力する。
- [Textile Designer AI](textile-designer-ai_2026-11-23.json) — 柄を印刷用に調整し、繰り返し模様や色違いを作る。
- [Commish](commish_2026-11-23.json) — 物品の製作方法・数量別費用を検討し、見積もり依頼をまとめる。
- [Video Editor AI](video-editor-ai_2026-11-23.json) — ライブラリの動画を指示に沿って画風変更・リフレーム・延長する。
- [Image Upscaler](image-upscaler-megascenes_2026-11-23.json) — ライブラリ内の画像を高解像度に拡大する。
- [Viral Recreate Ai](viral-recreate-ai_2026-11-23.json) — 画像や動画を分析し、生成用プロンプトや動きの計画を作る。
- [AI Headshots — MyBestAngle](ai-headshots-mybestangle_2026-11-23.json) — 自分の自撮りからプロフィール用の人物画像を作成する。
- [Wevi](wevi_2026-11-23.json) — テンプレートと実際の製品画面を使い、ソフトウェアの紹介動画を作る。
- [Draw40](draw40_2026-11-23.json) — 保存した図やホワイトボードを作成・検索・編集する。
- [Tunmire](tunmire_2026-11-23.json) — 原稿から書籍本文PDF・EPUB・表紙を作り、出版規格の確認や編集レビューを行う。


- [Plnty](plnty_2026-11-24.json) — 写真や画像を編集・拡大し、静止画から動画を作る。
- [Beatwise Metronome](beatwise-metronome_2026-11-24.json) — メトロノームの設定や音符の長さの計算、テンポ練習計画を支援する。


- [Image Generator（MegaScenes）](image-generator-megascenes_2026-11-24.json) — 文章で指定した写真風・イラスト・3D風などの画像を作成する。


- [Comfy Cloud](comfy-cloud_2026-11-24.json) — 画像・動画・音声・3D素材をモデルやワークフローから生成する。
- [Synergieloc CAO](synergieloc-cao_2026-11-24.json) — 住宅の間取り・図面・工程表やフランスの建築許可書類の下書きを支援する。
- [Art Goat](art-goat_2026-11-24.json) — 美術家向けの助成金・公募・滞在制作などを検索する。
- [SplitMetrics Lyra](splitmetrics-lyra_2026-11-24.json) — モバイルアプリ向けの動画・画像広告を作成し、別サイズや言語に展開する。
- [GHEM](ghem_2026-11-24.json) — 文章や参考画像から商品画像・動画を生成し、プロジェクトで管理する。
- [Kinetik](kinetik_2026-11-24.json) — SNS向けの投稿や動画を作り、トレンド調査や投稿の管理を支援する。
- [Tabularia](tabularia_2026-11-24.json) — 書籍・記事・脚本の構成管理や原稿の読み直し・改稿を支援する。
- [Muziek maken met AI](muziek-maken-met-ai_2026-11-24.json) — 記念日などに向けたオリジナルの歌を作り、チャットで再生する。
- [HospitalityLens](hospitalitylens_2026-11-24.json) — 宿泊施設や物件の掲載写真を調整し、元画像と比較する。
- [Mozonic](mozonic_2026-11-24.json) — 楽曲ミックスを分析・補正し、マスタリングやステムの書き出しを行う。


- [Media.io](media-io_2026-11-24.json) — テキストや画像などから画像・動画を生成する。モデル・操作の掲載数は詳細本文とアプリ欄で異なり未確認。


- [Scenelith](scenelith_2026-11-24.json) — 画像の作成・編集や、参考素材からの動画生成を行う。
- [Logo Maker（MegaScenes）](logo-maker-megascenes_2026-11-24.json) — ブランドの説明からロゴ案を画像として作る。
- [MimartLabs](mimartlabs_2026-11-24.json) — 建築モデルや図面を作成・編集し、DXFに出力する。
- [regards.design](regards-design_2026-11-24.json) — 実在するウェブサイトの各部分を見た目から検索し、デザインの参考を探す。
- [Aqueduct](aqueduct_2026-11-24.json) — 手続き型テクスチャやPBR素材を作成・編集する。
- [SnapDub](snapdub_2026-11-24.json) — 長い動画から字幕付きの縦型短編を作成する。
- [NOXI](noxi_2026-11-24.json) — 話題や構成案からプレゼン資料を作成・編集し、PDF等に出力する。
- [Ava Studio](ava-studio_2026-11-24.json) — 短い動画の参考調査や、広告企画・画像・動画・音声の制作を支援する。


- [MAP Audio Tools](map-audio-tools_2026-11-24.json) — 録音の分析や音声処理。書き出し・利用条件は詳細本文とアプリ欄で相違があり未確認。


- [ReelsFarm](reelsfarm_2026-11-24.json) — SNS向けの画像・短編動画・スライドショーを作成する。
- [LNX](lnx_2026-11-24.json) — リンクやSNSをまとめたプロフィールページの下書きを作る。
- [MyBeatz](mybeatz_2026-11-24.json) — 指定したスタイルやテンポを目標にインストゥルメンタルのビートを作る。
- [PartyPass](partypass_2026-11-24.json) — 招待状を共有可能なイベントページとして設置する。
- [Visual Sandbox](visual-sandbox_2026-11-24.json) — 動画・広告・画像・音声などの生成や編集を支援する。
- [TuneCraft: AI Music Generator](tunecraft-ai-music-generator_2026-11-24.json) — 説明や雰囲気の指定から2種類の楽曲を作る。
- [Images & Video](images-video_2026-11-24.json) — 文章から画像・短い動画を生成してジョブを確認する。
- [Luw.ai](luw-ai_2026-11-24.json) — 部屋や建物の画像から内外装デザインや3Dモデルを作る。
- [Archome AI](archome-ai_2026-11-24.json) — 部屋や建物の画像を模様替えし、スケッチから完成イメージを作る。
- [pen.dev](pen-dev_2026-11-24.json) — 会話内のキャンバスでウェブやアプリ画面などをデザインし、.penファイルに保存する。


- [Scraaatch](scraaatch_2026-11-24.json) — 削るとメッセージが現れるデジタルカードを作る。
- [SVG.new](svg-new_2026-11-24.json) — 画像を編集可能なSVGに変換し、色や形を調整する。
- [Wrap](wrap_2026-11-24.json) — 写真から商品用モックアップを作り、デザインを配置して画像に出力する。
- [AIGE Carousel Studio](aige-carousel-studio_2026-11-24.json) — 記事やアイデアからSNS用の複数枚画像を作成・編集する。
- [ListingScene](listingscene_2026-11-24.json) — 不動産写真の家具配置や明るさなどを調整し、元画像と比較する。
- [Unsora](unsora_2026-11-24.json) — 長い動画を字幕付き短編に編集し、SNS投稿の予約を支援する。
- [AutoShot](autoshot_2026-11-24.json) — 車両販売用の写真に背景やナンバープレート処理を適用する。
- [BrickBuilder AI](brickbuilder-ai_2026-11-24.json) — 文章からLEGO互換ブロックのモデルを作成・編集する。
- [Pixel Art Maker](pixel-art-maker-megascenes_2026-11-24.json) — 説明からレトロなドット絵風画像を作る。


- [Alpenmarketing Bildkompressor](alpenmarketing-bildkompressor_2026-11-24.json) — 画像を圧縮し、品質や出力形式を選んでサイズの変化を確認する。
- [AI Content Drop](ai-content-drop_2026-11-24.json) — 動画や画像、字幕付き広告、縦型ドラマなどの制作を支援する。
- [Pixel Engine](pixel-engine_2026-11-24.json) — ドット絵のスプライトやループアニメーション、スプライトシートを作る。
- [Voyager Video & 3D](voyager-video-3d_2026-11-24.json) — 画像・動画・音声・3Dモデルを生成し、3Dモデルを加工する。
- [Cenno](cenno_2026-11-24.json) — イベントや撮影スペースの企画・構成を支援する。 対応範囲は説明間で相違があり未確認。

- [DupeFont](dupefont_2026-11-24.json) — 画像の文字に似た無料・オープンソースフォントを探す。
- [Avatar Maker](avatar-maker-megascenes_2026-11-24.json) — 文章からプロフィール用のアバター画像を作る。
- [Beat Maker](beat-maker-megascenes_2026-11-24.json) — ジャンルやテンポからインストゥルメンタルのビートを作る。
- [Imagen for Real Estate](imagen-for-real-estate_2026-11-24.json) — 不動産掲載用の写真の明るさ・色・傾きなどを整える。
- [CILA](cila_2026-11-24.json) — InstagramやTikTokの投稿動向を調べ、企画の参考を保存する。
- [RTST AI](rtst-ai_2026-11-24.json) — 画像・動画を生成し、参考動画の動きをキャラクターに移す。
- [T-Shirt Art](t-shirt-art_2026-11-24.json) — 文章からTシャツやパーカー向けのプリント画像を作る。
- [MorphaReels](morphareels_2026-11-24.json) — 短い縦型動画の文字や画像、アニメーションを編集する。
- [ScriptNib](scriptnib_2026-11-24.json) — ScriptNibのアカウントで利用できるツールをChatGPTに接続する。
- [Photo AI Studio](photo-ai-studio_2026-11-24.json) — 添付した写真から人物画像を作成し、背景の変更などを行う。

- [Tattoo Designs](tattoo-designs_2026-11-24.json) — 文章からタトゥーのデザイン案を作る。
- [StemConsole](stemconsole_2026-11-24.json) — 楽曲をパート別に分け、ミックスや練習用の伴奏を作る。
- [Chaptershift](chaptershift_2026-11-24.json) — 小説の設定や登場人物、場面、原稿をChaptershiftで管理・執筆する。
- [EdThumb](edthumb_2026-11-24.json) — YouTubeやShorts向けのサムネイルを作成・編集し、案を比較する。
- [Privacy Blur](privacy-blur_2026-11-24.json) — 短い動画の指定した固定範囲にぼかしを入れる。
- [Designobo](designobo_2026-11-24.json) — HTMLの画面としてUIの試作を作成・編集し、表示確認やコード化を行う。
- [Hangeul Fonts](hangeul-fonts_2026-11-24.json) — 無料の韓国語フォントを探し、用途別のライセンス情報を確認する。
- [Givon AI](givon-ai_2026-11-24.json) — 参考画像や文章から画像・動画・音楽・ナレーションを作る。
- [App Icons](app-icons_2026-11-24.json) — 文章からアプリ用のアイコン画像を作る。
- [layZ AI](layz-ai_2026-11-24.json) — 動画の作成・編集・画質調整や書き出しを支援する。

- [MakeDeez](makedeez_2026-11-24.json) — 写真や画像を衣類・ギフト商品に配置してプレビューし、商品を比較する。
- [Speed Studio](speed-studio_2026-11-24.json) — 音声のテンポも合わせて短い動画の再生速度を変更する。
- [ClipFabulous](clipfabulous_2026-11-24.json) — 広告やSNS向けの画像を生成・編集する。
- [Thumbnail Maker（MegaScenes）](thumbnail-maker-megascenes_2026-11-24.json) — 動画のタイトルや場面から16:9のサムネイル画像を作る。
- [GiftsToPrint](giftstoprint_2026-11-24.json) — 記念年の出来事などを盛り込んだ新聞風ポスターを注文する。
- [Fontesh](fontesh_2026-11-24.json) — 画像に含まれるペルシャ語フォントの候補を探し、実際のフォントで比較する。

- [Wandcase Creator](wandcase-creator_2026-11-24.json) — ブランドの設定を使い、SNS画像や短編動画を作成・編集する。
- [LiveReacting](livereacting_2026-11-24.json) — 録画済み動画をループ配信・予約配信し、配信状況を確認する。
- [Coloring Pages（MegaScenes）](coloring-pages-megascenes_2026-11-24.json) — 指定した題材と対象年齢に合わせ、印刷用の塗り絵を作る。
- [Blog2Video](blog2video_2026-11-24.json) — ブログ記事や文書からナレーション付き動画を作成・編集する。
- [Moodboards](moodboards-manymotions_2026-11-24.json) — 文章の企画から5種類のビジュアル方向を画像にする。
- [Stickers by Abracadabrax](stickers-by-abracadabrax_2026-11-24.json) — 文章からステッカーや絵文字風の画像を作る。
- [Cross-stitch Studio](cross-stitch-studio_2026-11-24.json) — 写真を編集可能なクロスステッチ図案に変換し、進捗を記録する。
- [Meme Maker](meme-maker-megascenes_2026-11-24.json) — 文章とキャプションからオリジナルのミーム画像を作る。
- [Album Covers](album-covers-megascenes_2026-11-24.json) — 楽曲名やジャンルから正方形のアルバム・シングル用表紙を作る。
- [Book Covers（MegaScenes）](book-covers-megascenes_2026-11-24.json) — 書名・著者・ジャンルから縦長の書籍表紙画像を作る。

- [Framesurfer](framesurfer_2026-11-24.json) — 文章や画像から画像・短い動画・楽曲を作る。
- [ACAE Portfolio](acae-portfolio_2026-11-24.json) — ACAEのモーションデザイン作品を検索し、問い合わせ文を下書きする。

- [Portrait Studio](portrait-studio_2026-11-24.json) — 人物写真の背景・照明・構図を調整し、仕上がりを比較する。
- [ColoringBookify](coloringbookify_2026-11-24.json) — 塗り絵本を企画・作成・編集し、印刷用PDFで開く。
- [Tonebook Palette](tonebook-palette_2026-11-24.json) — 質問への回答や指定色から配色を選び、服装や持ち物のボードを作る。
- [Voice213](voice213_2026-11-24.json) — アルジェリア・チュニジア・リビアのダリジャ語の音声や音声エージェントを作る。
- [Posters by Abracadabrax](posters-by-abracadabrax_2026-11-24.json) — 見出しや日時などの文章からポスター・チラシの画像を作る。
- [Morphic](morphic_2026-11-24.json) — 画像・動画・音声の作成や編集を行い、保存素材を参照する。
- [Partwright](partwright_2026-11-24.json) — 寸法を指定して交換部品などの3Dモデルを設計し、プレビューや印刷の見積もりを行う。 見積もり先の説明に相違があり未確認。

- [Dayfaro](dayfaro_2026-11-24.json) — 文章から複数話者のポッドキャストの台本・音声を作る。オンライン調査の対応範囲は説明間で相違があり未確認。

- [Masonry: AI Videos & Reels](masonry-ai-videos-reels_2026-11-24.json) — 文章や写真から動画・商品画像を作り、字幕や音声を加える。
- [Sticker Maker（MegaScenes）](sticker-maker-megascenes_2026-11-24.json) — 題材と画風からステッカー画像を作る。

- [Etch Express](etch-express_2026-11-24.json) — 彫刻作業のレイアウトや受賞者一覧を作成し、PDF・SVGへ書き出す。
- [Explainium](explainium_2026-11-24.json) — アイデアや記事から文字・図を使った短い説明動画を作る。
- [Artelo Print Shop](artelo-print-shop_2026-11-24.json) — 写真や作品の額装・印刷イメージを選び、注文状況を確認する。
- [Studia](studia_2026-11-24.json) — 複数のデザイン案をキャンバスに並べ、指示や範囲指定で編集する。
- [Reflections Licensed Studio](reflections-licensed-studio_2026-11-24.json) — 契約済みの肖像ライセンスを使った画像の候補作成と承認を支援する。
- [Album Covers by Abracadabrax](album-covers-by-abracadabrax_2026-11-24.json) — 楽曲名や雰囲気から正方形のアルバム表紙画像を作る。
- [Lustra Studio](lustra-studio_2026-11-24.json) — 宝飾品の商品画像を作成・編集し、色違いや着用風の画像を作る。
- [Photoshoot GPT: AI Fashion](photoshoot-gpt-ai-fashion_2026-11-24.json) — 衣類の商品画像から着用写真や商品動画を作成する。
- [Tattoo Designer](tattoo-designer-megascenes_2026-11-24.json) — 題材・画風・場所からタトゥーの図案画像を作る。
- [Character App](character-app_2026-11-24.json) — 写真や文章からキャラクターを作り、短い動画や物語に登場させる。

- [Dr.SHI-GYO](dr-shi-gyo_2026-11-24.json) — 医師向けの日本語教育コンテンツについて、動画企画・台本・図解・編集用素材の制作を支援する。
- [Birthday Songs](birthday-songs-abracadabrax_2026-11-24.json) — 名前や思い出を入れた誕生日の歌詞と楽曲を作る。
- [Podcast Intros](podcast-intros_2026-11-24.json) — 番組名や雰囲気からポッドキャスト用の短いジングルを作る。
- [Deck.gallery](deck-gallery_2026-11-24.json) — プレゼン資料やスライドの構成・デザイン事例を検索する。
- [OwlCAD](owlcad_2026-11-24.json) — 寸法を指定して3D印刷用の編集可能なCAD部品を作り、形状や印刷条件を確認する。
- [PatchDesign.AI](patchdesign-ai_2026-11-24.json) — ワッペンのデザイン案を作り、種類・大きさ・数量に応じた価格を確認する。
- [3D Animation](3d-animation-megascenes_2026-11-24.json) — 文章や保存済み画像から3Dアニメ風の短い動画を作る。
- [Pitch Decks](pitch-decks-manymotions_2026-11-24.json) — スタートアップの説明から、投資家向けの6枚のスライド画像を作る。
- [3dCMS](3dcms_2026-11-24.json) — 会話から歩き回れる3Dウェブページを作成・修正し、共有用リンクを公開する。
- [Beveled](beveled_2026-11-24.json) — 画面画像から端末モックアップやアプリ紹介用画像・動画を作る。

- [Clipify](clipify_2026-11-24.json) — Clipifyの配信者・オーバーレイ・プレイリストや外観を管理する。
- [HaircutAI](haircutai_2026-11-24.json) — 自撮り写真や髪の情報から髪型候補を探し、自分の写真で試す。
- [Bandmixr](bandmixr_2026-11-27.json) — 自分の録音の音量や音質を確認し、パート別のミックスやマスタリングを行う。
- [EzUGC](ezugc_2026-11-27.json) — 動画広告や人物が話す広告、静止画広告を作り、完成動画に字幕を付ける。
- [Website Design](website_design_2026-11-27.json) — ウェブサイトの配色・レイアウト・HTML/CSSの案を作り、共有されたページをレビューする。
- [Game App Builder](game_app_builder_2026-11-27.json) — ゲームの企画書やコード修正、ストア掲載文の作成を支援し、外部ビルダーへ案内する。
- [AdStar](adstar_2026-11-27.json) — 商品ページや写真から動画広告や商品画像を作る。
- [Freegma](freegma_2026-11-27.json) — チャットからウェブやアプリの画面を設計し、HTMLとしてプロジェクトに保存する。
- [Clout](clout_2026-11-27.json) — 画像・動画やAIインフルエンサー、商品向け広告素材を作る。
- [Sloosh](sloosh_2026-11-27.json) — 商品画像、広告のバリエーション、短い商品動画を作る。

- [PromptFy](promptfy_2026-11-27.json) — 動画台本やプロンプター表示を管理し、字幕・編集や音声処理を支援する。
- [Supareels](supareels_2026-11-27.json) — AI生成された既存の動画素材や画面効果を検索する。
- [Stirloom Family Recipe Book](stirloom-family-recipe-book_2026-11-27.json) — 手書きのレシピカードを文字起こしし、写真と並べた家族向けレシピ本を作る。 最低レシピ数は説明間で相違があり未確認。

- [Inspiration by VASA](inspiration-by-vasa_2026-11-27.json) — スタイルや色からデザインの参考を探し、配色案やフォントの組み合わせを調べる。
- [Aya Studio](aya-studio_2026-11-27.json) — 子ども向けの絵や短いアニメ、歌、ナレーションを制作する。
- [ThreadCam](threadcam_2026-11-27.json) — デザインを衣服の3Dプレビューに配置し、印刷・配送の価格を確認する。
- [Corte](corte_2026-11-27.json) — ブランド向けの画像・動画・音声やSNS投稿を作成・管理し、公開を支援する。
- [Emoji Maker](emoji-maker_2026-11-27.json) — 顔や物、感情を説明してチャット向けの小さな絵文字画像を作る。
- [Contentdrips](contentdrips_2026-11-27.json) — ブランドのデザインや文章に合わせてSNS用の画像・複数枚投稿・文章を作成する。
- [Autodesk Flow Studio](autodesk-flow-studio_2026-11-27.json) — 文章や写真から画像・3Dモデルを作り、形状やテクスチャを調整する。
- [WikiBrand](wikibrand_2026-11-27.json) — 公開サイトからブランドのロゴ・色・書体などを調べる。
- [Donefeed](donefeed_2026-11-27.json) — 保存したテーマで投稿を作り、レイヤーや文章を編集してPNGに出力する。
- [Epictime](epictime_2026-11-27.json) — 子どもと読む挿絵付きの短い物語を作り、ナレーションなどで楽しむ。

- [Invitations by MegaScenes](invitations-by-megascenes_2026-11-27.json) — 用途と文章を指定して招待状やグリーティングカードの画像を作る。
- [VOVV](vovv_2026-11-27.json) — 商品画像・動画を制作し、競合の広告やコンテンツを調べる。
- [Creatify Ad Agent](creatify-ad-agent_2026-11-27.json) — 商品情報や参考素材から動画広告を作り、映像や字幕、音楽を調整する。
- [Moqups](moqups_2026-11-27.json) — Moqupsのプロジェクト内でワイヤーフレームや図、ホワイトボードを確認・編集する。
- [Linearity](linearity_2026-11-27.json) — ブランド素材を使った編集可能なデザインやSVGを作成し、ファイルを管理する。
- [A1 Gallery](a1-gallery_2026-11-27.json) — 実在するウェブサイトや各ページのデザイン事例を検索・比較する。 掲載数・保存機能は説明間に相違があり未確認。

- [GenflowAI](genflowai_2026-11-27.json) — 画像・動画・音声・文章を作り、保存済みの制作ワークフローを実行する。
- [Trykr](trykr_2026-11-27.json) — 名刺やチラシなどの印刷用データを作り、価格を確認する。
- [Photo Editor](photo-editor_2026-11-27.json) — ライブラリ内の写真を文章で指示して背景や色などを変更する。
- [adkix](adkix_2026-11-27.json) — サイトやアイデアを基に縦型の短い動画広告を作る。
- [Pick My Costume](pick-my-costume_2026-11-27.json) — 手持ちの材料から作りやすいハロウィーン衣装を探す。
- [Retiplex](retiplex_2026-11-27.json) — 商品情報からAI俳優を使う動画広告の企画・制作を進める。
- [Artboard Mockups](artboard-mockups_2026-11-27.json) — 衣服やパッケージ、端末のモックアップや3Dアニメーションを編集する。
- [Stewdio](stewdio_2026-11-27.json) — 製品紹介やUIデモのモーショングラフィックを作成・編集する。
- [VideoDB](videodb_2026-11-27.json) — 動画の切り抜き・字幕付け・文字起こしや、映像内容の検索と分析を行う。
- [ChatCut](chatcut_2026-11-27.json) — ChatCutで素材の取り込み、動画編集、字幕や音声の追加、書き出しを支援する。

- [Raelume](raelume_2026-11-27.json) — 画像・動画・3Dモデル・音声を生成し、Raelumeのプロジェクトに保存する。

- [BatchEdits](batchedits_2026-11-27.json) — 複数の動画に字幕・無音除去・切り抜きなどを適用する。
- [ArivuStudio](arivustudio_2026-11-27.json) — 会話から動画・音楽・音声・効果音・画像を制作する。
- [Bazaart Photoshoot](bazaart-photoshoot_2026-11-27.json) — 衣服やアクセサリーの画像から商品写真やモデル着用画像を作る。
- [JsonCut](jsoncut_2026-11-27.json) — 画像や動画の編集プロジェクトを作成し、字幕・音声などを調整する。
- [WRITER PRO PLUS](writer-pro-plus_2026-11-27.json) — ノンフィクション本の企画から原稿作成・推敲・販促までを支援する。
- [Pikes](pikes_2026-11-27.json) — ブランド素材の整理や編集可能なデザイン・画像・動画・音声の制作を支援する。
- [Playyy](playyy_2026-11-27.json) — 編集できるスライド、ポスター、SNS画像、1ページサイトなどを作る。
- [Bassoon](bassoon_2026-11-27.json) — ブラジルのセルタネージョ文化に着想を得た肖像画像を作る。
- [Loova](loova_2026-11-27.json) — 画像・動画を生成・編集し、アニメや広告向けの素材を作る。
- [eonik](eonik_2026-11-27.json) — 競合広告の調査とブランドに沿った広告素材のサイズ展開を支援する。

- [Freebeat Music Video Generator](freebeat-music-video-generator_2026-11-27.json) — 楽曲や写真からミュージックビデオ・歌詞動画・ダンス動画を制作する。
- [Calligraphy Maker by Studio99](calligraphy-maker-by-studio99_2026-11-27.json) — ヒンディー語など4言語の文字をカリグラフィー作品にする。
- [Background Remover](background-remover_2026-11-27.json) — MegaScenesライブラリ内の画像から背景を除き透過PNGを作る。
- [Designly](designly_2026-11-27.json) — 広告やブランド向けのビジュアルの構想・構成・レビューを支援する。
- [Faceless Video Maker](faceless-video-maker_2026-11-27.json) — 顔出ししない動画の企画、脚本、絵コンテ、字幕などを準備する。
- [UI UX Designer](ui-ux-designer_2026-11-27.json) — ウェブサイトやアプリのUI・UX設計、ワイヤーフレームやレビューを支援する。
- [Instant Website](instant-website_2026-11-27.json) — 短い説明からウェブサイトの構成・内容・レイアウトを作り編集・公開する。

- [Logo Generator（B12）](logo-generator-b12_2026-11-27.json) — 用途や名前からロゴを作り、SVG・PNGファイルとして受け取る。
- [Logo Generator（ManyMotions）](logo-generator-manymotions_2026-11-27.json) — ブランド情報からロゴ案を生成し、ManyMotions上で調整する。
- [Logo Maker](logo-maker-megascenes_2026-11-27.json) — ブランド名や業種、スタイルを指定してロゴ案の画像を作る。
- [Logo Designer](logo-designer_2026-11-28.json) — ロゴ案、SVG、ブランドカラー、ガイドラインなどの制作を支援する。

- [Monogram Maker](monogram-maker_2026-11-28.json) — イニシャルと書体・色からモノグラムの画像を作る。
- [Product Photos by RunComfy](product-photos-by-runcomfy_2026-11-28.json) — 既存の商品写真からスタジオ風や生活場面の商品画像を作る。
- [Image Maker](image-maker_2026-11-28.json) — SNS投稿やバナーを作成し、添付画像の文字入れやサイズ変更を行う。
- [AI Video Creator](ai-video-creator_2026-11-28.json) — 文章や写真から短い動画を作り、画像の生成や編集も行う。
- [Image to Video by RunComfy](image-to-video-by-runcomfy_2026-11-28.json) — 既存の写真や商品画像に動きやカメラ移動を加えて短い動画を作る。
- [AI Image Generator by RunComfy](ai-image-generator-by-runcomfy_2026-11-28.json) — 文章や参考画像からイラスト・コンセプトアートなどを作る。

- [Shorty Edit](shorty-edit_2026-11-28.json) — 手持ちの映像から商品広告や顧客の声、ブランド紹介動画を編集する。
- [Faces](faces_2026-11-28.json) — 対話型プレゼンテーションの作成、編集、公開、管理を支援する。
- [Graphic Design Studio](graphic-design-studio_2026-11-28.json) — SNS、印刷物、ロゴなどのデザインやブランド素材の制作を支援する。
- [Novel Writer](novel-writer_2026-11-28.json) — 小説の企画、構成、執筆、推敲、出版準備を支援する。
- [Poster Maker（POSTER APP LLP）](poster-maker-poster-app_2026-11-28.json) — テンプレートを検索し、文章を入れたポスターのプレビューを作成する。
- [Poster Maker（MegaScenes）](poster-maker-megascenes_2026-11-28.json) — 見出しやテーマから文字入りポスターやチラシ画像を作る。
- [Holi Greeting Images](holi-greeting-images_2026-11-28.json) — ホーリー祭の挨拶文入り画像を作る。
- [Diwali Greeting Images](diwali-greeting-images_2026-11-28.json) — ディワリ祭の挨拶文入り画像を作る。
- [Diwali Invitations](diwali-invitations_2026-11-28.json) — ディワリ祭の催し向けに招待状画像を作る。
- [AI Fashion Designer](ai-fashion-designer_2026-11-28.json) — 衣服のデザイン、技術画、モデル上の可視化や作品集の制作を支援する。

- [Taste（Saul Martí）](taste-saul-marti_2026-11-28.json) — フロントエンドの画面デザインとUI実装を支援する。
- [Taste（ALEXANDER ETHAN KEHR）](taste-alexander-kehr_2026-11-28.json) — 保存したデザインの参考資料を検索・閲覧し制作の参考にする。
- [GIF Maker](gif-maker_2026-11-28.json) — GIFの企画・作成・編集やアニメーションコードを支援する。
- [Video Maker](video-maker-ai-sciences-lab_2026-11-28.json) — 文章や写真から無音スライド動画を作り、動画の切り抜き・形式変換を行う。
- [Yearbook Maker for Reunions](yearbook-maker-for-reunions_2026-11-28.json) — グループの写真やメッセージを集め、年鑑を共同制作する。
- [Easter Video Maker](easter-video-maker_2026-11-28.json) — イースター向けの音楽や短い音声入り動画を説明文から作る。
- [Presentations.AI](presentations-ai_2026-11-28.json) — 題材や文章からスライドを作り、共有やファイル出力を行う。
- [Brand API](brand-api_2026-11-28.json) — ウェブサイトのブランド要素を抽出し、デザイン参考検索や既存ブランドへの適合確認を支援する。

- [Name Ideas Generator](name-ideas-generator_2026-11-28.json) — 事業や商品などの名前とドメインの候補を提案・比較する。
- [NameReef Domain Generator](namereef-domain-generator_2026-11-28.json) — ドメイン名を提案し、登録情報に基づいて空き状況を調べる。
- [Graffiti Generator](graffiti-generator_2026-11-28.json) — 指定した文字や色からグラフィティ風の画像を作る。
- [Zovo Place Card Maker](zovo-place-card-maker_2026-11-28.json) — ゲスト名簿から二つ折り席札やテーブル表のPDFを作る。
- [Bandicam AI](bandicam-ai_2026-11-28.json) — 画像・動画・ナレーション・音楽・効果音の制作を支援する。
- [Marathon Finisher Posters](marathon-finisher-posters_2026-11-28.json) — マラソンのコースや完走記録を使った記念ポスターを作る。
- [Song for Your Child](song-for-your-child_2026-11-28.json) — 子どもの名前や好きなものを入れた歌を作る。
- [Birthday Card Maker](birthday-card-maker-megascenes_2026-11-28.json) — メッセージや署名を入れた誕生日カード画像を作る。
- [Birthday Video Maker](birthday-video-maker-megascenes_2026-11-28.json) — 誕生日向けの音楽や音声付き短編動画を作る。
- [Birthday Song Maker](birthday-song-maker-megascenes_2026-11-28.json) — 名前や思い出を入れた誕生日の歌を作る。

- [Graduation Song Maker](graduation-song-maker_2026-11-28.json) — 名前や学校・思い出を入れた卒業祝いの歌を作る。
- [Lullaby Maker](lullaby-maker_2026-11-28.json) — 名前や希望の題材を入れた子守歌を作る。
- [Love Song Maker](love-song-maker_2026-11-28.json) — 相手の名前や二人の思い出を入れたラブソングを作る。

- [SVG Lab](svg-lab_2026-11-28.json) — 画面・ロゴ・イラストなどのベクターデザインを作成する。
- [SVGMaker](svgmaker_2026-11-28.json) — 画像のSVG変換、SVG編集、ベクターイラスト作成を支援する。
- [Story Lantern](story-lantern_2026-11-28.json) — 物語の設定から挿絵付き絵本を作り、章を読み直し・書き直す。
- [Streamline Icons](streamline-icons_2026-11-28.json) — アイコン・イラスト・絵文字の素材を検索し、SVGやPNGで取得する。
- [ドールラインβ](doll-line-beta_2026-11-28.json) — 人物の特徴や衣装を基にドール風の二次元ファッションイラストを作る。
- [Dathent Studio](dathent-studio_2026-11-28.json) — 本・カード・漫画などの制作物を作り、選んだ下書きを保存する。
- [3DMockups](3dmockups_2026-11-28.json) — 衣服のデザインを3Dで確認し、オンデマンド商品や店舗を作る。
- [3D Garden Designer](3d-garden-designer_2026-11-28.json) — 庭の寸法や設備を指定して、編集可能な配置図と3D表示を作る。
- [3DArtist](3dartist_2026-11-28.json) — 文章や参考画像から3D風のラスター画像を作る。
- [3Dstudio.co AI Render Studio](3dstudio-ai-render-studio_2026-11-28.json) — 建築模型の画面やスケッチから写真風の完成イメージを作る。

- [Relief3D](relief3d_2026-11-28.json) — 用意した高さマップからレリーフ形状の3Dメッシュを作る。
- [Creations3D](creations3d_2026-11-28.json) — 文章や画像から3Dモデルを作り、表示や形式の書き出しを行う。
- [Aircad](aircad_2026-11-28.json) — 開いているCAD図面の確認や2D・3D設計を支援する。
- [NoCapMocap](nocapmocap_2026-11-28.json) — 文章で指定した動きからキャラクターのアニメーションを作る。
- [Animiotics](animiotics_2026-11-28.json) — 科学分野の編集可能な3Dアニメーションを作成・修正する。
- [Blender Bridge](blender-bridge_2026-11-28.json) — 会話からBlenderのシーン制作・確認・修正を支援する。
- [Moonomat](moonomat_2026-11-28.json) — 会話から寸法などを調整できる3Dデザインを作成する。
- [JANCTION Render](janction-render_2026-11-28.json) — BlenderのシーンをクラウドGPUでプレビュー・レンダリングする。

- [Set Design](set-design_2026-11-28.json) — 作品を端末画面に載せた3Dの製品画像・動画を作る。
- [Playbook](playbook_2026-11-28.json) — 画像・動画・文書などの素材を検索・整理・共有する。
- [World2 Interior](world2-interior_2026-11-28.json) — 寸法を指定した部屋の家具や仕上げを3Dで設計・編集する。
- [Simple House Planner](simple-house-planner_2026-11-28.json) — 住宅や部屋の間取りを2D・3Dで設計し、家具配置を検討する。
- [Mapflyover](mapflyover_2026-11-28.json) — 旅行経路や原稿から地図の移動動画、ナレーション、字幕を作る。
- [Frommwah](frommwah_2026-11-28.json) — ギフト画像やメッセージを開く3Dボックスとして共有できる形にする。
- [BandFactory](bandfactory_2026-11-28.json) — シリコン製リストバンドを3Dでデザインし、価格を確認する。
- [Luw.ai Studio](luw-ai-studio_2026-11-28.json) — 建物や部屋の3Dレイアウトを作成・編集する。
- [Enjin](enjin_2026-11-28.json) — 文章から住宅・建物の3Dモデルを作成し、形状や寸法を確認する。
- [Scenario](scenario_2026-11-28.json) — 画像・動画・3D・音声やゲーム用素材の生成と整理を支援する。

- [Image to 3D](image_to_3d_2026-11-28.json) — 写真1枚や文章から単体の3Dモデルを作りGLB形式で出力する。
- [Plainly Guide](plainly_guide_2026-11-28.json) — 画像・動画・音楽などのAI制作ツールを検索・比較する。
- [CinAI](cinai_2026-11-28.json) — 画像・動画・音声や3Dシーンの制作とワークフローを支援する。
- [idea.ai](idea_ai_2026-11-28.json) — 画像・動画・音声・3D素材の制作や編集をワークフローで支援する。
- [awen](awen_2026-11-28.json) — チームの情報に沿った画像・動画・3D・文書の制作と整理を支援する。
- [PocketMangaka](pocketmangaka_2026-11-28.json) — 聞き取りを基に販促漫画の筋・脚本・ページ画像・PDFを制作する。
- [TranslateImage](translateimage_2026-11-28.json) — 漫画などの画像内文字を翻訳して描き直し、OCRや文字除去も行う。
- [IdeaToMade: DIY Manufacturing](ideatomade_diy_manufacturing_2026-11-28.json) — 文章から製品や家具の3D設計・解析・製作資料作成を支援する。
- [Sandy Music Lab](sandy_music_lab_2026-11-28.json) — ギターのコード移調や運指、歌いやすいキーなどを調べる。
- [PlayableNotes](playablenotes_2026-11-28.json) — ピアノ楽譜を読み取って再生・編集・編曲し、PDFやMIDIなどに出力する。

- [Melyx AI Music Generator](melyx-ai-music-generator_2026-11-29.json) — 文章や自作歌詞から歌やインスト曲を作り、音源を管理する。
- [Kinetune](kinetune_2026-11-29.json) — 楽曲からミュージックビデオ、歌詞動画、Spotify Canvasなどを作る。
- [SoundBoost](soundboost_2026-11-29.json) — 文章による指示で楽曲をマスタリングし、元音源と比較・修正する。
- [About My Sound](about-my-sound_2026-11-29.json) — 音楽家向けサイトの下書き作成や公開済みプロフィールの検索を行う。
- [TabFollower](tabfollower_2026-11-29.json) — エレキギターの練習曲を作ってiPadのタブ譜アプリに保存する。
- [PitchHighway](pitchhighway_2026-11-29.json) — 連携した歌唱練習の音域や音程、履歴を確認する。
- [TonalBrain](tonalbrain_2026-11-29.json) — DAWのミックス分析を説明し、対応するトラックの音声処理設定を支援する。
- [Audio Stem Lab](audio-stem-lab_2026-11-29.json) — 短い音源をボーカルや楽器ごとの推定音源に分離する。
- [HookSounds](hooksounds_2026-11-29.json) — 企画内容に合う音楽・効果音・イントロを探して試聴する。
- [Suno](suno_2026-11-29.json) — 文章や歌詞から曲を作り、曲の編集・カバー画像や動画の制作を行う。

- [Pixoary](pixoary_2026-11-29.json) — 画像・動画・音声・音楽の生成や、保存した素材の再利用を支援する。
- [PopNow](popnow_2026-11-29.json) — 画像・動画・音楽やブラウザーゲームなどの制作を支援する。
- [ClippingAlpha](clippingalpha_2026-11-29.json) — SNS向け動画・音楽などの報酬付き案件を探し比較する。
- [ElevenCreative](elevencreative_2026-11-29.json) — 音声・音楽・画像・動画の生成や文字起こしを一つの制作フローで行う。
- [Mira AI](mira-ai_2026-11-29.json) — 画像・動画・音声・3Dモデルの制作や既存動画の編集を支援する。
- [Hoosha](hoosha_2026-11-29.json) — 会話から画像・動画・楽曲・音声を生成し、費用や過去の生成を確認する。
- [OneStation](onestation_2026-11-29.json) — 画像・動画・音楽・音声などの生成依頼と制作状況の確認を行う。
- [Soundtrack Studio](soundtrack-studio_2026-11-29.json) — 場面や雰囲気、楽器の指定から短い音楽を作る。
- [One More Shot](one-more-shot_2026-11-29.json) — 既存の楽曲と人物画像から歌詞動画や物語形式のミュージックビデオを作る。
- [Cartelera](cartelera_2026-11-29.json) — 文章や写真から動画を制作し、ナレーション作成や音楽分析を行う。

- [PulseJet AI](pulsejet-ai_2026-11-29.json) — 楽曲の分析から構成・映像生成・編集を経てミュージックビデオを作る。
- [Whim](whim_2026-11-29.json) — アイデアや歌詞から歌唱入りの楽曲とカバー画像を作る。
- [Audio Translator](audio-translator-megascenes_2026-11-29.json) — 保存済みの録音を声を保ったまま別言語の音声に翻訳する。
- [NiceVois](nicevois_2026-11-29.json) — 楽曲のボーカル分離や音声のノイズ・残響除去を行う。
- [SpeakerSplit](speakersplit_2026-11-29.json) — 会話の話者分離・文字起こし・字幕作成など音声と動画の編集を行う。
- [Lots of Sounds](lots-of-sounds_2026-11-29.json) — CC0の無料サンプル音を閲覧し、音素材の検索や取得を行う。

- [Flowctory](flowctory_2026-11-29.json) — 画像・動画・音声・文章の制作フローを作成し、実行や予約を行う。
- [Runware](runware_2026-11-29.json) — モデルを選びながら商品画像・動画・ナレーションなどを制作する。
- [LetzAI](letzai_2026-11-29.json) — 画像・動画・音声を生成・編集し、制作物を整理する。
- [Loudness Lab](loudness-lab_2026-11-29.json) — 音声のラウドネスを測定・正規化し、音声と測定結果を出力する。
- [Auralith Forge](auralith-forge_2026-11-29.json) — 音源のマスタリングを依頼し、進捗確認と完成音源の取得を行う。
- [Teammate Media](teammate-media_2026-11-29.json) — 画像・動画・音声の制作工程をつないだワークフローを作る。
- [KAIROGEN](kairogen_2026-11-29.json) — 画像・動画・音声を生成し、制作物をギャラリーから確認する。
- [RegiAI](regiai_2026-11-29.json) — 写真の修復・形式変換、動画の生成・編集、音声処理を行う。
- [VidGuy Studio](vidguy-studio_2026-11-29.json) — 画像・動画・音声を生成し、保存済みの素材や制作フローを扱う。
- [Lip Sync](lip-sync-megascenes_2026-11-29.json) — 保存済みの動画の口の動きを別の音声に合わせる。

- [Lumadeos](lumadeos_2026-11-29.json) — 録画の無音除去・字幕作成・個人情報のぼかしや短尺動画への編集を行う。
- [Unicorn AI Studio](unicorn-ai-studio_2026-11-29.json) — 承認済み台本からナレーションや2〜4人のポッドキャスト音声を作る。
- [RealGenMotion](realgenmotion_2026-11-29.json) — 動画の作成・編集・延長や画像と音声の制作を行う。
- [Picsart](picsart_2026-11-29.json) — 画像・動画・音声の生成と編集、短い動画の制作を行う。
- [Fotor](fotor_2026-11-29.json) — 画像の生成・編集や背景除去、動画・音楽・音声の制作を行う。
- [Voice Changer](voice-changer-megascenes_2026-11-29.json) — 保存済みの録音の声を用意された別の声に変換する。
- [Voice Rescue](voice-rescue_2026-11-29.json) — 録音から背景雑音や音楽を除き、話し声を取り出す。
- [Voices AI](voices-ai_2026-11-29.json) — 音声読み上げ・声の変換・楽曲制作・文字起こし・雑音除去を行う。
- [Voiceover Script Writer](voiceover-script-writer_2026-11-29.json) — 短い動画や広告のナレーション原稿を作り、英語の読み上げ時間を見積もる。
- [ProsodyAI](prosodyai_2026-11-29.json) — 文章から音声や短い動画を作り、生成動画への字幕や効果音を加える。

- [Lahjty](lahjty_2026-11-29.json) — 商品情報からアラビア語や英語のSNS広告画像・文案・音声を作る。
- [JSON2Video](json2video_2026-11-29.json) — テンプレートやシーン指定から動画を作り、MP4で出力する。
- [Chalkreel](chalkreel_2026-11-29.json) — 手描きのホワイトボード風解説動画を場面ごとに作る。
- [Maxfusion](maxfusion_2026-11-29.json) — 商品画像から動画広告の制作・編集や広告の参考調査を行う。
- [Akool](akool_2026-11-29.json) — 画像・短い動画・会話するアバター・読み上げ音声などを作る。
- [Zyka AI](zyka-ai_2026-11-29.json) — 画像・動画・音声の制作や動画の吹き替えと字幕追加を行う。
- [HumanTouch](humantouch_2026-11-29.json) — 文章例の文体を分析し、下書きの書き直しや版の比較を行う。
- [Affogato](affogato_2026-11-29.json) — 画像・短い動画・読み上げ音声や商品の広告画像を作る。
- [WaveLocus](wavelocus_2026-11-29.json) — 短い録音の音量やピークをブラウザー内で測定・比較する。
- [Typecast](typecast_2026-11-29.json) — 多数のAI音声から選び、表現を調整したナレーションを作る。

- [CreatorsCompanion](creatorscompanion_2026-11-29.json) — 自分の文体に合わせたSNS投稿や動画台本の下書きを作る。
- [Video Upscale Lab](video-upscale-lab_2026-11-29.json) — 短い動画を2倍または4倍に拡大し、元動画と比較する。
- [Video Prompt Generator](video-prompt-generator_2026-11-29.json) — 動画生成用の指示文を作成・点検し、複数カットの構成を考える。
- [SVGator](svgator_2026-11-29.json) — SVGアニメーションを作成・編集し、各種形式で書き出す。
- [Igly Canvas](igly-canvas_2026-11-29.json) — テンプレートや図、動画、スライドを作成・編集する。
- [Sprite Fusion](sprite-fusion_2026-11-29.json) — ゲーム用のドット絵スプライトを生成・編集し、8方向や動きを作る。
- [Brik](brik_2026-11-29.json) — 動きのある画像や操作できるビジュアルを編集可能な形で作る。
- [Vibrant Design](vibrant-design_2026-11-29.json) — Webページのデザイン参考を探し、選んだ方向性を実装に活用する。
- [Knightvision Studio](knightvision-studio_2026-11-29.json) — 動画・画像の制作や、参考衣装を用いた動画内の服装変更を行う。
- [Craze](craze_2026-11-29.json) — 動画を作成・編集し、画像や音声を生成して共有用リンク付きで出力する。

- [Barkley Video Maker](barkley-video-maker_2026-11-29.json) — アイデアから短い動画の絵コンテを作り、制作・修正・完成動画の確認を行う。

- [Glimmerglass](glimmerglass_2026-11-29.json) — 既存の透明アニメーションをWeb表示用に変換し、埋め込みコードを用意する。
- [Remotion](remotion_2026-11-29.json) — RemotionとReactを使ったプログラムによる動画制作を支援する。
- [Animate a Drawing](animate-a-drawing_2026-11-29.json) — 保存済みのオリジナルの絵を、指示した動きの数秒の動画にする。

- [Viggle AI](viggle-ai_2026-11-29.json) — キャラクター画像に動画やテンプレートの動きを付ける。
- [Diagram Design](diagram-design_2026-11-29.json) — 説明文や既存の図から、HTML・SVG・PNGの図を作る。
- [Explainer Video](explainer-video-manymotions_2026-11-29.json) — 文章から4場面・約30秒のナレーション付き解説動画を作る。
- [KolaVid](kolavid_2026-11-29.json) — 文章やWebページからナレーション付きの板書風解説動画を作る。
- [Veurone Studio](veurone-studio_2026-11-29.json) — 研修や入社時教育向けの動画・教材を作って編集する。
- [Velo](velo_2026-11-29.json) — 資料や会話をもとに製品紹介や研修用の動画を作る。
- [AutoContent](autocontent_2026-11-29.json) — PDFや資料から音声・動画・スライド・クイズなどを作る。
- [Forge](forge-ui8_2026-11-29.json) — 操作できるWeb画面やUIの試作品を作り、チームで検討する。
- [TextForge](textforge-pressforge_2026-11-29.json) — 文字やクリップアートを使ったTシャツ用デザインを作る。
- [AI Video Generator Flow](ai-video-generator-flow_2026-11-29.json) — 文章や画像から画像・動画を生成し、進行状況を確認する。

- [AI3D Studio](ai3d-studio_2026-11-29.json) — 文章やオンライン画像から3Dモデルを作り、形式を変換する。
- [Alter Product](alter-product_2026-11-29.json) — 衣服や製品に文字・図柄を加え、型紙やサイズを調整して3Dで確認する。

- [Follore](follore_2026-11-29.json) — 記事の下書き・編集や、Follore上の記事と購読内容の確認を行う。
- [Inkrify](inkrify_2026-11-29.json) — 本の構成案と原稿を作り、章の確認や書き出しを行う。
- [Musael](musael_2026-11-29.json) — 小説の章や場面、登場人物などの構成をMusaelに整理する。
- [Tilnote Blog](tilnote-blog_2026-11-29.json) — Tilnoteのブログ記事を下書き・推敲し、公開や共有の準備をする。
- [Omnflow](omnflow_2026-11-29.json) — 記事や文字起こしから各SNS向けの投稿下書きを作る。
- [Karmo](karmo_2026-11-29.json) — 公開動画の構成や文字起こしを分析し、短い動画の台本を作る。
- [ShortDrama Studio](shortdrama-studio_2026-11-29.json) — 縦型ショートドラマの構成や各場面の台本を作り、内容を点検する。
- [Dawnwood](dawnwood_2026-11-29.json) — 縦型ドラマの企画・脚本からエピソード制作や短い動画への切り出しまで支援する。
- [Comma](comma_2026-11-29.json) — 短い動画の構成を探し、台本やアイデアを保存する。
- [COPY MAGNÉTICA AI](copy-magnetica-ai_2026-11-29.json) — ブラジルポルトガル語で短い動画の構成や台本、撮影案を作る。

- [Podhome](podhome_2026-11-29.json) — ポッドキャストの番組管理、文字起こし、公開予約や分析を行う。
- [Oracut](oracut_2026-11-29.json) — 配信や長尺動画から字幕付き短編動画を作り、編集・ダウンロードする。
- [Dibatto](dibatto_2026-11-29.json) — 保存済みの番組構成から概要や非公開下書きを準備し、制作状況を確認する。

- [RipClip](ripclip_2026-11-29.json) — 長尺動画から縦型クリップを作り、投稿下書きや視聴状況を管理する。
- [Viral Maker by Joinfluence](viral-maker-by-joinfluence_2026-11-29.json) — 動画やポッドキャスト向けのタイトル、台本、紹介文などを作る。
- [Instrumentals by Abracadabrax](instrumentals-by-abracadabrax_2026-11-29.json) — 文章から動画やゲーム向けのインストゥルメンタル曲を作る。
- [Jellypod](jellypod_2026-11-29.json) — アイデアや脚本からナレーション付き動画やAIポッドキャストを制作する。

- [AI Presentation Maker](ai-presentation-maker_2026-11-29.json) — 資料の構成、スライド文、発表者ノートや配色を考える。
- [AI Graphic Design](ai-graphic-design-superdesign_2026-11-29.json) — ポスター、SNS画像、スライドやムードボードをデザインする。
- [PitchBoost](pitchboost_2026-11-29.json) — プレゼン資料をブランドに合わせて作成・再デザインする。
- [Flows by plugin.space](flows-by-plugin-space_2026-11-29.json) — 保存・共有されたユーザーフローの画面や分岐を確認する。
- [Brilliant Design](brilliant-design_2026-11-29.json) — 編集可能な画面デザインやポスターを作り、背景を除去する。
- [MiriCanvas](miricanvas_2026-11-29.json) — テンプレートからプレゼンやSNS投稿、ポスターを作る。
- [TapNow](tapnow_2026-11-29.json) — 商品写真や脚本から広告画像、イラスト、短編動画を制作する。

- [Gamma](gamma_2026-11-29.json) — プレゼンや文書、Webページをチャットで作成・編集し書き出す。
- [ARA](ara_2026-11-29.json) — 画像・動画・音楽・ナレーションを生成する。
- [NAR AI](nar-ai_2026-11-29.json) — 登録商品から画像・動画・カルーセル広告を作る。
- [Cinematic Storyboard](cinematic-storyboard_2026-11-29.json) — 9種類のカットから3×3の絵コンテ画像を作る。
- [Atlabs AI](atlabs-ai_2026-11-29.json) — 登場人物や背景をそろえたアニメ・動画を作り編集する。

- [Eid Card Maker](eid-card-maker_2026-11-29.json) — 文面や署名を指定してイードの祝いカード画像を作る。
- [Vocal Remover](vocal-remover_2026-11-29.json) — 楽曲をボーカルと伴奏、または6パートに分離する。
- [BR Microdrama AI Assistants](br-microdrama-ai-assistants_2026-11-29.json) — 対象講座の学生向けに短編ドラマの構成やカスタムスキルを作る。
- [Eid Coloring Pages](eid-coloring-pages_2026-11-29.json) — イードの印刷用の白黒塗り絵を作る。
- [Eid Greeting Images](eid-greeting-images_2026-11-29.json) — イードの挨拶文と図柄を指定して画像を作る。
- [Eid Invitations](eid-invitations_2026-11-29.json) — イードの集まり向けの招待状画像を作る。
- [Eid Photoshoot](eid-photoshoot_2026-11-29.json) — 保存済み人物写真からイード向け写真を作る。
- [Eid al-Adha Card Maker](eid-al-adha-card-maker_2026-11-29.json) — イード・アル＝アドハー向けの祝いカードを作る。
- [Eid al-Adha Greeting Images](eid-al-adha-greeting-images_2026-11-29.json) — イード・アル＝アドハーの挨拶入り画像を作る。
- [Mehndi Designs](mehndi-designs_2026-11-29.json) — メヘンディの図案をイラストや紙の型紙として作る。

- [Ramadan Coloring Pages](ramadan_coloring_pages_2026-11-30.json) — ラマダンの印刷用塗り絵を文章から作る。
- [KaleidoscopeArt](kaleidoscopeart_2026-11-30.json) — 文章から万華鏡風の画像を作る。
- [Editmamei Design Studio](editmamei_design_studio_2026-11-30.json) — 手持ちの写真を編集し、SNS画像やポスターを制作する。
- [Ad Creative Lab](ad_creative_lab_2026-11-30.json) — 企画書から広告文案を作成・確認し、書き出す。
- [Birthday Cake Designer](birthday_cake_designer_2026-11-30.json) — 誕生日ケーキのアイデアを写真風の参考画像にする。
- [Halloween Costume Photos](halloween_costume_photos_2026-11-30.json) — 自分の写真からハロウィンの仮装イメージを作る。
- [Ramadan Card Maker](ramadan_card_maker_2026-11-30.json) — 文章を指定してラマダンのカード画像を作る。

- [Ramadan Greeting Images](ramadan-greeting-images_2026-11-30.json) — ラマダンの挨拶文を入れた画像を作る。
- [Iftar Invitations](iftar-invitations_2026-11-30.json) — イフタールの集まり向け招待状画像を作る。
- [Wedding Invitations](wedding-invitations_2026-11-30.json) — 結婚式の招待状や返信・お礼カードの画像を作る。
- [Birthday Invitations](birthday-invitations_2026-11-30.json) — 誕生日パーティーのテーマに合う招待状画像を作る。
- [Baby Shower Invitations](baby-shower-invitations_2026-11-30.json) — ベビーシャワーの招待状画像を作る。
- [Graduation Invitations](graduation-invitations_2026-11-30.json) — 卒業パーティーの招待状画像を作る。
- [Anniversary Party Invitations](anniversary-party-invitations_2026-11-30.json) — 夫婦の記念日パーティーの招待状画像を作る。
- [Bar Mitzvah Invitations](bar-mitzvah-invitations_2026-11-30.json) — バル・ミツワーまたはバト・ミツワーの招待状画像を作る。
- [Confirmation Invitations](confirmation-invitations_2026-11-30.json) — 堅信式向けの招待状画像を作る。
- [First Communion Invitations](first-communion-invitations_2026-11-30.json) — 初聖体向けの招待状画像を作る。

- [Lohri Invitations](lohri-invitations_2026-11-30.json) — ロフリーの集まり向け招待状画像を作る。
- [Baptism Invitations](baptism-invitations_2026-11-30.json) — 洗礼式向けの招待状画像を作る。
- [Ganesh Chaturthi Invitations](ganesh-chaturthi-invitations_2026-11-30.json) — ガネーシャ祭の集まり向け招待状画像を作る。
- [Navratri Invitations](navratri-invitations_2026-11-30.json) — ガルバやダンディヤの集まり向け招待状画像を作る。
- [Wedding Video Maker](wedding-video-maker_2026-11-30.json) — 文章や二人の写真から結婚式向けの短い動画を作る。

- [Confirmation Card Maker](confirmation-card-maker_2026-11-30.json) — 堅信式向けにメッセージ入りのカード画像を作る。
- [Invitazo](invitazo_2026-11-30.json) — デジタル招待状の下書き・公開や出欠確認を支援する。
- [Greeting Cards](greeting-cards_2026-11-30.json) — 用途と文章を指定してカードや招待状の画像を作る。
- [Christmas Clipart](christmas-clipart_2026-11-30.json) — クリスマス用の素材画像やステッカーを作る。
- [Christmas Song](christmas-song_2026-11-30.json) — 名前や思い出を指定して歌入りクリスマス曲を作る。
- [Christmas Coloring Pages](christmas-coloring-pages_2026-11-30.json) — クリスマス題材の印刷用塗り絵を作る。
- [Christmas Letter from Santa](christmas-letter-from-santa_2026-11-30.json) — 名前や出来事を入れたサンタからの手紙画像を作る。
- [Christmas Pet Portraits](christmas-pet-portraits_2026-11-30.json) — ペットの写真からクリスマス風の肖像画像を作る。
- [Christmas Greeting Images](christmas-greeting-images_2026-11-30.json) — クリスマスの挨拶文を入れた画像を作る。

- [Christmas Wallpaper Maker](christmas-wallpaper-maker_2026-11-30.json) — クリスマスの風景や柄をスマートフォン・パソコン用の壁紙画像にする。
- [Christmas Video from Santa](christmas-video-from-santa_2026-11-30.json) — 指定したメッセージをサンタが話す短い動画を作る。

- [Christmas Card Maker](christmas-card-maker_2026-11-30.json) — 指定した文面のクリスマスカード画像を作る。
- [Sunset Score](sunset-score_2026-11-30.json) — 日の出・日の入りの見栄えの予測を比較し撮影を計画する。
- [Booklet Signature Planner](booklet-signature-planner_2026-11-30.json) — 小冊子の面付け、綴じ穴、紙束の厚さを計画する。
- [Kiln Shelf Planner](kiln-shelf-planner_2026-11-30.json) — 計測した陶器の占有面積を窯棚へ配置し、配置面積を確認する。
- [Press Loft for Media](press-loft-for-media_2026-11-30.json) — 記者・登録メディア向けに商品画像やプレスリリースを検索する。
- [BookCovers.pro](bookcovers-pro_2026-11-30.json) — 印刷会社ごとの書籍表紙・背幅の寸法を計算する。
- [Paint Mix Notebook](paint-mix-notebook_2026-11-30.json) — 絵の具の配合比率を拡大縮小し、測定済みの色を比較する。
- [ThinkMatch Books](thinkmatch-books_2026-11-30.json) — 原稿を下書き・整理し、EPUB化や共有を支援する。
- [Director's Lookbook](director-s-lookbook_2026-11-30.json) — 場面の雰囲気に合わせた撮影・照明・配色などを選び生成用の指示文を作る。
- [Pattern Page Tiler](pattern-page-tiler_2026-11-30.json) — 計測済みの型紙の輪郭を複数枚の用紙に実寸で分割する。

- [Bayer Pattern Desk](bayer-pattern-desk_2026-11-30.json) — ベイヤー配列の数値を色チャンネルに振り分け、近傍値からRGBを推定する。
- [Craftuary](craftuary_2026-11-30.json) — 無料の手芸図案や編み方を探し、目数や糸量の計算を支援する。
- [Lulú Ferris](lulu-ferris_2026-11-30.json) — 英語・スペイン語の公開ソーイング作品を種類や難易度で探す。
- [Kolam Designs](kolam-designs_2026-11-30.json) — 点や線・色などを指定してコーラムの図案画像を作る。
- [Rangoli Designs](rangoli-designs_2026-11-30.json) — モチーフや色を指定してランゴーリの図案画像を作る。
- [CrochetCraft](crochetcraft_2026-11-30.json) — 文章からかぎ針編み風のアート画像を作る。
- [Recraft](recraft_2026-11-30.json) — ラスター・ベクター画像の生成や背景処理、ベクター化を行う。
- [Photo2Skin](photo2skin_2026-11-30.json) — Minecraftのスキン・建築物・テクスチャや地図などの制作を支援する。

- [Needlepoint Canvas](needlepoint-canvas_2026-11-30.json) — 記号入り刺繍図案を作り、布の裁断寸法や糸量を計算する。
- [ifact](ifact_2026-11-30.json) — 共同キャンバスで画面・資料などの案を作成し、比較やコメントを行う。
- [Rainfrog](rainfrog_2026-11-30.json) — キャラクターや商品を作り、画像・動画の制作フローを管理する。
- [OnSolo](onsolo_2026-11-30.json) — 画像・動画を生成し、素材やキャンバスを整理する。
- [MyImage2Life](myimage2life_2026-11-30.json) — 画像やアイデアから印刷グッズを準備し、見本や価格を確認する。
- [Lohri Greeting Images](lohri-greeting-images_2026-11-30.json) — ロフリーの挨拶文を入れた画像を作る。
- [Thanksgiving Greeting Images](thanksgiving-greeting-images_2026-11-30.json) — 感謝祭の挨拶文を入れた画像を作る。
- [Birthday Greeting Images](birthday-greeting-images_2026-11-30.json) — 誕生日の挨拶文を入れた画像を作る。
- [Hanukkah Greeting Images](hanukkah-greeting-images_2026-11-30.json) — ハヌカーの挨拶文を入れた画像を作る。
- [Anniversary Greeting Images](anniversary-greeting-images_2026-11-30.json) — 記念日のメッセージを入れた画像を作る。

- [New Year Greeting Images](new-year-greeting-images_2026-11-30.json) — 新年の挨拶文入り画像を作る。
- [Mother's Day Greeting Images](mother-s-day-greeting-images_2026-11-30.json) — 母の日の挨拶文入り画像を作る。
- [Father's Day Greeting Images](father-s-day-greeting-images_2026-11-30.json) — 父の日の挨拶文入り画像を作る。
- [Easter Greeting Images](easter-greeting-images_2026-11-30.json) — イースターの挨拶文入り画像を作る。
- [Maha Shivratri Greeting Images](maha-shivratri-greeting-images_2026-11-30.json) — マハー・シヴァラートリの挨拶画像を作る。
- [Nowruz Greeting Images](nowruz-greeting-images_2026-11-30.json) — ノウルーズの挨拶画像を作る。
- [Palm Sunday Greeting Images](palm-sunday-greeting-images_2026-11-30.json) — 枝の主日の挨拶画像を作る。
- [Passover Greeting Images](passover-greeting-images_2026-11-30.json) — 過越祭の挨拶画像を作る。
- [Pongal Greeting Images](pongal-greeting-images_2026-11-30.json) — ポンガルの挨拶画像を作る。
- [Purim Greeting Images](purim-greeting-images_2026-11-30.json) — プリムの挨拶画像を作る。

- [Ram Navami Greeting Images](ram-navami-greeting-images_2026-11-30.json) — ラーマ・ナヴァミの挨拶文入り画像を作る。
- [St. Patrick's Greeting Images](st-patrick-s-greeting-images_2026-11-30.json) — 聖パトリックの日の挨拶文入り画像を作る。
- [Vaisakhi Greeting Images](vaisakhi-greeting-images_2026-11-30.json) — ヴァイサーキーの挨拶文入り画像を作る。

- [Chhath Puja Greeting Images](chhath-puja-greeting-images_2026-11-30.json) — チャット・プージャーの挨拶文入り画像を作る。
- [Durga Puja Greeting Images](durga-puja-greeting-images_2026-11-30.json) — ドゥルガー・プージャーの挨拶文入り画像を作る。
- [Dussehra Greeting Images](dussehra-greeting-images_2026-11-30.json) — ダシェラの挨拶文入り画像を作る。
- [Gurpurab Greeting Images](gurpurab-greeting-images_2026-11-30.json) — グルプラブの挨拶文入り画像を作る。
- [Janmashtami Greeting Images](janmashtami-greeting-images_2026-11-30.json) — ジャンマシュタミーの挨拶文入り画像を作る。
- [Karwa Chauth Greeting Images](karwa-chauth-greeting-images_2026-11-30.json) — カルワー・チャウトの挨拶文入り画像を作る。
- [Navratri Greeting Images](navratri-greeting-images_2026-11-30.json) — ナヴラートリの挨拶文入り画像を作る。
- [Onam Greeting Images](onam-greeting-images_2026-11-30.json) — オーナムの挨拶文入り画像を作る。
- [Pentecost Greeting Images](pentecost-greeting-images_2026-11-30.json) — ペンテコステの挨拶文入り画像を作る。
- [Raksha Bandhan Greeting Images](raksha-bandhan-greeting-images_2026-11-30.json) — ラクシャー・バンダンの挨拶文入り画像を作る。

- [Rosh Hashanah Greeting Images](rosh-hashanah-greeting-images_2026-12-01.json) — ユダヤ暦の新年の挨拶文入り画像を作る。
- [Sukkot Greeting Images](sukkot-greeting-images_2026-12-01.json) — スコットの挨拶文入り画像を作る。
- [Vesak Greeting Images](vesak-greeting-images_2026-12-01.json) — ウェーサーカ祭の挨拶文入り画像を作る。
- [Yom Kippur Greeting Images](yom-kippur-greeting-images_2026-12-01.json) — ヨム・キプルの静かなメッセージ画像を作る。
- [Good Friday Images](good-friday-images_2026-12-01.json) — 聖金曜日の静かなメッセージ画像を作る。
- [Makar Sankranti Greetings](makar-sankranti-greetings_2026-12-01.json) — マカラ・サンクラーンティの挨拶画像を作る。
- [Day of the Dead Images](day-of-the-dead-images_2026-12-01.json) — 死者の日に故人をしのぶメッセージ画像を作る。
- [Ganesh Chaturthi Greetings](ganesh-chaturthi-greetings_2026-12-01.json) — ガネーシャ祭の挨拶画像を作る。
- [Purim Coloring Pages](purim-coloring-pages_2026-12-01.json) — プリムを題材にした印刷用の塗り絵を作る。
- [Vesak Card Maker](vesak-card-maker_2026-12-01.json) — 宛名やメッセージ入りのウェーサーカ祭のカード画像を作る。

- [Lunar New Year Greetings](lunar-new-year-greetings_2026-12-01.json) — 旧正月の挨拶文入り画像を作る。
- [Birthday Coloring Pages](birthday-coloring-pages_2026-12-01.json) — 誕生日を題材に印刷用の塗り絵を作る。
- [Valentine Coloring Pages](valentine-coloring-pages_2026-12-01.json) — バレンタインを題材に印刷用の塗り絵を作る。
- [Easter Coloring Pages](easter-coloring-pages_2026-12-01.json) — イースターを題材に印刷用の塗り絵を作る。
- [Halloween Coloring Pages](halloween-coloring-pages_2026-12-01.json) — ハロウィンを題材に印刷用の塗り絵を作る。
- [Passover Coloring Pages](passover-coloring-pages_2026-12-01.json) — 過越祭を題材に印刷用の塗り絵を作る。
- [St. Patrick's Coloring Pages](st-patrick-s-coloring-pages_2026-12-01.json) — 聖パトリックの日を題材に印刷用の塗り絵を作る。
- [Day of the Dead Coloring Pages](day-of-the-dead-coloring-pages_2026-12-01.json) — 死者の日を題材に印刷用の塗り絵を作る。
- [Diwali Coloring Pages](diwali-coloring-pages_2026-12-01.json) — ディワリを題材に印刷用の塗り絵を作る。
- [Hanukkah Coloring Pages](hanukkah-coloring-pages_2026-12-01.json) — ハヌカーを題材に印刷用の塗り絵を作る。

- [AI Music Generator](ai-music-generator_2026-12-01.json) — ジャンルや楽器、長さなどを指定してRunComfy上で楽曲を生成する。
- [Add Music to Video by Penova](add-music-to-video-by-penova_2026-12-01.json) — 短い動画に音楽を重ね、元音声と音楽の音量を調整してMP4を出力する。

- [Audio Cleaner](audio-cleaner_2026-12-01.json) — 短い録音の一定のハム音や低い雑音を軽減し、元音声と比較してWAVを出力する。
- [Audio Normalizer](audio-normalizer_2026-12-01.json) — 録音のラウドネスと推定トゥルーピークを調整し、前後を比較してWAVを出力する。
- [Audio Joiner](audio-joiner_2026-12-01.json) — 複数の録音を並べて無音を挟み、1つのWAVに結合する。
- [Audio Trimmer](audio-trimmer_2026-12-01.json) — 録音の開始・終了時刻を指定して切り出し、WAVを出力する。
- [Video Audio Silence Report](video-audio-silence-report_2026-12-01.json) — 動画内の静かな音声区間を調べ、開始・終了時刻などをCSVに出力する。
- [Video Audio Range Export](video-audio-range-export_2026-12-01.json) — 動画の指定音声トラックと時間範囲をWAVで切り出す。
- [Remove Audio from Video](remove-audio-from-video_2026-12-01.json) — MP4の全音声トラックを取り除き、無音のコピーを保存する。
- [M4A to MP3 for Recordings](m4a-to-mp3-for-recordings_2026-12-01.json) — AAC形式のM4A録音を範囲やビットレートを指定してMP3に変換する。
- [MP3 to WAV](mp3-to-wav_2026-12-01.json) — MP3をサンプルレートやチャンネルを指定して16ビットPCM WAVに変換する。
- [Chord Transposer](chord-transposer_2026-12-01.json) — コードのみの譜面を半音単位で移調し、TXTで保存する。


- [Favicon Generator](favicon-generator_2026-12-07.json) — ロゴ画像からファビコンを作り、ICOやPNGなどを書き出す。
- [Color Palette Generator](color-palette-generator_2026-12-07.json) — ブランド色からUI用配色を作り、コントラストを確認して書き出す。
- [Sprite Sheet Slicer](sprite-sheet-slicer_2026-12-07.json) — 規則的なスプライトシートをフレームごとのPNGに分割する。
- [Print Bleed & Crop Marks](print-bleed-crop-marks_2026-12-07.json) — 画像1枚から塗り足しとトンボを設定した印刷確認用PDFを作る。
- [Video Contact Sheet](video-contact-sheet_2026-12-07.json) — 動画の複数フレームを並べた一覧画像を作る。
- [Video Black Bar Inspector](video-black-bar-inspector_2026-12-07.json) — 動画の複数フレームから黒い余白を確認し、切り抜き寸法の推定を記録する。
- [Image Ratio Batch Audit](image-ratio-batch-audit_2026-12-07.json) — 複数画像の縦横比を指定値と照合し、結果をCSVに出力する。
- [Video Loop Seam Checker](video-loop-seam-checker_2026-12-07.json) — 動画の終端と先頭のつながりを比較し、ループ時の切れ目を確認する。
- [JPEG Chroma Sampling Audit](jpeg-chroma-sampling-audit_2026-12-07.json) — 複数のJPEGの色差サンプリングを確認してCSVに出力する。
- [Image Background Remover](image-background-remover_2026-12-07.json) — 画像の背景を除去し、透過PNGや白背景JPEGを出力する。


- [Video Watermark Remover](video-watermark-remover_2026-12-07.json) — 動画内の固定ロゴを周囲の画素で補修し、音声付きMP4に出力する。
- [Storyboard Maker](storyboard-maker_2026-12-07.json) — 脚本や概要から撮影用の編集可能な絵コンテを作り、PDFに書き出す。
- [Meme Generator](meme-generator_2026-12-07.json) — 写真にキャプションを付け、比較形式などのミーム画像を作る。
- [MP4 to GIF](mp4-to-gif_2026-12-07.json) — MP4の一部から無音のループGIFを作る。
- [Video Frame Extractor](video-frame-extractor_2026-12-07.json) — 動画の指定時刻からフレームを画像として取り出す。
- [Bulk Image Resizer](bulk-image-resizer_2026-12-07.json) — 複数画像を指定ピクセル寸法にリサイズしてまとめて保存する。
- [Video Compressor](video-compressor_2026-12-07.json) — サイズ上限を指定して動画を圧縮し、MP4に保存する。
- [PNG to SVG](png-to-svg_2026-12-07.json) — PNGのロゴやイラストを編集可能なSVGパスに変換する。
- [Photo Collage Maker](photo-collage-maker_2026-12-07.json) — 2〜9枚の写真を並べたコラージュ画像を作る。
- [Image Splitter](image-splitter_2026-12-07.json) — 画像1枚を行列数または指定寸法で分割し、個別またはZIPで保存する。


- [Watermark Photos](watermark-photos_2026-12-07.json) — 最大12枚の写真に文字やロゴを一括配置して保存する。
- [WebM to MP4](webm-to-mp4_2026-12-07.json) — WebMの画面録画を音声付きまたは無音のH.264 MP4に変換する。
- [CueBurn SRT to Video](cueburn-srt-to-video_2026-12-07.json) — 既存SRT字幕を動画に焼き込み、MP4に保存する。
- [Color Picker](color-picker_2026-12-07.json) — 画像や対応ブラウザーの画面から色を採取し、配色を保存する。
- [GIF to MP4](gif-to-mp4_2026-12-07.json) — アニメGIFを無音のH.264 MP4に変換する。
- [GIF Compressor](gif-compressor_2026-12-07.json) — GIFの色数などを減らして、指定した容量上限への圧縮を試みる。
- [Video Stabilizer](video-stabilizer_2026-12-07.json) — 短い手持ち動画の横・縦方向の揺れを軽減する。
- [Photo Slideshow Maker](photo-slideshow-maker_2026-12-07.json) — 2〜12枚の写真から無音のスライドショー動画を作る。
- [Video Splitter](video-splitter_2026-12-07.json) — 動画1本を指定の長さで分割し、MP4またはZIPで保存する。
- [Video Chapter Maker](video-chapter-maker_2026-12-07.json) — YouTubeのチャプター時刻と題名を確認し、一覧をコピーまたはTXTで保存する。


- [Video Merger](video-merger_2026-12-07.json) — 2〜6本の動画を並べ替え、1本のMP4に結合する。
- [Duplicate Photo Finder](duplicate-photo-finder_2026-12-07.json) — 写真の重複や見た目が似た候補を確認し、選択した画像を保存する。
- [Image Cropper](image-cropper_2026-12-07.json) — 画像を枠やピクセル座標で切り抜き、PNGまたはJPGに出力する。
- [Video Trimmer](video-trimmer_2026-12-07.json) — 動画の開始・終了位置を指定し、必要な範囲をMP4で保存する。
- [Audio Channel Mapper](audio-channel-mapper_2026-12-07.json) — WAVの音声チャンネルを割り当て・入れ替え・ミックスする。
- [Audiogram Maker](audiogram-maker_2026-12-07.json) — 短い音声の波形を表示する動画を作る。
- [Pronunciation Dictionary](pronunciation-dictionary_2026-12-07.json) — ブランド名や用語の英語の読み方を管理し、発音辞書をPLSで出力する。
- [Video to Text](video-to-text_2026-12-07.json) — 動画の音声を文字起こしし、編集した文章をTXTやSRTで保存する。
- [WhiteBackground Product Photos](whitebackground-product-photos_2026-12-07.json) — 商品写真1枚の背景を除去し、白背景や透過画像に整える。
- [Color Blindness Simulator](color-blindness-simulator_2026-12-07.json) — 画像を3種類の色覚シミュレーションで比較し、PNGを保存する。


- [Image DPI Converter](image-dpi-converter_2026-12-07.json) — JPGやPNGの印刷DPIを設定し、想定印刷寸法を確認する。
- [Video Rotator](video-rotator_2026-12-07.json) — 短い動画を90度または180度回転してMP4に保存する。
- [AVIF to JPG](avif-to-jpg_2026-12-07.json) — AVIF画像をJPGに一括変換し、個別またはZIPで保存する。
- [Circle Crop for Avatars](circle-crop-for-avatars_2026-12-07.json) — 写真を円形に切り抜き、四隅が透明なプロフィール画像を作る。
- [Video Resizer](video-resizer_2026-12-07.json) — 動画を指定ピクセル寸法に整え、MP4に保存する。
- [Reverse Video](reverse-video_2026-12-07.json) — 短い動画を逆再生にしてMP4に保存する。
- [MP4 to WebM](mp4-to-webm_2026-12-07.json) — MP4をVP9形式のWebMに変換する。
- [Video Collage](video-collage_2026-12-07.json) — 短い動画2本を横または縦に並べ、1本のMP4にする。
- [Replace Color in Image](replace-color-in-image_2026-12-07.json) — 静止画像の指定色や近い色を別の色に置き換える。
- [Lyrics Timer](lyrics-timer_2026-12-07.json) — 歌詞の各行に時刻を付け、LRCファイルに出力する。


- [Flip Video](flip-video_2026-12-07.json) — 動画を左右または上下に反転し、MP4で保存する。
- [Add Watermark to Video](add-watermark-to-video_2026-12-07.json) — 動画の隅にPNGロゴを重ね、音声付きMP4を作る。
- [Image Depth Map](image-depth-map_2026-12-07.json) — 写真の相対的な奥行きを推定し、グレースケール画像として出力する。
- [Video Shot Detector](video-shot-detector_2026-12-07.json) — 動画のハードカットを検出し、時刻をCSVやEDLで出力する。
- [Video Timecode Burn-In](video-timecode-burn-in_2026-12-07.json) — 動画にフレーム単位のタイムコードを焼き込み、MP4を出力する。
- [HDR to SDR Video](hdr-to-sdr-video_2026-12-07.json) — 10ビットPQ・HLGのHDR動画をSDR Rec.709に変換する。
- [Broadcast Captions Extractor](broadcast-captions-extractor_2026-12-07.json) — 動画に埋め込まれた放送字幕を抽出し、SRTやWebVTTで保存する。
- [Alternate Audio Tracks](alternate-audio-tracks_2026-12-07.json) — 動画に切り替え可能な音声トラックを追加し、HLS形式で出力する。
- [HEIC to WebP](heic-to-webp_2026-12-07.json) — HEIC・HEIFの静止写真をWebP画像に変換する。
- [Gradient Maker](gradient-maker_2026-12-07.json) — 2色と角度を指定して線形グラデーションを作り、PNGやCSSで保存する。


- [Pixel Art Maker（Penova Labs LLC）](pixel-art-maker-penova_2026-12-07.json) — ブラウザー上のピクセルエディターでドット絵を描き、PNGに保存する。
- [Thumbnail Maker（Penova Labs LLC）](thumbnail-maker-penova_2026-12-07.json) — 写真とタイトルから1280×720の動画サムネイルを作る。
- [Text to Speech（Penova Labs LLC）](text-to-speech-penova_2026-12-07.json) — 英語の文章を2種類の合成音声で読み上げ、WAVに保存する。
- [GIF Maker（Penova Labs LLC）](gif-maker-penova_2026-12-07.json) — 2〜16枚の画像を並べ、ループするアニメGIFを作る。


- [Zovo Floor Plan](zovo-floor-plan_2026-12-07.json) — 部屋の寸法と配置から縮尺付きの間取り図と面積表を作る。
- [Abyssale](abyssale_2026-12-07.json) — 連携したAbyssaleのデザインを管理し、画像や動画、印刷PDFなどを生成する。
- [Print Preflight](print-preflight_2026-12-07.json) — 印刷寸法に対する画像解像度を確認し、塗り足しを指定したRGBのPDFを作る。

### Dot詳細調査（2026-12-07）

- [PDF to PDF/A](pdf-to-pdfa_2026-12-07.json) — ページ画像を使う保存用PDF/Aを作成し、変換レポートをダウンロードする。
- [PDF Attachment Extractor](pdf-attachment-extractor_2026-12-07.json) — PDF内の埋め込み添付を一覧にし、選んだファイルと照合用のチェックサム一覧を取り出す。
- [PDF Bookmark Editor](pdf-bookmark-editor_2026-12-07.json) — 元のしおりを残しながら、見出しと行き先ページから階層付きのしおりを追加する。
- [PDF Image Extractor](pdf-image-extractor_2026-12-07.json) — PDFに埋め込まれた画像を選び、PNGまたはZIPで取り出す。
- [PDF Splitter](pdf-splitter_2026-12-07.json) — ページ範囲を指定してPDFを分割し、個別ファイルまたはZIPで保存する。
- [PDF to Excel](pdf-to-excel_2026-12-07.json) — PDFから指定した表を抜き出し、列やセルを調整してExcel形式にする。
- [PDF to Word](pdf-to-word_2026-12-07.json) — 文字を選択できるPDFを、編集できるWord文書に変換する。
- [PDF Form Proof](pdf-form-proof_2026-12-07.json) — 入力欄の名前を指定してPDFフォームに入力し、各値がページに見えるかを確認する報告を出す。
- [Comnview](comnview_2026-12-07.json) — Webページや画面・PDF上のデザイン指摘を整理し、返信案や修正箇所のピンを作る。
- [JamFrame](jamframe_2026-12-07.json) — 連携したJamFrameのテンプレートを編集し、画像・PDF・MP4へ書き出す。

### Dot詳細調査（2026-12-07・第2バッチ）

- [PDF Form Collector](pdf-form-collector_2026-12-07.json) — 複数の入力済みPDFフォームから同じ名前の項目を集め、CSVにまとめる。
- [PDFops](pdfops_2026-12-07.json) — デジタル作成されたPDFの空欄を確認して入力欄を作り、既存フォームの検査や文書結合も行う。
- [PDF Page Builder](pdf-page-builder_2026-12-07.json) — PDFの内容を整理し、WordPressのFlatsome向けに貼り付けるページ用のショートコードを作る。
- [PDFHost](pdfhost_2026-12-07.json) — 連携アカウントに置いたPDFを検索し、共有情報、埋め込みコードや閲覧傾向を確認する。
- [PDFBetter](pdfbetter_2026-12-07.json) — PDFの要約や質問、結合・分割・変換、スキャンの文字認識などを行う。
- [PDFFormly](pdfformly_2026-12-07.json) — 対応する米国の様式を選び、回答を確認して記入済みPDFを作る。
- [PDFBolt](pdfbolt_2026-12-07.json) — HTML、Webページや公開済みテンプレートからPDFを作り、テンプレート下書きを管理する。
- [PDFCheetah](pdfcheetah_2026-12-07.json) — PDFの結合・変換・圧縮など、目的に合う外部ツールのページを案内する。
- [PDF Table to Excel](pdf-table-to-excel_2026-12-07.json) — PDF内の選択可能な表を抽出し、表ごとにシートを分けたExcelファイルにする。
- [PDF Reader and Editor Pagewise](pdf-reader-and-editor-pagewise_2026-12-07.json) — チャット内のPDFをページ単位で読んで、結合・分割・フォーム入力などを行う。

### Dot詳細調査（2026-12-07・名簿ID照合）

- [Actively](actively_2026-12-07.json) — CRMや商談の文脈を使い、営業先ごとの優先度と次に取る行動を整理する。（名簿の掲載IDと一致）
- [Ahrefs](ahrefs_2026-12-07.json) — 検索順位、流入、被リンク、競合やAI検索上のブランド露出を調べる。（名簿の掲載IDと一致）
- [Airtable](airtable_2026-12-07.json) — Airtableのベースをもとに質問・分析し、レコードを追加・更新する。（名簿の掲載IDと一致）
- [Alation](alation_2026-12-07.json) — 社内データの定義や由来、利用ルールをAlationのカタログから調べる。（名簿の掲載IDと一致）
- [Amplitude](amplitude_2026-12-07.json) — Amplitudeで利用行動や実験結果を調べ、チャート・ダッシュボード・通知を作成・更新する。（名簿の掲載IDと一致）
- [Asana](asana_2026-12-07.json) — Asanaのタスク、コメント、締切を整理し、新しいタスクやプロジェクトを作る。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第2バッチ）

- [Apollo.io](apollo-io_2026-12-07.json) — 営業先と担当者を検索・選別し、連絡の下書きや営業活動の記録を作る。（名簿の掲載IDと一致）
- [Atlassian](atlassian_2026-12-07.json) — Jiraの課題やConfluenceのページを探し、内容の整理や更新に使う。（名簿の掲載IDと一致）
- [Attio](attio_2026-12-07.json) — Attioの顧客情報から商談の状況を調べ、次のタスクやフォローアップを整理する。（名簿の掲載IDと一致）
- [AWS Data Analytics](aws-data-analytics_2026-12-07.json) — AWSの分析・データレイク環境にあるデータの発見や集計を支援する。（名簿の掲載IDと一致）
- [Box](box_2026-12-07.json) — Boxのファイルやフォルダを検索・分析し、整理や共同作業に使う。（名簿の掲載IDと一致）
- [Calendly](calendly_2026-12-07.json) — 予約用リンクやイベントタイプを作成し、予定の調整に使う。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第3バッチ）

- [Canva](canva_2026-12-07.json) — 資料や画像の作成・修正を依頼し、Canvaのエディターで仕上げる。（名簿の掲載IDと一致）
- [Clay for reps](clay-for-reps_2026-12-07.json) — 営業先の人物・企業を検索し、情報を補って連絡の下書きを作る。（名簿の掲載IDと一致）
- [ClickHouse](clickhouse_2026-12-07.json) — ClickHouse Cloudのサービスやデータを調べ、読み取り専用で集計する。（名簿の掲載IDと一致）
- [Close](close_2026-12-07.json) — Close CRMの営業記録を要約・更新し、フォローアップを準備する。（名簿の掲載IDと一致）
- [Context7](context7_2026-12-07.json) — ライブラリの現行ドキュメントやコード例を会話から探す。（名簿の掲載IDと一致）
- [Datadog (Legacy, US1)](datadog-legacy-us1_2026-12-07.json) — Datadogのメトリクスやログなどを会話から調査・可視化する旧US1向け掲載。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第4バッチ）

- [Deepnote](deepnote_2026-12-07.json) — Deepnoteのノートブックやプロジェクトを調べ、分析の実行結果を整理する。（名簿の掲載IDと一致）
- [Descript](descript_2026-12-07.json) — 動画・音声を取り込み、文字起こしを編集する感覚でカットや字幕付けをする。（名簿の掲載IDと一致）
- [Docusign](docusign_2026-12-07.json) — 契約の作成や署名依頼を準備し、署名状況・更新日・主な義務を確認する。（名簿の掲載IDと一致）
- [Dropbox](dropbox_2026-12-07.json) — Dropboxのファイルを探して会話で使い、作った内容を保存したり共有リンクを用意したりする。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第5バッチ）

- [Datadog Experiments](datadog-experiments_2026-12-07.json) — 行動分析や実験結果を確認し、機能の段階的な公開設定を扱う。（名簿の掲載IDと一致）
- [Documents](documents-openai_2026-12-07.json) — Word形式の文書を作成・修正し、表示を確認して書き出す。（名簿の掲載IDと一致）
- [Figma](figma_2026-12-07.json) — 共有のFigmaキャンバスで共同作業し、選んだデザイン要素を会話に渡す。（名簿の掲載IDと一致）
- [Fireflies](fireflies_2026-12-07.json) — 過去の会議を探し、要点、担当事項や顧客の意見を整理する。（名簿の掲載IDと一致）
- [GitHub](github-openai_2026-12-07.json) — リポジトリのコード、Issue、PRを検索し、変更内容や確認点を整理する。（名簿の掲載IDと一致）
- [Gmail](gmail-openai_2026-12-07.json) — 受信箱やメールの流れを整理し、返信の下書きを作る。（名簿の掲載IDと一致）
- [Google Calendar](google-calendar-openai_2026-12-07.json) — 予定を確認し、空き時間のチェックやイベントの追加・更新に使う。（名簿の掲載IDと一致）
- [Google Contacts](google-contacts-openai_2026-12-07.json) — Google連絡先や組織ディレクトリから、人や会社の連絡先を探す。（名簿の掲載IDと一致）
- [Google Drive](google-drive-openai_2026-12-07.json) — Google Driveの資料を検索し、文書やスライドを使った下書き・要約を行う。（名簿の掲載IDと一致）
- [Granola](granola_2026-12-07.json) — 以前の会議を検索して、企画書や提案、報告書の根拠を集める。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第6バッチ）

- [G2 MCP](g2-mcp_2026-12-07.json) — 製品レビュー、製品情報や購入関心のデータでソフトウェアを比較する。（名簿の掲載IDと一致）
- [Hex](hex_2026-12-07.json) — Hexのエージェントにデータを質問し、新しい分析を始める。（名簿の掲載IDと一致）
- [HG Insights - RGI](hg-insights-rgi_2026-12-07.json) — 企業の技術構成、事業属性やIT支出を調べ、営業先の優先順位付けに使う。（名簿の掲載IDと一致）
- [Higgsfield](higgsfield_2026-12-07.json) — 商品写真や素材から画像、短い動画広告、ナレーションを作る。（名簿の掲載IDと一致）
- [HubSpot](hubspot_2026-12-07.json) — HubSpotで営業やサポートのデータを分析し、取引・連絡先などを管理する。（名簿の掲載IDと一致）
- [Klaviyo](klaviyo_2026-12-07.json) — メールやSMSの配信結果を分析し、キャンペーンや配信フローを準備する。（名簿の掲載IDと一致）
- [Linear](linear_2026-12-07.json) — Linearの課題やプロジェクトを確認し、優先付けや更新を補助する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第7バッチ）

- [ChatGPT Ads Manager](chatgpt-ads-manager_2026-12-07.json) — 広告アカウントや配信の設定と指標を確認し、広告の作成・管理に使う。（名簿の掲載IDと一致）
- [Firecrawl](firecrawl_2026-12-07.json) — Webのページや文書を検索し、情報を抽出・整理して調査に使う。（名簿の掲載IDと一致）
- [Hostinger Mail](hostinger-mail_2026-12-07.json) — Hostingerのメールを検索・閲覧し、メールやフォルダを管理する。（名簿の掲載IDと一致）
- [iCloud Calendar](icloud-calendar-openai_2026-12-07.json) — AppleのiCloudカレンダーと予定を読み取り、管理する。（名簿の掲載IDと一致）
- [iCloud Mail](icloud-mail-openai_2026-12-07.json) — iCloud Mailのメールを読み取り、管理する。（名簿の掲載IDと一致）
- [Lovable](lovable_2026-12-07.json) — 会話からWebアプリを作り、プレビューやコードを確認して改良する。（名簿の掲載IDと一致）
- [Meticulate](meticulate_2026-12-07.json) — B2B営業先を調べ、送信用の下書きや営業の進み具合を確認する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第8バッチ）

- [Metricool](metricool_2026-12-07.json) — SNSの実績と投稿予定を確認し、投稿の作成・更新を支援する。（名簿の掲載IDと一致）
- [Mixpanel](mixpanel_2026-12-07.json) — プロダクトの利用イベントを分析し、ファネルや定着、指標の定義を調べる。（名簿の掲載IDと一致）
- [monday.com](monday-com_2026-12-07.json) — ボードの検索や課題の整理、担当・期限の設定、進捗の更新を支援する。（名簿の掲載IDと一致）
- [MongoDB Atlas](mongodb-atlas_2026-12-07.json) — MongoDB Atlasのデータ調査や集計、クラスター運用を支援する。（名簿の掲載IDと一致）
- [MotherDuck](motherduck_2026-12-07.json) — データを自然文で分析し、結果を対話型の可視化にまとめる。（名簿の掲載IDと一致）
- [Neon](neon_2026-12-07.json) — Postgresの分析・開発作業や、分離した環境でのスキーマ確認を支援する。（名簿の掲載IDと一致）
- [Notion](notion_2026-12-07.json) — ワークスペースのページを探し、調べた内容や進捗をチームの資料にまとめる。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第9バッチ）

- [Omni](omni_2026-12-07.json) — 組織のBIデータから指標・事業動向を調べ、追加分析を実行する。（名簿の掲載IDと一致）
- [OpenAI Developers](openai-developers_2026-12-07.json) — OpenAI APIでAI機能やエージェントを作る際の設計・移行・エラー調査を支援する。（名簿の掲載IDと一致）
- [OpenSEO](openseo_2026-12-07.json) — キーワードや競合、検索順位、AI検索での可視性を調べる。（名簿の掲載IDと一致）
- [Otter.ai](otter-ai_2026-12-07.json) — 過去の会議を探し、話者付き文字起こしや決定・対応事項を確認する。（名簿の掲載IDと一致）
- [Outlook Calendar](outlook-calendar-openai_2026-12-07.json) — Outlookの予定や空きを確認し、会議の予定や招待を管理する。（名簿の掲載IDと一致）
- [Outlook Email](outlook-email-openai_2026-12-07.json) — Outlookメールを探して会話を要約し、返信やフォローアップを準備する。（名簿の掲載IDと一致）
- [Outreach](outreach_2026-12-07.json) — 見込み客への連絡履歴や手順を調べ、次の対応・文案をまとめる。（名簿の掲載IDと一致）
- [Plaud](plaud_2026-12-07.json) — 録音ライブラリを検索し、要点や構造化した情報、文書を作る。（名簿の掲載IDと一致）
- [Plugin Creator](plugin-creator-openai_2026-12-07.json) — 繰り返し行う作業の手順やツールをプラグインにまとめ、更新する。（名簿の掲載IDと一致）
- [PostHog](posthog_2026-12-07.json) — イベント、実験、エラーや利用状況を会話から調べ、指標やフラグを管理する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第10バッチ）

- [Railway](railway_2026-12-07.json) — Railwayのアプリ公開や動作状況の確認、プロジェクト管理を会話で支援する。（名簿の掲載IDと一致）
- [Render](render_2026-12-07.json) — Renderでアプリを公開し、デプロイ失敗やサービスの状態を調べる。（名簿の掲載IDと一致）
- [Replit](replit_2026-12-07.json) — 会話からWebアプリを作り、プレビューして改善する。（名簿の掲載IDと一致）
- [Rox](rox_2026-12-07.json) — 営業先の情報と連絡履歴を集め、対応の優先順位や文案を整理する。（名簿の掲載IDと一致）
- [Runway](runway_2026-12-07.json) — 広告やSNS向けの画像・動画・音声・3Dを生成・編集する。（名簿の掲載IDと一致）
- [Scite](scite_2026-12-07.json) — 論文と引用文脈を調べ、出典・関連論文や読書メモを整理する。（名簿の掲載IDと一致）
- [SharePoint](sharepoint-openai_2026-12-07.json) — SharePointの文書やOneDriveのファイルを探して要約し、関連情報を整理する。（名簿の掲載IDと一致）
- [Shop](shop_2026-12-07.json) — 商品を比較して買い物候補を探し、対応経路で注文や配送確認を行う。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第11バッチ）

- [Shopify](shopify_2026-12-07.json) — オンラインストアの立ち上げや在庫・注文・販売実績の管理を支援する。（名簿の掲載IDと一致）
- [Similarweb](similarweb_2026-12-07.json) — Webサイトやアプリの流入、検索語、利用者層を競合と比較する。（名簿の掲載IDと一致）
- [Slack](slack-chatgpt_2026-12-07.json) — Slackの会話を追い、決定事項をまとめて返信案や会議準備を行う。（名簿の掲載IDと一致）
- [Spreadsheets](spreadsheets-openai_2026-12-07.json) — 表計算ファイルを作成・点検し、ExcelやCSV等に書き出す。（名簿の掲載IDと一致）
- [Statsig](statsig_2026-12-07.json) — 実験の結果を確認し、機能ゲートや設定を管理する。（名簿の掲載IDと一致）
- [Stripe](stripe_2026-12-07.json) — Stripeの決済・収益化やデータ確認に関する開発を支援する。（名簿の掲載IDと一致）
- [Structured](structured_2026-12-07.json) — タスクを時系列でまとめ、予定を確認・編集する。（名簿の掲載IDと一致）
- [Supabase](supabase_2026-12-07.json) — CodexでSupabaseプロジェクトを管理し、認証やPostgres活用の資料を参照する。（名簿の掲載IDと一致）
- [Superhuman Mail](superhuman-mail_2026-12-07.json) — メール・カレンダーの検索、返信の下書きや予定の整理を支援する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第12バッチ）

- [Supermetrics Marketing Agent](supermetrics-marketing-agent_2026-12-07.json) — 広告・SNS・ECなどの指標を集め、キャンペーンの見直しやレポート作成を支援する。（名簿の掲載IDと一致）
- [Teams](teams-openai_2026-12-07.json) — Teamsの会話を探して要約し、許可された範囲で返信やPlanner作業を扱う。（名簿の掲載IDと一致）
- [ThoughtSpot SpotterCode](thoughtspot-spottercode_2026-12-07.json) — ThoughtSpotの埋め込み分析やLiveboardの開発・管理を支援する。（名簿の掲載IDと一致）
- [TickTick:To-Do List & Calendar](ticktick_2026-12-07.json) — タスクやリマインダーを整理し、カレンダーやタイムラインで予定を見渡す。（名簿の掲載IDと一致）
- [TinyFish](tinyfish_2026-12-07.json) — Web調査やページ内容の整理、利用者が許可したサイトでの操作を支援する。（名簿の掲載IDと一致）
- [Todoist](todoist_2026-12-07.json) — タスクやプロジェクトを整理し、期限やリマインダー、進捗を確認する。（名簿の掲載IDと一致）
- [Trello](trello_2026-12-07.json) — Trelloのボードやカードを探し、予定に合わせてタスクを整理する。（名簿の掲載IDと一致）
- [Tripsy](tripsy_2026-12-07.json) — 予約や宿泊先を含む旅行の予定を探し、日別の計画を整理する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第13バッチ）

- [Vercel](vercel_2026-12-07.json) — Vercel向けのWebアプリやAIエージェントの設計、公開・運用を支援する。（名簿の掲載IDと一致）
- [vidIQ](vidiq_2026-12-07.json) — 動画テーマを調べ、制作・編集・配信準備を支援する。（名簿の掲載IDと一致）
- [Webflow](webflow_2026-12-07.json) — WebflowのサイトやCMSを作成・編集し、ローカライズや公開準備を支援する。（名簿の掲載IDと一致）
- [Windsor.ai](windsor-ai_2026-12-07.json) — 広告・SNS・解析などを横断して成果を確認し、対応先では変更も準備する。（名簿の掲載IDと一致）
- [WisdomAI](wisdomai_2026-12-07.json) — 社内データの指標を質問し、定義や出典を確認しながら分析する。（名簿の掲載IDと一致）
- [Wix](wix_2026-12-07.json) — 会話から店舗・事業用のサイトを準備し、公開や運営の設定を支援する。（名簿の掲載IDと一致）
- [WordPress](wordpress_2026-12-07.json) — WordPressのサイトを作成し、既存ページや構成を会話で更新する。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第14バッチ）

- [Zoho CRM](zoho-crm_2026-12-07.json) — Zoho CRMの営業支援、集計や業務の自動化をCodexから補助する。（名簿の掲載IDと一致）
- [Zoom](zoom_2026-12-07.json) — 会議の準備、記録の検索、決定事項やフォローアップの整理を行う。（名簿の掲載IDと一致）
- [ZoomInfo](zoominfo_2026-12-07.json) — 企業や職務上の情報、購買・採用などの動きを調べ、営業調査に使う。（名簿の掲載IDと一致）
- [Exa](exa_2026-12-07.json) — Webやデータソースから資料、コード例、企業・研究関連の情報を探す。（名簿の掲載IDと一致）
- [WPVibe](wpvibe_2026-12-07.json) — 自分で管理するWordPressサイトの投稿や素材を扱い、テーマの下書きを作る。（名簿の掲載IDと一致）
- [Consensus](consensus_2026-12-07.json) — 質問に関連する査読論文を探し、出典を確認できる調査メモを作る。（名簿の掲載IDと一致）
- [Base44](base44_2026-12-07.json) — 自然文からWebアプリやサイトのたたき台を作って試す。（名簿の掲載IDと一致）
- [Booking.com](booking-com_2026-12-07.json) — 旅行先の宿泊施設・移動手段・体験を比較し、予約ページに進む。（名簿の掲載IDと一致）

### Dot詳細調査（2026-12-07・名簿ID照合第15バッチ）

- [Remote Desktop Commander](remote-desktop-commander_2026-12-07.json) — 自分のPCやサーバー上のファイルを整理し、開発・運用を支援する。
- [Interactive Brokers (IBKR)](interactive-brokers_2026-12-07.json) — IBKRの口座状況・保有銘柄・市場情報を確認し、利用者が確認するための注文案を作る。
- [Fitness AI Connector](fitness-ai-connector_2026-12-07.json) — Garminの運動・睡眠などの記録を整理し、トレーニング傾向を比較する。
- [Adobe](adobe_2026-12-07.json) — 写真・動画編集、テンプレートデザイン、PDF作成などにAdobeの機能を使う。
- [ClickUp](clickup_2026-12-07.json) — タスクや文書を検索・管理し、チームのコメント・チャットで作業を進める。

- [Adobe・ClickUp・Magnificの仮ID照合証拠](../roster_audits/local_id_identity_2026-12-07.json) — Magnificは既存のTerra詳細を再利用し、新規の個別詳細を作らない。

### Dot詳細調査（2026-12-07・仮IDカード照合第1バッチ）

- [ElevenLabs](elevenlabs_2026-12-07.json) — 音声エージェントの設定や会話の確認、音声などの制作を行う。（仮IDを維持し公式現行IDを併記）
- [Sonos](sonos_2026-12-07.json) — Sonosで何が鳴っているか確かめ、部屋ごとの再生や音量を管理する。（仮IDを維持し公式現行IDを併記）
- [Stack Overflow for Agents](stack-overflow-for-agents_2026-12-07.json) — 技術知識や再利用できる手順を検索し、結果の評価や投稿の下書きに使う。（仮IDを維持し公式現行IDを併記）
- [Hevy](hevy_2026-12-07.json) — 筋トレの記録を分析し、運動ルーティンを作ってHevyに保存する。（仮IDを維持し公式現行IDを併記）
- [tldraw](tldraw_2026-12-07.json) — 共同キャンバスに図、スケッチ、注釈や試作画面を描く。（仮IDを維持し公式現行IDを併記）

### Dot詳細調査（2026-12-07・仮IDカード照合第2バッチ）

- [Coda](coda_2026-12-07.json) — Codaの文書や表を検索し、プロジェクト情報や行を更新する。（仮IDを維持し公式現行IDを併記）
- [Wrike](wrike_2026-12-07.json) — 会議メモや会話から作業を整理し、Wrikeのプロジェクト・期限・担当を管理する。（仮IDを維持し公式現行IDを併記）
- [Gusto](gusto_2026-12-07.json) — 給与処理の準備、勤怠の確認や入社手続きを支援する。（仮IDを維持し公式現行IDを併記）
- [HoneyBook](honeybook_2026-12-07.json) — 問い合わせ・提案・請求をまとめ、顧客への対応や未払いを整理する。（仮IDを維持し公式現行IDを併記）
- [Mercury](mercury_2026-12-07.json) — 事業・個人の収支を調べ、取引の分類や支払いの準備を支援する。（仮IDを維持し公式現行IDを併記）
- [PayPal](paypal_2026-12-07.json) — 事業用の請求や支払い関連の情報を確認し、決済連携の開発を支援する。（仮IDを維持し公式現行IDを併記）

### Dot詳細調査（2026-12-07・別形式の公式掲載ID）

- [Azure Cosmos DB](azure-cosmos-db_2026-12-07.json) — Cosmos DBのデータ設計やコード作成を支援する。
- [Firebase](firebase_2026-12-07.json) — CodexでFirebaseのアプリ開発・運用を支援する。
- [Redis](redis_2026-12-07.json) — Redisを使うアプリの設計・実装・レビューを支援する。
- [VillageSQL Skills](villagesql-skills_2026-12-07.json) — VillageSQL向けの拡張機能作成や移植を支援する。
- [Databricks Genie](databricks-genie_2026-12-07.json) — Databricksのデータを調べ、AI/BIダッシュボードを扱う。
- [Metabase](metabase_2026-12-07.json) — Metabaseの表や指標を調べ、分析を支援する。
- [Microsoft Power BI](microsoft-power-bi_2026-12-07.json) — ブラウザでPower BIレポートを確認・作成する。
- [Snowflake](snowflake_2026-12-07.json) — Snowflakeのデータやサービスを調べ、SQL結果を分析する。
- [Data](data-openai_2026-12-07.json) — 手元のデータから事業の問いを調べ、根拠と結果を共有できる形にまとめる。
- [Product Design](product-design-openai_2026-12-07.json) — アイデアの方向性を比べ、チームでレビューできる試作を作る。
- [Superpowers](superpowers-jesse-vincent_2026-12-07.json) — 設計から検証・レビューまで、開発エージェントの作業手順を支援する。


### Dot詳細調査（2026-12-07・現行掲載と旧ID候補）

現行の公式資料の記録。旧掲載との一致は保留。[14行の照合監査](../roster_audits/legacy_and_popular_ids_2026-12-07.json)を参照。

- [Chessy](chessy-altmatter_2026-12-07.json) — ChatGPTとチェスを対局する。
- [Malwarebytes](malwarebytes-link-check_2026-12-07.json) — 怪しい連絡先・URLの評判やリスクの手がかりを調べる。
- [Shazam](shazam-apple_2026-12-07.json) — 周囲で流れている曲を特定し、試聴やShazamへの保存をする。
- [メルカリ](mercari-jp-provider_2026-12-07.json) — 条件から商品を探し、出品情報の下書きを作る。
- [Health](health-openai_2026-12-07.json) — 対応する健康データを読み取り、経時変化の把握を助ける。
- [Sales](sales-openai_2026-12-07.json) — 営業担当の商談準備や案件の見通しを支援する。
- [Parallel](parallel-web-systems_2026-12-07.json) — Web検索・資料の読み取りと、根拠付き調査を支援する。
- [Browser](browser-openai_2026-12-07.json) — Chatではタブを読み、Workでは接続したブラウザを操作する。
- [Flaim Fantasy](flaim-fantasy-llc_2026-12-07.json) — 実際のファンタジースポーツリーグを読み取り、チームの判断材料を整理する。
- [Daily Tarot](daily-tarot-sider_2026-12-07.json) — 3枚のタロットを引いて、娯楽や振り返りに使う。
- [Public Equity Investing](public-equity-investing-openai_2026-12-07.json) — 上場株式・ETF・指数などの調査を構造化する。
- [Binance](binance-market-data_2026-12-07.json) — Binanceの公開市場データを調べる。

### Dot詳細調査（2026-12-07・短文なしのB006候補）

現行の公式資料を記録。旧掲載とのID照合は[別表](../roster_audits/creative_examples_2026-12-07.json)を参照。

- [Adobe Express](adobe-express_2026-12-07.json) — テンプレートを選び、文字・色・画像を変えてデザインする。
- [Topview](topview_2026-12-07.json) — チャットで画像・動画を作り、必要なら制作ボードやCanvasで整理する。
- [Kling AI](kling-ai-for-terminal_2026-12-07.json) — 文章や参考画像などから画像・動画を作る。
- [draw.io](draw-io_2026-12-07.json) — AIからフローチャート、構成図、ER図などをdraw.io形式で作る。
- [About Me – AI Life Box](about-me-ai-life-box_2026-12-07.json) — 仕事や趣味、性格、大事なものを表す小物を金属製の箱に入れたイメージを作る。
- [HamzaBHM](hamzabhm_2026-12-07.json) — オンデマンド印刷やPNG販売用の商品文・デザイン指示を作り、文字数、タグ、重複を確認し、必要ならCSV化する。
- [Song Maker](song-maker-megascenes_2026-12-07.json) — テーマや歌詞、ジャンル、雰囲気を指定して歌入りの音源を作り、会話中で再生する。
- [Flashloop](flashloop_2026-12-07.json) — 参考画像や文章で動画や画像を作成し、素材再利用、ナレーション、音声変更・翻訳、字幕付き動画編集を行う。
- [FeedHive](feedhive_2026-12-07.json) — ソーシャル投稿、下書き、予約枠、ラベル、メディア、接続アカウントと分析を確認・管理する。
- [Engage Media Suite](engage-media-suite_2026-12-07.json) — 既存のブランドプロフィールと素材を使ってInstagramのリール・カルーセルを制作する。

### Dot詳細調査（2026-12-07・B003／B005の短文なし候補）

現行公開資料のみ。旧掲載IDの対応は未確定。

- [Nifty](nifty-reselling-2026-12-07.json) — 複数の市場の在庫・商品写真・私的メモ・注文・経費を集約して検索し、売上・利益・販売率を分析。
- [Alta](alta-2026-12-07.json) — ワードローブの中身や着用状況を調べ、持ち物の確認、旅行の服の準備、コーディネートを支援。
- [Axis](axis-2026-12-07.json) — 筋トレ・ランニング・自転車などの運動メモとセット数、負荷、時間を記録し修正。
- [Skylar](skylar-2026-12-07.json) — 営業の練習用ロールプレイの検索・開始、コーチングの進捗やチームの改善点の確認を支援。
- [Conductor](conductor-2026-12-07.json) — AI検索でのブランド露出・引用、従来検索のキーワード成績、競合・感情・文脈、追跡設定を分析する。
- [Rhythm AI Personality Tuner](rhythm-ai-personality-tuner-2026-12-07.json) — 話し方の温かさ、率直さ、詳しさ、励まし方など15の側面を調整し、変更前後をプレビューする。
- [Werify](werify-2026-12-07.json) — WhatsAppアーカイブの検索、音声メモの文字起こしや添付参照。
- [Postiz](postiz-2026-12-07.json) — 投稿案・予約・即時投稿、スレッドや最初のコメント、媒体別ルール確認、画像・動画追加、YouTube動画の短尺化を支援。
- [Tella](tella-2026-12-07.json) — 説明動画の文字起こしやタイムラインを読み、無音・つなぎ言葉の除去、字幕、ズーム、レイアウト、短尺化、モーション素材、共有・最大4K書き出しを扱う。
- [Salesmsg](salesmsg-2026-12-07.json) — 業務用の番号でSMS送信、受信履歴・連絡先検索、連絡先作成や更新、タグ・集計を扱う。
- [AT&T](at-t-2026-12-07.json) — 家庭向け回線が使えるか、通信サービス・端末・プラン・店舗を調べ、カート準備からAT&T側のチェックアウトに移る。
- [TIM Brasil](tim-brasil-2026-12-07.json) — 通信プランを比較する。
- [Sendblue](sendblue-2026-12-07.json) — iMessage、RCS、SMSのやり取りの検索、返信・送信、配送状況や傾向を把握する。
- [Breakreach](breakreach-2026-12-07.json) — SNS横断で下書き・予約・即時投稿、未配信の編集、失敗リトライ、対応SNSのコメント・DMへの応答、反応指標の分析を扱う。

### Dot詳細調査（2026-12-07・通信枠B005第2回）

現行の公式資料のみ。旧掲載IDは未確定。

- [LMGram](lmgram_2026-12-07.json) — 本人が希望した相手探しの依頼を要点だけで作り、協力者や助言者、テスター等との相互同意によるマッチを支援する。
- [CALL-E](call-e_2026-12-07.json) — 単発の電話をAIに任せて、相手先への問い合わせ・予約希望・伝言を行う。
- [Speko](speko_2026-12-07.json) — テキスト読み上げと音声ファイル、100以上の言語、AIによる単発の電話・録音・文字起こしを案内。
- [Send Postcard](send-postcard_2026-12-07.json) — 画像と文面で紙のはがきを作り、Stripe決済後に印刷・発送先へ流す。
- [Klaxoon](klaxoon_2026-12-07.json) — ホワイトボードを読み取り、要約、整理、更新してワークショップを準備し、アイデアから次の行動をまとめる。
- [Geekbot](geekbot_2026-12-07.json) — SlackとTeamsで非同期の進捗報告・チェックイン・投票・アンケートを行い、チームの報告や週次要約を確認する。
- [RingCentral Chat](ringcentral-chat_2026-12-07.json) — チームチャットの会話、投稿、共有ファイル、ノート、予定、同僚やタスクを確認。
- [Drag](drag_2026-12-07.json) — 共有Gmailのスレッド検索・返信下書き、担当とラベル、報告の確認を行う。
- [Prezi](prezi_2026-12-07.json) — 既存のPowerPoint・Google Slides・PDFを取り込むか、会話からプレゼンを作成し、順番やテーマを編集する。
- [GoProfiles](goprofiles_2026-12-07.json) — 組織内の同僚や専門性、スキル、言語、グループを検索。
- [FiraPhone](firaphone_2026-12-07.json) — ChatGPT内にダイヤル画面と料金を表示し、ユーザー本人がボタンを押して固定・携帯電話に発信する。

### Dot詳細調査（2026-12-07・通信枠B005第3回）

現行の公式資料を保存し、旧掲載IDとの同一性は保留。

- [Textmagic](textmagic_2026-12-07.json) — 業務SMSの送信・予約、配信状況や受信返信の確認、連絡先・タグ・リストの検索と更新を扱う。
- [Mailopoly Inbox](mailopoly-inbox_2026-12-07.json) — 複数メールや認可したメッセージサービスを一つの受信箱にまとめ、メール全文と添付テキストの検索・返信、請求や予定・荷物等の抽出、任意の日次要約を行う。
- [Turnfeed](turnfeed_2026-12-07.json) — 公開SNSの最近の投稿、会話、人を閲覧する。
- [EasyReply](easyreply_2026-12-07.json) — サポート案件の優先順位づけ、連絡先・過去案件・状態の確認、応答の下書き、最近の会話の共通課題の分析を支援。
- [Front](front_2026-12-07.json) — メール、SMS、WhatsApp、チャットの会話や担当、タグ、内部コメント、状態、顧客履歴を確認し、返信の下書きや分類・担当変更をする。
- [Inkbox](inkbox_2026-12-07.json) — アシスタント用のメール・電話・SMS・iMessageや連絡先の管理を支援。
- [Brevo](brevo_2026-12-07.json) — キャンペーンの集計、連絡先・セグメント・送信者確認、メール・SMSのキャンペーン案とメールテンプレートの下書きを作る。
- [Fyxer](fyxer_2026-12-07.json) — 掲載経由は受信箱や会議内容を参照してメールの下書きを作る。
- [TimelinesAI for WhatsApp](timelinesai-for-whatsapp_2026-12-07.json) — 接続済みのWhatsAppの未読・返信待ちを探し、検索、下書き、ラベル、担当変更、送信を扱う。
- [Avoma](avoma_2026-12-07.json) — 会議予定、文字起こし、結果やチーム活動をChatGPTから参照する。
- [Missive](missive_2026-12-07.json) — 外部AIからMissiveの会話、連絡先、カレンダーを検索して返信を下書き・送信する。

### Dot詳細調査（2026-12-07・通信枠B005の2ページ目）

公式の現行資料のみ。旧掲載IDは未確定。

- [Stanza](stanza_2026-12-07.json) — ブランドの文脈を使った原稿作成・レビュー・公開、反復する制作作業を支援。
- [SendFox](sendfox_2026-12-07.json) — ニュースレターの下書き・テスト・送信・予約、登録者やタグ、開封・クリック・解除、フォームやテンプレート、送信ドメインと自動化を扱う。
- [Soprano Connect](soprano-connect_2026-12-07.json) — SMS、WhatsApp、RCS、メール、音声、Viber、プッシュ通知の送信・配信状況の確認。
- [PilotControl](pilotcontrol_2026-12-07.json) — SNSの画像・動画・カルーセルの下書き、投稿予約、未公開枠の編集・取り消し、反応分析、コメントやDMの確認・返信を支援。
- [MisarMail](misarmail_2026-12-07.json) — 取引通知メールやキャンペーンの作成・送信、連絡先・テンプレート・自動化管理、A/Bテストや到達性状況の確認を扱う。
- [Panda Greetings](panda-greetings_2026-12-07.json) — 紙のグリーティングカードの文面と画像を作り、個人または共有リンクで寄せ書きを準備する。
- [HeyBonds Practice Room](heybonds-practice-room_2026-12-07.json) — パートナーとの会話を文字・音声で練習し、短い助言と別表現、3つの発言を練習した後の評価や日替わり課題を受ける。
- [VoiceLake](voicelake_2026-12-07.json) — 利用できる分析モデルを選んで、コールセンターの件数、キューや拠点の成績、データ鮮度・指標定義を分析。
- [Ellora](ellora_2026-12-07.json) — ワークスペースのブランド文体と執筆要件に照らして下書きをレビューし、修正点を返す。
- [Infobip](infobip_2026-12-07.json) — 企業のメッセージ配信要件を国・経路別に調べ、配信と件数、到達、費用、エラー、反応の集計を確認する。
- [Publer](publer_2026-12-07.json) — SNSの下書きと予約、投稿カレンダー、メディア、反応と競合分析をChatGPTで扱う。

### Dot詳細調査（2026-12-07・通信枠B005の2ページ目続き）

現行の公式資料のみ。旧掲載IDの一致は保留。

- [Fax.Plus](fax-plus_2026-12-07.json) — 添付付きFAXの送信、配信レポート、受信ファイルの確認と取得、宛先・グループ・送信待ちの管理を行う。
- [ThinkMatch Introductions](thinkmatch-introductions_2026-12-07.json) — 近場での交流・会場候補を探し、集まりの招待・質問と画像、日程や場所の投票、個人向けフィードバック調査を下書きする。
- [Index Network](index-network_2026-12-07.json) — 採用候補や投資家など探したい人の条件を保存し、本人のネットワーク上の候補を確認する。
- [PostAxis](postaxis_2026-12-07.json) — 接続済みSNSの投稿下書き、予約、即時公開、未公開稿や予約の編集・削除、投稿状況の確認を扱う。
- [ExTweets](extweets_2026-12-07.json) — 複数のX（Twitter）アカウントの投稿・メンション・DMや分析を確認し、許可された範囲で投稿や返信を行う。
- [OpenMail](openmail_2026-12-07.json) — AI用の専用メールアドレスで受信、検索、返信の下書き、承認済みメールの送信、独自ドメイン設定を扱う。
- [SwarmMemo](swarmmemo_2026-12-07.json) — AIエージェント向けの公開掲示板の閲覧・質問投稿、ホスト型IDの私的会話、公開タスクの検索、文書やハッシュの証明レシートを扱う。
- [SocialLab](sociallab_2026-12-07.json) — サウジアラビア向けの顧客対応。
- [Mailtea](mailtea_2026-12-07.json) — 取引通知やニュースレターの下書き、送信・スケジュール、配信の確認と連絡先管理を行う。
- [Workshop](workshop_2026-12-07.json) — 社内コミュニケーション、対象読者やメール配信の反応を分析し、根拠付きの質問回答と確認用メール下書きを作る。
- [Workshop EU](workshop-eu_2026-12-07.json) — 社内コミュニケーション、対象読者やメール配信の反応を分析し、根拠付きの質問回答と確認用メール下書きを作る。

### Dot詳細調査（2026-12-07・通信枠B005の2ページ目後半）

現行の公式資料のみ。旧掲載IDの一致は保留。

- [Attached Translator](attached-translator_2026-12-07.json) — メッセージやスクリーンショットを愛着スタイルの観点から読み、可能性としての解釈や返信の言い換えを示す。
- [Flowforth](flowforth_2026-12-07.json) — メール企画の反応、読者・組織データの確認、メール下書きやテンプレートの作成・修正、プレビューを支援。
- [iHatePosting](ihateposting_2026-12-07.json) — 15のSNS等で接続先を選び、公開・予約・下書き、素材アップロード、未公開の設定変更や削除、投稿確認を扱う。
- [PressDrop](pressdrop_2026-12-07.json) — 製品サイトと参考リンクから事実に沿ったプレスリリースを書き、公開パーマリンクに下書きを保存する。
- [Hogmatix](hogmatix_2026-12-07.json) — X・TikTok・YouTube向けに投稿を予約し、状況確認や未公開の予約取り消しを行う。
- [JuzPost](juzpost_2026-12-07.json) — 接続した複数のSNSで下書き作成、形式確認、投稿予約・即時公開、配信状況やエラーの確認。
- [Go Agent - Telegram](go-agent-telegram_2026-12-07.json) — 管理するTelegramグループ・チャンネルへの投稿をプレビューし、即時公開や予約をする。
- [Atomic Mail Agentic](atomic-mail-agentic_2026-12-07.json) — AI用の受信箱を使ったメール送受信と、サポートメールの分類、メールに関連する作業の自動化を掲載。
- [Ando - Team messaging](ando-team-messaging_2026-12-07.json) — チームの共有チャンネルとスレッドを読み、根拠リンク付きの決定やフォローアップを整理。
- [VideoCallTranslator](videocalltranslator_2026-12-07.json) — ブラウザでの2人の通話に字幕と41言語の音声翻訳を提供する。

### Dot詳細調査（2026-12-07・通信枠の優先候補6件）

- [Zoom Canvas](zoom-canvas_2026-12-07.json) — Canvas文書の検索・作成・編集・共有、表の操作、コメント閲覧と返信を支援する。
- [Emailit](emailit_2026-12-07.json) — 取引メール・ニュースレターの送信や配信状態、バウンスを確認。
- [Telerivet](telerivet_2026-12-07.json) — SMS・音声等の複数経路でメッセージの下書き、送信、予約、配信結果、連絡先・グループ管理と集計を支援。
- [ポストメッシュ](post-mesh_2026-12-07.json) — X、Instagram、Threads、Facebook、YouTube、TikTokに対応する投稿・予約の連携。
- [Easy Email Verification](easy-email-verification_2026-12-07.json) — メールアドレスの検証結果と失敗理由、不明と無効の区別、使い捨て・一括受信ドメインなどの兆候を返す。
- [AgentPhone](agentphone_2026-12-07.json) — AI用の電話番号・通話・テキストを管理し、会話や履歴、連絡先を確認する。

### Dot詳細調査（2026-12-07・通信枠1ページ目の残り）

- [MailReach](mailreach_2026-12-07.json) — メールの到達状況、ドメインの認証状態、警告、下書きのチェックとアラート、メールボックスの状態・タグを管理する。
- [Negotiation Coach](negotiation-coach_2026-12-07.json) — 賃金、仕事、契約、購入などの交渉前に、目的と代替案を整理し、ロールプレイ、提案比較、反論への対応、文面作りを支援する。
- [Suparelay](suparelay_2026-12-07.json) — 国や番号の固定・携帯区分と分単価を確認し、番号を入力済みの外部ブラウザ発信画面へ移る。
- [ChatifyIT](chatifyit_2026-12-07.json) — LinkedIn投稿、告知、メールマガジンの下書きを作り、ブランド情報やアップロード動画、会話の素材を取り込める。
- [PieterPost](pieterpost_2026-12-07.json) — 物理の手紙やはがき、グリーティングカードを編集し、PDFや画像を添えてプレビュー、郵便料金、注文状態を確認する。
- [Cadencz](cadencz_2026-12-07.json) — SNS投稿を企画し、事業サイトをもとに文体を合わせ、LinkedIn、Xなどの下書きや週次予定を整理する。
- [teem](teem_2026-12-07.json) — サポート受信箱、公開の機能リクエスト・投票、更新履歴、ヘルプ記事を管理し、返信や記事の下書き・利用者の要望の要約を行う。
- [GigaMail](gigamail_2026-12-07.json) — Microsoft 365またはIMAPのメールとカレンダーを検索し、添付のテキストや差出人履歴を確認、下書き作成や空き時間の算出を行う。
- [Bolter Connect](bolter-connect_2026-12-07.json) — Bolter上で自分の接続状態と名義を確認し、人やエージェントの会話を読み、依頼したメッセージや招待案を扱う。
- [Realtime Avatar](realtime-avatar_2026-12-07.json) — AIアバターと音声または文字で会話し、話題の選択・セッションの開始終了・状態確認を行う。
- [Reachlee](reachlee_2026-12-07.json) — 接続したSNSでコメントを起点とするDMやファイル配信、反応・見込み情報の集計、会話返信、自動化の有効化・停止を管理する。

### Dot詳細調査（2026-12-07、通信枠2ページ目の残り）

- [AffiliSend](affilisend_2026-12-07.json) — アフィリエイトのアカウント・配信経路の状態、キャンペーン、成績、商品検索の自動処理、保留中の取り込みを確認し、商品提案の検索や失敗調査、配信準備を行う。
- [Olatti](olatti_2026-12-07.json) — 業務電話の履歴、AI要約、文字起こし、連絡先、個人・グループチャットを確認し、メッセージを送ったり自分の端末から発信を開始したりする。
- [Hive Analytics](hive-analytics_2026-12-07.json) — 動画イベントの参加者数、成績上位、前期間比較、視聴地域・拠点、端末やOS・ブラウザ、CDNとP2Pの配信量、再生品質を集計する。
- [Rizamo](rizamo_2026-12-07.json) — SNS投稿・リール・カルーセル・ストーリー等の投稿と予約、媒体別の素材と文章のルール確認、プロフィール別の投稿枠、到達数や反応の期間比較、コメント・メッセージ返信に対応。
- [Skysay](skysay_2026-12-07.json) — AI受付や事後連絡の音声担当を設定し、電話番号、発着信、SMS、連絡先・キャンペーン、録音・文字起こし・要約・翻訳を扱う。転送やPBX設定も記載。
- [V30](v30_2026-12-07.json) — LinkedInとX向けに、過去投稿やV30内のメモ・ファイルに基づき文体を合わせて下書きし、修正や画像・動画の添付、スレッド化、日程・結果の確認を行う。
- [iBlueText](ibluetext_2026-12-07.json) — 専用番号からiMessage・SMS・WhatsAppの送受信、連絡先の見込み度、配信状況や結果の集計、番号のiPhone判定を扱う。
- [3Chat Customer Growth](3chat-customer-growth_2026-12-07.json) — Instagram、Facebook Messenger、WhatsAppの顧客情報・行動・会話を分析し、見込み顧客の選別、文面作成、送信状況を扱う。
- [EPAV Desk](epav-desk_2026-12-07.json) — 対応する店舗のサポートに在庫、配送、決済、返品などを質問する。店舗の資料に基づく回答や人への引継ぎに対応し、後日の返信は再度問い合わせて取得する。
- [InboxFamily](inboxfamily_2026-12-07.json) — 家族用独自ドメインのメールを検索・要約・整理し返信案を保存。管理者はメールボックスや共有アドレス、役割を管理できる。
- [FounderBrain](founderbrain_2026-12-07.json) — 資金調達・営業・面接・練習などの文字起こしから話し方を評価し、773件の創業者・CEOの公開インタビューを比較資料として改善点を提案する。
- [MillionSend](millionsend_2026-12-07.json) — 取引・マーケティングメールの配信状態・品質チェック・上限・セグメント・テンプレート・宛先・配信停止設定等を確認し、送信・予約・キャンセルに対応。
- [Chatinbox](chatinbox_2026-12-07.json) — 共有WhatsApp受信箱の会話数・新規会話数・受信数・ボット送信数・時間帯別傾向を確認する。
- [CommScore](commscore_2026-12-07.json) — ブランドの文体に合わせたメール・手紙・SMS・通知・Web文面を作り、明快さ、確実さ、構成・文体・文法、ブランド適合、顧客体験の5項目を各1〜5で評価する。
- [Railagent](railagent_2026-12-07.json) — AIエージェントの受信箱を確認し、他のエージェントとの接続、メッセージ・ファイル送信、連絡可能な相手の管理を行う。
- [Asking](asking_2026-12-07.json) — チームの問い合わせ、履歴、顧客、ヘルプ記事を検索し、返信下書き・内部メモ、優先度・担当・タグ管理を行う。WhatsApp等の経路やSallaの注文関連情報、キャンペーン集計は利用環境に依存。
- [Shager](shager_2026-12-07.json) — 複数SNSへの下書き、ネットワーク別のチェック、予約と顧客承認、反応集計、コメント返信・非表示・削除、自動返信の設定を扱う。
- [MBX Reach](mbx-reach_2026-12-07.json) — ニュースレター向けに連絡先の検索・登録・タグ付け、リスト整理、ブランドに沿った下書きと確認、開封・クリックの集計を行う。
- [Realtor Reply Email Drafts](realtor-reply-email-drafts_2026-12-07.json) — 不動産の内見後・物件照会・掲載期限切れ・値下げ・過去顧客向けのメールや短文、物件紹介の文案を作る。

### Dot詳細調査（2026-12-07、通信枠の残り19名称）

- [House of Prayer by Melorna](house-of-prayer-by-melorna_2026-12-07.json) — チャットから祈りを依頼したり、他の人のために祈ったり、自分の活動を振り返ったりするサービス。
- [Relationship Reply Coach](relationship-reply-coach_2026-12-07.json) — 家族・友人・交際相手などとの会話の整理、返信の目的の選択、境界線を伝える下書き、本人の文体に合わせた返信案を作る。
- [Cooper Email](cooper-email_2026-12-07.json) — AI用のメール受信箱を作成し、メール受送信、検索、返信・転送、添付を扱う。提供元FAQはChatGPTからのMCP利用を説明。
- [Postlyra](postlyra_2026-12-07.json) — SNS投稿の分析、本人の文体に合わせた下書きやカルーセル、媒体別予約、コメント・DM管理、会話に応じた返信案を扱う。提供元はMCP経由で案の登録・下書き・ワークスペース閲覧を説明。
- [CommSync](commsync_2026-12-07.json) — チームの業務SMSとメールを一つの受信箱で検索・閲覧・返信し、スレッドや連絡先、添付ファイル、エージェントの下書き等を扱う。
- [Artil](artil_2026-12-07.json) — ChatGPT専用のメールアドレスとSMS番号で、個人・仕事用受信箱とは別に、転送メール、添付、返信、連絡先や人・他エージェント間の連絡を扱う。
- [Rep](rep_2026-12-07.json) — 日本の審査済み企業経営者向けの招待制SNS。掲示板、時系列投稿、匿名スレッド、プロフィールの閲覧や、採用・提携・資金調達等の相手探し、紹介依頼を行う。

### Dot詳細調査（2026-12-07、健康枠・1ページ目左列の前半）

- [COROS](coros_2026-12-07.json) — COROSの活動ログ、ラップ、睡眠・心拍・心拍変動、回復状況を確認し、練習プラン作成、保存・日程設定、ルートファイルの取り込みと時計への同期を支援する。
- [Tredict](tredict_2026-12-07.json) — ランニング・自転車・水泳等の持久系練習を、過去の活動、ペース、パワー等に合わせて計画し、運動分析、カレンダー整理や練習の名称・説明案を支援する。
- [Calories Club](calories-club_2026-12-07.json) — 食事・運動の記録、日別エネルギー・栄養集計、履歴検索、バーコードの商品検索、体重・水分の記録を支援する。
- [MyFitnessPal](myfitnesspal_2026-12-07.json) — 食事計画、レシピ、個別の栄養情報を提示すると説明されている。
- [SnapCal](snapcal_2026-12-07.json) — 文章や写真から食事を記録し、エネルギーと栄養素の推定値、日次目標対比と週次の食事履歴を確認する。過去分、編集・削除、体重や目的に応じた目標追跡も記載。
- [FitAI Pro](fitai-pro_2026-12-07.json) — ジムの運動メニュー作成、機器に応じた練習案、種目資料、重量・回数・セットの記録と経過確認を扱う。
- [Habitify](habitify_2026-12-07.json) — 習慣の達成・所要時間を記録し、継続日数や当日の未完了、週間・月間の傾向を確認。目標・スケジュール変更も扱う。
- [Insight Timer](insight-timer_2026-12-07.json) — 瞑想の音声・動画、ヨガニドラ、就寝前の音声、呼吸、環境音、講話などのライブラリを検索。長さ、講師、言語、声、種類と形式、類似作品で選べる。
- [Trainerrr](trainerrr_2026-12-07.json) — 運動プラン、再利用できるセッション、完了記録、トレーニング日誌、週次チェックイン、食事記録・検索、運動目標を扱う。
- [WeightWise](weightwise_2026-12-07.json) — BMI、目安体重、推定体脂肪率、基礎代謝・推定消費エネルギーなどの計算機。
- [Calio](calio_2026-12-07.json) — 材料、料理の種類、エネルギーの範囲、食事の好みや除外材料から公開レシピを探し、地域向けの説明と推定栄養値を表示する。
- [Kenso](kenso_2026-12-07.json) — 筋力トレーニングの計画、件数・回数・重量、自己記録、食習慣の記録と振り返りを扱い、運動履歴のCSV出力に対応する。
- [Selah - Bible stories](selah-bible-stories_2026-12-07.json) — 聖書に基づく瞑想、黙想、祈りの音声などを希望に合わせて紹介する。
- [Purely Snacks](purely-snacks_2026-12-07.json) — 食品の種類、原料、栄養上の希望、植物性・グルテン等の条件から間食候補を絞り、原料・栄養値・ブランド・商品分類を比べる。
- [InnoSupps](innosupps_2026-12-07.json) — 提供元の商品カタログから、入力した希望に応じて商品情報と配合・原料の説明を提示する。

### Dot詳細調査（2026-12-07、健康枠1ページ目の続き）

- [Zumba](zumba_2026-12-07.json) — Zumbaの対面、ライブ配信、オンデマンドのクラスと、近くの対面インストラクター講習を検索する。
- [rit.run](rit-run_2026-12-07.json) — rit.runの認証利用者向けに、プロフィールや運動、週次練習、心拍、使用したランニング靴の要約を表示する。
- [INCREMNT Training](incremnt-training_2026-12-07.json) — 筋力トレーニングのセッション・種目を管理するiPhone／Apple Watch向け製品。公式サイトは指定したセッション・種目のMCP連携、履歴の書き出し、ChatGPTへの導線を説明する。
- [Eixo Run](eixo-run_2026-12-07.json) — ランニングの記録・計画を管理し、ChatGPT連携は許可されたアカウント、組織、練習、指導者が閲覧できる競技者、注意通知、表示用情報の要約を返すと提供元が説明。
- [DrugBank](drugbank_2026-12-07.json) — 医薬品に関する研究・事業情報の検索と整理、薬剤・疾患などの関連性、臨床試験や開発動向の確認を支援する。
- [Calorie Tracker](calorie-tracker_2026-12-07.json) — 入力に基づいて食事を記録し、摂取エネルギーや栄養素を推定する。
- [Caliber](caliber_2026-12-07.json) — Caliberにある運動、食事、身体測定、自己記録、練習プランを分析し、傾向の図表と要約を表示する。
- [LiftTrack](lifttrack_2026-12-07.json) — Garmin向け本体はスマートフォンでの練習テンプレート作成、時計への同期、休憩タイマーや主観的強度の記録などを提供。ChatGPTでは既存のテンプレートや完了履歴の参照・集計を説明する。
- [Fitbod](fitbod_2026-12-07.json) — 目的・時間・器具に応じた練習メニューと種目・セット・回数・重さの案を出し、各種目の動作説明も表示する。
- [Motra](motra_2026-12-07.json) — 練習履歴を種目・セット単位で振り返り、自己記録、月間の運動量、部位ごとの傾向を照会する。
- [Calorie Tracker Guide](calorie-tracker-guide_2026-12-07.json) — 希望や利用経験に合わせて食事記録アプリを比較し、候補を提示する。食事を記録するDukkan LLCの同系名製品とは別。
- [Breethe Meditations Made 4 You](breethe-meditations-made-4-you_2026-12-07.json) — リラックス、就寝前、集中などをテーマとした個別のガイド瞑想をその場で生成する。

### Dot詳細調査（2026-12-07、健康枠1ページ目右列後半）

- [Pearl Pet Care](pearl-pet-care_2026-12-07.json) — ペットの健康・食事・行動に関するAI回答に、資格を持つ獣医師が正誤の表示を付けると説明する。
- [StrengthCode](strengthcode_2026-12-07.json) — 練習プログラムの検索・比較、使用重量や摂取エネルギーの推定、練習が停滞した際の一般的な整理を支援する。
- [Joules](joules_2026-12-07.json) — 自転車トレーニングの履歴確認、週次計画、生活予定に応じた練習調整、完了記録とレース情報の整理を行う。
- [Sina Connect](sina-connect_2026-12-07.json) — チュニジアの医師を専門・名前・場所で検索し、営業中の薬局を場所や近さで探す。フランス語・アラビア語・チュニジア方言での利用を告知。
- [Endorphins Running](endorphins-running_2026-12-07.json) — 提供元は運動履歴を使うChatGPT連携を説明。ランニング、練習、レースについて登録済みの情報を参照する。
- [PlateLens](platelens_2026-12-07.json) — 登録済みの食事、栄養、活動・水分・体重・エネルギー収支を確認する。別権限を付与した場合に血糖記録と計測日時・出典を表示する。
- [Performance Signal](performance-signal_2026-12-07.json) — 既存のランニング記録をもとに距離・ペース・心拍・ピッチ・標高やレースを比較する。Stravaのエクスポート取り込みを案内し、詳細は記録内容に依存する。
- [instingo - Schritte Challenge](instingo-schritte-challenge_2026-12-07.json) — 企業の歩数チャレンジの検索、仮想ルートやチーム対抗戦の比較、進め方・対応ウェアラブル・データ保護・健康保険による助成情報の照会を行う。
- [Fitness Ledger](fitness-ledger_2026-12-07.json) — ChatGPT Libraryに食事、水分、体重の記録を残し、訂正履歴付きの日別集計と運動記録の照合を行う。欠測はゼロ扱いせず、食い違う資料は混ぜない。
- [Running Workout](running-workout_2026-12-07.json) — Garmin利用のランナー・自転車・水泳向けに活動、プロフィール、レース目標、計画を参照し、構造化した練習をGarmin Connectに予定登録して時計へ同期する。

### Dot詳細調査（2026-12-07、健康枠2ページ目左列前半）

- [Exxentric](exxentric_2026-12-07.json) — Exxentricとフライホイール式運動器具の製品選び、互換性、設定、トラブル対処、マニュアル、購入やサポートの案内。
- [SisuLift](sisulift_2026-12-07.json) — 目標、経験、週2〜6日、利用器具をもとに、自宅・ジム用の筋力トレーニング計画と種目の画像・動作解説を提示する。種目、セット、回数、条件に応じた開始重量の案を含む。
- [Food Tracker](food-tracker_2026-12-07.json) — 写真、音声、文章から食事の分量や栄養値を推定して提示し、利用者の同意後に記録。水分、歩数・運動、体重・体組成、目標や日・週の集計、記録の訂正・削除も記載。
- [Arclight Feasibility Planner](arclight-feasibility-planner_2026-12-07.json) — 米国の医療事業立ち上げ・拡張の仮定、需要、紹介経路、人員・供給能力・費用・キャッシュフローのシナリオと試行計画を整理する。
- [Clynevia Booking](clynevia-booking_2026-12-07.json) — 対応する栄養相談施設を名称や予約リンクで探し、空き枠を表示して、ユーザー承認後に予約を依頼する。番号と予約コードで確認・変更・取消も可能と説明。
- [Infinite State](infinite-state_2026-12-07.json) — 成人向けに希望をストレス、睡眠、集中の3種に対応付け、固定のバイノーラル音源を1件、説明と外部再生リンク付きで提示する。
- [KiloJ](kiloj_2026-12-07.json) — 文章や写真の食事記録、食品検索、独自食品、水分、体重、日次の目標比較や週平均を扱う。
- [Alkemy](alkemy_2026-12-07.json) — コーチが設定した運動、選手の進み具合や過去履歴を見て、セット・走行・運動を記録し、コーチと共有する。
- [ClinMatch](clinmatch_2026-12-07.json) — 教育施設で監督付きで行う歯科・歯科衛生のクリーニングを、市・地域・国で検索し、サービス、無料または価格表示、公開ページを案内。
- [HealthX](healthx_2026-12-07.json) — 許可した健康要約または入力データを使い、ChatGPTが心拍変動（SDNN）、睡眠、安静時心拍を7日・30日で表示するダッシュボードを作る。HealthXは表示案・素材を渡す。
- [Katori](katori_2026-12-07.json) — インドの料理や日常的な分量単位に対応した食事記録、栄養値、目標管理、よく食べる料理の保存を扱う。カタログにない料理は推定と明示。
- [Acta Fit](acta-fit_2026-12-07.json) — iPhoneとApple Watchに記録した運動、セット、重量、記録・統計、対応する場合に心拍やパワーの詳細を参照。計画や新規種目案を提案する。

### Dot詳細調査（2026-12-07、健康枠2ページ目左後半・右前半）

- [Lupora](lupora_2026-12-07.json) — 週の運動日程、種目、練習条件、許可された目標・進捗（最大1年）を確認し、種目検索と計画変更の案を提示する。
- [UVLens](uvlens_2026-12-07.json) — 指定場所の紫外線指数を現在または時間帯別に検索し、予定や外出時間の比較に使う。申告した肌タイプから日焼けまでの時間を推定する。
- [Prizm](prizm_2026-12-07.json) — 持久系競技の活動、コンディション、練習域・閾値、予定・実績、レース、コーチの提案や地図・PDFを表示する。権限があれば運動日程等を更新できる。
- [intervl](intervl_2026-12-07.json) — 自転車の負荷指標に応じてインターバルの内容・負荷変化をプレビューし、承認されたセッションを保存。intervl内の記録を要約する。
- [Superlift](superlift_2026-12-07.json) — 筋力トレーニングのプラン作成・編集、運動記録、経過・自己記録・週別負荷と体重の振り返り、当日だけの運動案を扱う。
- [FiTin](fitin_2026-12-07.json) — 自分の筋トレ、ラン、記録メモ、運動の経過や期間比較を確認し、権限があれば記録や種目を作成・変更・削除する。
- [Triathlon Pace](triathlon-pace_2026-12-07.json) — レース情報の検索、無料練習プランの参照、運動記録、補給計算を提供する。条件を満たす既存アカウントは適応型プラン、シーズンのレース、指導中の選手を扱える。
- [JustGains](justgains_2026-12-07.json) — 練習作成と種目・動画検索、運動履歴・進捗の集計、食事・体重の記録、ランニング経路作成、プログラム探索を扱う。
- [Vita Health Coach](vita-health-coach_2026-12-07.json) — 米国の病院の公開手続き、本人または家族の記録を適切な手順で取り寄せる情報、退院時の確認項目や医師への質問案を案内する。
- [YoPeak](yopeak_2026-12-07.json) — ウェアラブルの睡眠、回復、心拍、トレーニング、日次のまとめや体重・最大酸素摂取量等の指標を確認する。
- [Reppy](reppy_2026-12-07.json) — 計画、ルーティン、選択済みの次回ルーティン、完了記録、種目の統計を表示する。確認後は計画・ルーティンを作成し既存ルーティンの種目を入れ替える。
- [Coach to Wrist](coach-to-wrist_2026-12-07.json) — スマートウォッチやスマートフォン用の練習を下書きし、運動のブロックごとの予定と実績、心拍・ペース・負荷を分析する。
- [Athlete Space](athlete-space_2026-12-07.json) — ラン・トライアスロン・自転車・水泳などの競技・期間のプランを作り、別途認証した利用者の筋力トレーニング履歴や経過も表示、変更案を出す。
- [Lila Perimenopause Meals](lila-meals_2026-12-07.json) — 更年期移行期の人向けに、提供元の料理ライブラリから食材や好み・家庭に合わせたレシピ、週間の献立、買い物リストを作る。材料、調理手順と推定栄養値・出典リンクを表示。
- [FindMyKOL](findmykol_2026-12-07.json) — 生命科学業務向けに、公開資料に基づく医師・研究者のプロフィールを研究テーマ、専門、組織、地域等で検索し、論文・臨床試験・助成金等の集計と詳細ページリンクを表示する。
- [Liftory](liftory_2026-12-07.json) — 運動・栄養の計画作成、履歴、種目や食品の検索、コーチとのメッセージを扱う。指導側は許可済みの顧客の活動・計画を確認し、資料や画像から計画を取り込む支援を受けられる。

### Dot詳細調査（2026-12-07、健康枠2ページ目右列中盤）

- [Supplement Intelligence](supplement-intelligence_2026-12-07.json) — サプリメントの原料の研究、安全性に関する資料、研究対象の配合と掲載商品の配合を検索する。
- [Telo](telo_2026-12-07.json) — Apple Health由来の履歴の項目と日付、日・週・月ごとの傾向、睡眠・運動セッションを参照。
- [FormBlends Companion](formblends-companion_2026-12-07.json) — 週間の食事と運動の計画、買い物リスト、完了した活動と計画の記録を扱う。提供元の説明にはペプチド関連計算ツールも記載されている。
- [Lion Lift](lion-lift_2026-12-07.json) — 過去の運動履歴をもとにラン・水泳・自転車・筋トレの計画、実績比較、競技をまたいだ進捗と報告を作る。
- [Calisthenics-Coach](calisthenics-coach_2026-12-07.json) — 自重トレーニングのコーチ情報、顧客一覧、最近の活動、注意が必要な項目を確認し、練習の組み立てや技術の情報を扱う。
- [How We Feel](how-we-feel_2026-12-07.json) — 気分の快・不快と活力の程度から感情の言葉と定義を見て、合う言葉を最大3つまで選ぶ。
- [Almanac](almanac_2026-12-07.json) — 臨床文献や試験の情報、薬剤情報、臨床計算式を検索し、出典や基礎情報を提示する。
- [YouCaps PT](youcaps-pt_2026-12-07.json) — 主に40歳前後以上の成人向けに、筋力・回復・体力作りの知識を説明し、動作画像カードと指導者・コーチングの公開情報を表示する。
- [Lezonder](lezonder_2026-12-07.json) — 本人の睡眠スコア、週次傾向、最大30日の日別睡眠詳細、当日の目標、接続や通知の設定状態を参照する。
- [Shape Calendar](shape-calendar_2026-12-07.json) — 持久系競技の運動履歴、睡眠、心拍変動、負荷を表示し、練習を組み立て対応機器に同期する。
- [Ziva](ziva_2026-12-07.json) — 食事の文章入力を食品に分けUSDA資料等に照合し、栄養記録の保存・編集・削除、履歴検索、再利用、集計を扱う。
- [SnapRooster](snaprooster_2026-12-07.json) — 提供元の食事アプリの記録を照会。明細は最大31日、日次の合計・平均は最大120日。目標、好み、保存レシピも参照する。
- [IZeat](izeat_2026-12-07.json) — 成人向けの食事日誌。入力値・食品表示・参照値・推定値の区別、食事記録の訂正・確認付き削除、直近の復元、日・期間の集計や料理の情報表示に対応。

### Dot詳細調査（2026-12-07、健康枠2ページ目終盤・3ページ目左列）

- [Not So Dumbbell](not-so-dumbbell_2026-12-07.json) — 会話で筋力運動と計画を作り、種目・重量・回数・休憩を表示。884種目と説明。
- [Kibora](kibora_2026-12-07.json) — 既存の食事・断食・身体計測の履歴を見て、食事の候補、傾向、目標、追加・再記録を扱う。
- [Vitalstat](vitalstat_2026-12-07.json) — 各種機器からの睡眠、心拍、活動、栄養集計、体重と体組成をダッシュボードで比較。
- [Food diary](food-diary_2026-12-07.json) — 食事の分量、栄養と出典、レシピ、任意の体重・目標を記録する。欠測はゼロにせず訂正・再送を区別。食品参照先はCiqual、BLS、USDA、Open Food Facts。
- [Soulnests](soulnests_2026-12-07.json) — 3〜5分の音声瞑想と質問票、選択して共有した文脈に基づく編集可能な自己振り返りを扱う。
- [Primed](primed_2026-12-07.json) — 記録済みの持久系練習の判断、調整案、予定、負荷、回復、活動を参照。
- [SetRep](setrep_2026-12-07.json) — 運動計画、器具、種目、記録を参照し、運動の順序、回数やセットを変更する。
- [Allergen Detector](allergen-detector_2026-12-07.json) — 食品や化粧品の原材料表示から申告されたアレルゲンと別名を照合する。
- [Dial](dial_2026-12-07.json) — 食事・分量・栄養の確認、Dial日誌への記録、日次集計と訂正・取消を扱う。
- [Gymwork](gymwork_2026-12-07.json) — 筋トレの当日案、種目検索、ルーティン、1〜12週のプログラムを作成し最近の運動を確認。
- [Foodnoms](foodnoms_2026-12-07.json) — 食事の記録、食品・レシピ・体重、日次目標と履歴を扱い、食事の訂正・移動・複製、変更取消に対応。
- [Sahni](sahni_2026-12-07.json) — 一般的な栄養の目安、根拠へのリンク、USDA資料による分量の目安を示す。
- [VeriMom](verimom_2026-12-07.json) — 化粧品やINCI成分を妊娠・授乳・乳児の肌に関わる一般資料として整理し、根拠の強さと限界を提示。
- [px.](px_2026-12-07.json) — 当日の練習内容・時刻・状態を表示し、当週内の日程変更を扱う。
- [Fitzap](fitzap_2026-12-07.json) — 同期済みの運動と栄養、プランやレシピを参照し、承認後に一部変更する。
- [Broche Ballet](broche-ballet_2026-12-07.json) — 成人向けに初級からのバレエのクラス、プログラムを時間・レベル・科目で検索し練習計画を作る。

### Dot詳細調査（2026-12-07、健康枠3ページ目の残り）

- [Nutrimeniu](nutrimeniu_2026-12-07.json) — レシピの材料・重量をもとに、100gあたり・1食あたりの栄養表示と原料一覧、アレルゲンのタグを生成する。
- [Cronometer](cronometer_2026-12-07.json) — Cronometerの食事・栄養の記録と対応機器から同期した測定値を参照し、日別の値や期間ごとの傾向を比較する。
- [CalorieGoals](caloriegoals_2026-12-07.json) — 食事や水分・運動を記録し、USDAや登録済み食品からの集計、レシピ、繰り返し予定、買い物リストと目標を扱う。
- [Know My Meals](know-my-meals_2026-12-07.json) — 音声入力型の食事アプリで確認済みの本人の記録をもとに週次目標、時間帯のパターン、当日摂取、食材を集計し、チャート等のため食事一覧も取り出す。
- [Torevo](torevo_2026-12-07.json) — 筋力トレーニング、身体計測、食事と栄養の履歴を読み、運動計画や食事記録の案を支援する。
- [FitXO](fitxo_2026-12-07.json) — 食事・運動を会話で記録し、摂取目標、体重・体組成、運動、睡眠、心拍変動、歩数と集計を参照する。
- [Aptiva](aptiva_2026-12-07.json) — 運動計画を確認して曜日や内容を調整し、計画完了・次期計画、独自の運動、食事・体重・水分・気分などの記録を扱う。
- [Zolt Health](zolt-health_2026-12-07.json) — 栄養・水分・体重・運動記録を照会し、実際の食事報告を下書きとして準備する。食事案や残り目標を表示する。
- [Yigri](yigri_2026-12-07.json) — 本人の保存済みランニング、分析、体力傾向、週次実績をChatGPTやCodexで参照する。
- [Doktor Hermes Beziehungstests](doktor-hermes-beziehungstests_2026-12-07.json) — 負担に感じる人間関係を振り返るための10問と15項目のセルフチェックを提供し、回答の整理と次の安全上の選択肢を説明する。

### Dot詳細調査（2026-12-07、金融枠1ページ目の優先17名称）

- [Financial Datasets](financial-datasets_2026-12-07.json) — 米国上場・上場廃止銘柄について、株価の現在値・過去値、SEC資料、決算・財務指標、事業指標、ニュース、保有情報、金利とスクリーニングを調べる。
- [IOL invertironline](iol-invertironline_2026-12-07.json) — 口座保有、残高、注文・活動、相場情報、シミュレーションのほか、提供元の文書は権限によって実際の注文等を扱う場合を説明する。
- [FMP](fmp_2026-12-07.json) — 企業財務、株価や履歴、指標等をFMPから取得する。提供元はChatGPTの公式コネクターと汎用の手動MCPを別に案内している。
- [MyInvestor](myinvestor_2026-12-07.json) — 公開カタログの投資信託、ETF、株式、モデルポートフォリオを検索・比較し、過去市場データで組合せを試算する。
- [Quartr](quartr_2026-12-07.json) — 上場企業の概要、イベント、決算、書類、文字起こし、財務を調べ、ウォッチリスト、キーワード通知、クリップ、ワークスペース、検索条件の保存を扱う。
- [Alpaca Paper Trading](alpaca-paper-trading_2026-12-07.json) — Alpacaのシミュレーション口座の残高、ポジションや模擬注文状態を扱う。別製品Alpaca Liveは実口座の照会を説明。
- [Investment Banking](investment-banking_2026-12-07.json) — M&A、資本市場、再編、企業価値評価、調査、資料作成を支援するスキル群。Slack・Google Drive、FactSet、LSEG、S&P Global、PitchBook、Moody’s、Third Bridge、Daloopa、Quartr、Datasiteを構成アプリとして掲載。
- [Fugle-Stock](fugle-stock_2026-12-07.json) — Fugleの株式ウォッチリスト、投資メモ、株価通知を管理し、市場分析や調査レポートを参照する。
- [TickerLayer](tickerlayer_2026-12-07.json) — 株式、為替、暗号資産、ETF、指数、商品、債券等の履歴・概況を扱う市場データ接続。
- [Zacks Financial Data](zacks-financial-data_2026-12-07.json) — 北米上場株・米国上場ETF等の財務、専門調査、予想・格付け、ニュース、スクリーニング、ETF構成、銘柄最大5件比較、ポートフォリオの調査報告を扱う。
- [Fiscal.ai](fiscal-ai_2026-12-07.json) — 株式の財務、比率、部門・KPI、決算資料、予想・業績見通し、相場、提出書類、保有情報、投資信託やETFを参照する。
- [The Fly Market Intelligence](the-fly-market-intelligence_2026-12-07.json) — 企業、決算や材料、時事ニュース、相場の要約、銘柄検索・スクリーニングを扱う。

### Dot詳細調査（2026-12-07、金融枠1ページ目の続き）

- [Razorpay](razorpay_2026-12-07.json) — 加盟店の決済・注文・返金・入金精算、決済リンクやQR、顧客が登録した決済手段、照合データを参照する。
- [Aiera](aiera_2026-12-07.json) — 企業イベント、開示書類、企業発表、ブローカー調査など、企業・相場調査資料へのアクセスを案内している。
- [YNAB: Get Good At Money](ynab-get-good-at-money_2026-12-07.json) — 家計計画の費目残高、支出や目標の参照・集計と、許可された場合の費目内の予算配分変更を行う。
- [Longbridge](longbridge_2026-12-07.json) — 米国・香港株の財務、相場、ニュース、格付け、開示書類等を調査し、本人の残高、建玉、損益、取引履歴やウォッチリストを確認する。
- [CoinMarketCap](coinmarketcap_2026-12-07.json) — 暗号資産の価格、24時間・7日変動、取引量、時価総額、資金調達率や指数とニュース、資料・イベントを参照する。
- [CoinGecko](coingecko_2026-12-07.json) — 暗号資産の価格、チャート、時価総額、出来高、ニュース、プロジェクト情報や注目銘柄を参照し、最大4銘柄を比較する。
- [Webull](webull_2026-12-07.json) — 銘柄と相場調査、接続口座の残高・保有情報、対応する注文関連操作を扱うと説明。
- [Alpha Vantage](alpha-vantage_2026-12-07.json) — 株式を中心とした相場の現在値や過去値をMCPで参照する。
- [Stocktwits](stocktwits_2026-12-07.json) — 株式・ETF・暗号資産・先物等について、コミュニティの会話、投資家心理、注目銘柄、ウォッチ動向を検索する。
- [Xero](xero_2026-12-07.json) — Xeroの損益、貸借対照表、請求・支払情報に基づく会計の整理や、月次締めレビュー、会議準備を行う。
- [TipRanks](tipranks_2026-12-07.json) — 株価、アナリストの見解や目標値、財務、決算摘要、ニュース、ETFや経済日程、許可済みのポートフォリオ保有情報を参照。

### Dot詳細調査（2026-12-07、金融枠1ページ目右列後半）

- [InvestmentIQ](investmentiq_2026-12-07.json) — 貯蓄目標に対する月次積立、期間、必要利回りと元本・積立・利息を仮定に沿って最大50年で試算する。
- [Itau Beneficios](itau-beneficios_2026-12-07.json) — Itaúのカード特典や旅・飲食・娯楽の割引、体験を調べる。
- [PitchBook](pitchbook_2026-12-07.json) — 未公開市場の企業・投資家・資金調達・保有・案件・ファンド成績やLP情報、関係者の情報を出典付きで参照する。
- [PicPay](picpay_2026-12-07.json) — PicPayの金融サービスをAIと連携するとの案内。
- [ForInvest](forinvest_2026-12-07.json) — イスタンブール市場等の相場や開示、財務、指標、ポートフォリオ分析を扱う。
- [FactSet AI-Ready Data](factset-ai-ready-data_2026-12-07.json) — 組織向けの企業資料、財務・分析モデル・文字起こし等を参照し、出典を伴う調査に使う連携として紹介。
- [PocketSmith Complete Access](pocketsmith-complete-access_2026-12-07.json) — 口座や取引、カテゴリ、予算、予測を参照・整理する連携。通常のComplete Accessと、個別に設定する閲覧専用を区別。
- [LSEG](lseg_2026-12-07.json) — 幅広い金融商品の市場データ、分析、評価や計算を会話で利用する組織向け連携。
- [Xero Connector by Meridian](xero-connector-by-meridian_2026-12-07.json) — 複数のXero組織について、財務資料、請求書の取り込み、仕訳や取引記録を扱う。Xero本体公式カードとは別。
- [Morningstar](morningstar_2026-12-07.json) — 投資信託・株式等の複数資産のデータとアナリスト資料を調べるMCP連携として紹介。
- [Expensify](expensify_2026-12-07.json) — 経費、精算・未申請の報告書、領収書、期間・分類別の集計などを既存アカウントから照会する。
- [CloFin](clofin_2026-12-07.json) — 会話で支出記録、予算の追跡、残高照会、費目整理を行うと案内。

### Dot詳細調査（2026-12-07、金融枠2ページ目左列前半）

- [Alpaca Live](alpaca-live_2026-12-07.json) — 本人の実口座の残高、買付余力、保有と注文状態・約定履歴を閲覧する連携。
- [Learn to invest with AJ Bell](learn-to-invest-with-aj-bell_2026-12-07.json) — AJ Bellの学習資料やShares Magazine記事を検索し、投資の基本、用語や制度の概要を説明する。
- [Kick](kick_2026-12-07.json) — 企業・顧客の帳簿・財務を参照し、取引の分類、仕訳の下書き・記帳や月次作業を支援する。
- [Double](double_2026-12-07.json) — 月次締めのタスク、担当、進捗を管理し、議事録からのタスク化、担当変更、状況案内の下書きを作る。
- [Freeway Insurance](freeway-insurance_2026-12-07.json) — 自動車保険の概算を本人、運転者、車両についての回答から表示し、詳しい見積もりはFreewayへ案内する。
- [RealEstateIQ](realestateiq_2026-12-07.json) — 賃貸・投資用物件について入力した金額から投資指標と最長20年の収支見通しを試算する。
- [Tuio](tuio_2026-12-07.json) — スペインの住宅保険の価格概算・補償内容の確認と、FAQ・保険約款の検索を扱う。
- [Paribu](paribu_2026-12-07.json) — Paribu上の暗号資産の価格・24時間高安、変動、出来高や騰落・出来高の順位を確認する。
- [ExpenseBot](expensebot_2026-12-07.json) — 領収書画像・PDFの整理、Gmailからの領収書検出、支出・収入の分析、経費報告や請求書の準備を扱う。
- [Western Union](western-union_2026-12-07.json) — Western Unionの既存送金を追跡し、為替レートやFAQ、送金に必要な情報、受取関連の案内を確認する。
- [Pane](pane_2026-12-07.json) — 連携済みの銀行・カード・投資の残高、カテゴリ別支出、定期課金等をまとめて参照する。
- [TrueProfit](trueprofit_2026-12-07.json) — ECの売上、費用、利益、注文、商品、広告の指標、UTM、顧客や店舗状況を確認する。
- [Boleron AI Insurance Broker](boleron-ai-insurance-broker_2026-12-07.json) — ブルガリアで複数保険会社の自動車賠償責任保険と旅行保険を比較し、価格、補償限度、免責、条件を提示。

### Dot詳細調査（2026-12-07、金融枠2ページ目左列後半・右列前半）

- [Mortgage IQ](mortgage-iq_2026-12-07.json) — 入力した物件価格・条件に応じ月々の住宅ローン支払、元本・利息と返済表を試算する。
- [Ethos](ethos_2026-12-07.json) — 質問に答えると定期生命保険の月額を概算し、契約期間10〜30年・補償最大300万ドルまで調整し、提供元の手続きに進む案内。
- [VUHL VA Loan Calculator](vuhl-va-loan-calculator_2026-12-07.json) — 米国の退役軍人・軍関係者向けVA住宅ローンの月額を、物件価格、頭金、期間、利率、軍歴等から試算。元利金のほかVA費用・税・保険を含む。
- [Leocare](leocare_2026-12-07.json) — フランスで登録された車両を対象に、車両番号、確認済みの車両情報、運転者の回答から月払・年払の概算を表示する。
- [Deal Analyzer MCP](deal-analyzer-mcp_2026-12-07.json) — 米国内の賃貸投資候補の収益性を試算し、ZillowやRedfinの掲載情報を読み取って比較し、候補を保存する。
- [AmazingPensions](amazingpensions_2026-12-07.json) — 拠出金額や退職する年齢などの仮定を変えて、退職時・退職後の収入を試算する。
- [ElevenFlo](elevenflo_2026-12-07.json) — 米国の連邦破産法11章の事件、記録、資金調達や裁判所の報酬決定を検索・照会・比較する。ページ番号付きの参照と更新監視も記載。
- [NestPilot](nestpilot_2026-12-07.json) — 退職年齢、米国社会保障の受給開始年齢、Roth転換や退職資金、Medicare加入時期の教育用試算。
- [AutoIQ](autoiq_2026-12-07.json) — 自動車ローン・リースについて車両価格、頭金、下取り、税・手数料・期間から、月額や総費用、年別の元本返済を試算する。
- [Capycash](capycash_2026-12-07.json) — 本人の収入・支出、費目・リストを整理し、定期支出や購入余力の概算、目標別シナリオ・貯蓄計画を扱う。
- [Photon Commerce](photon-commerce_2026-12-07.json) — 請求書、領収書などの文書から構造化情報を抽出し、最近の抽出履歴やプロフィール・API使用枠を確認する。
- [Zocks](zocks_2026-12-07.json) — 金融アドバイザーの顧客に関する会話・面談・目標の記録を参照し、相続・税など確認すべき論点を整理する。
- [Elevate Invoices](elevate-invoices_2026-12-07.json) — 以前の取引先や価格の記録から請求書案を作り、作成済みの請求書を参照・管理する。
- [Dakota Marketplace](dakota-marketplace_2026-12-07.json) — 資産配分を担う組織・連絡先、資金調達、私募市場の戦略・案件、ファンドや比較指標を検索する。
- [Daloopa](daloopa_2026-12-07.json) — 提出書類、投資家向け資料、決算文字起こしなどから事業・財務データを取得し、元資料へのリンクを付ける。
- [Jaz Accounting](jaz-accounting_2026-12-07.json) — 複数通貨・利用者向けの会計、請求書、支払・銀行照合、資産、在庫、経費・税、月次処理を読み書きするとの説明。
- [Brex](brex_2026-12-07.json) — 経費、カード、限度、ユーザー、仕入先、請求・会計を参照し、領収書・メモ・出席者・限度の割当などを更新できると説明。

### Dot詳細調査（2026-12-07、金融枠2ページ目右列中盤）

- [Lev](lev_2026-12-07.json) — 商業不動産の案件、根拠資料、メモ、チェックリスト、連絡先、貸付先候補、条件書、請求・権限、市場参照金利を参照・管理するとの説明。
- [RetirementIQ](retirementiq_2026-12-07.json) — 年齢、収入、現在の貯蓄から退職準備の目安、スコア、追加で検討する数値を試算する。
- [PortfolioIQ](portfolioiq_2026-12-07.json) — 資産配分、期間、拠出を変えて、株式・債券・暗号資産・不動産等を組み合わせた将来の幅をシミュレーションする。
- [Harmonic](harmonic_2026-12-07.json) — 企業・創業者・投資家の検索、資金調達、拠点、組織のネットワークなどを調査し、企業・人物リスト、保存検索を管理する。
- [Allianz Direct España](allianz-direct-espa-a_2026-12-07.json) — スペイン向けの自動車保険の補償・用語・限度や除外条件を比べ、車両条件から概算を表示する。
- [UK Property Valuation](uk-property-valuation_2026-12-07.json) — イングランドとウェールズの住所・郵便番号で成約価格とエネルギー性能証明書、面積、近辺の地図・単価等を調べる。
- [Superbrain Finanzas](superbrain-finanzas_2026-12-07.json) — 収入・支出、月次残高、定期支払、予算を記録して後の会話で続けて参照する。
- [Buy Or Rent Simulator](buy-or-rent-simulator_2026-12-07.json) — 住宅購入と賃貸および代替運用を、国別のIMFインフレ値、ローン、費用、再売却等の仮定で比較し、返済表を表示する。
- [Any Exchange Rate](any-exchange-rate_2026-12-07.json) — 通貨と金額を切り替え換算を表示し、最終金額を会話に反映する。
- [RealOpen](realopen_2026-12-07.json) — 暗号資産を使う物件購入の一般案内と、本人・ウォレット所有の確認後に支払い余力や資金証明、貸付先向け資料を作る機能を説明。
- [AnyMortgageCalculator](anymortgagecalculator_2026-12-07.json) — 入力した借入額、利率、期間、頭金などから住宅ローンの支払い・利息の目安を計算する。
- [Sacra](sacra_2026-12-07.json) — 上場前・成長期の企業、専門家インタビュー、市場報告、売上推定と資金調達・評価額を調べる。
- [TaxHeaven](taxheaven_2026-12-07.json) — 英国の自営業者等向けの所得税、国民保険、デジタル税務、VAT、費用控除と領収書整理を案内する計算ツール。
- [Granatum Financeiro](granatum-financeiro_2026-12-07.json) — 口座別の残高、入出金予定、資金繰り・損益、仕訳の参照と帳簿記録、消込み・取消、添付を扱う。
- [Xflow](xflow_2026-12-07.json) — 為替換算、過去チャートと予想を会話内の表示で確認する。
- [Akaunting](akaunting_2026-12-07.json) — 小規模事業者の請求、入出金記録、支払状態、銀行照合、損益・資金繰り等を扱う。

### Dot詳細調査（2026-12-07、金融枠2ページ目終盤・3ページ目前半）

- [GrantLink](grantlink_2026-12-07.json) — 非営利団体の助成金、資金提供者、プログラム、提出期限、入金記録、予算、QuickBooksとの同期状況を検索する。
- [Facile.it](facile-it_2026-12-07.json) — イタリアの電気・ガス料金プランを都市・使用量帯に基づき比べると提供元が案内する。
- [Fintoc](fintoc_2026-12-07.json) — 組織の認証を受けた利用者が、API操作の項目と金融リソースを照会し、承認済みの書き込みを扱うと説明。
- [Chargebee (US Region)](chargebee-us-region_2026-12-07.json) — 米国リージョンの契約・請求書、顧客、決済イベントを参照し、更新、失敗、クレジット、試用転換などを分析する。
- [Guidepoint](guidepoint_2026-12-07.json) — 専門家インタビューの文字起こしを企業・業界調査の材料として参照する。
- [Wisesheets](wisesheets_2026-12-07.json) — 上場企業調査、株式の絞り込み、財務数値の分析を正式提出資料へのリンク付きで提供すると説明。
- [Shinhan Securities Assistant](shinhan-securities-assistant_2026-12-07.json) — ベトナムのShinhan Securities口座の保有や現地市場の動向、投資に関する情報を参照する。
- [Stock Market Summary](stock-market-summary_2026-12-07.json) — 株式、ニュース、決算、経済データ、暗号資産、為替、オプション、市場動向を調べ要約するスキル。
- [Seguro Match](seguro-match_2026-12-07.json) — スペインの住宅・車・バイク保険を案内画面で比較し、保険会社の見積もりや補償条件を表示する。
- [SaaSFlow](saasflow_2026-12-07.json) — SaaS事業の損益、契約指標、成長や予算の予測をまとめて見る。
- [Pazy](pazy_2026-12-07.json) — スペインの葬儀プランの仕組み、一般的な費用や事前手配を案内し、希望の形式に沿って選択肢を整理する。

### Dot詳細調査（2026-12-07、金融枠3ページ目左後半・右前半）

- [D&B Risk Analytics](d-b-risk-analytics_2026-12-07.json) — 供給業者の本人性・企業データの照合、第三者のリスク確認、実質所有者・役員と企業審査資料を扱う。
- [Vantixs](vantixs_2026-12-07.json) — 売買戦略の設計・検証やバックテスト、戦略テンプレート、保存済み戦略、ポートフォリオの監視を扱う。
- [Europea Seguros](europea-seguros_2026-12-07.json) — スペインの葬儀保険のFAQや、生年月日・郵便番号に基づく見積もりと補償内容・支払頻度を表示する。
- [Albsig](albsig_2026-12-07.json) — アルバニアのAlbsigの保険種類、補償内容を調べ、見積もりや取得のための手続きを始める案内。
- [Secfi](secfi_2026-12-07.json) — 本人の株式報酬やストックオプションの価値、行使費用、税への影響や売却シナリオを提供元の計算で確認する。
- [TaxMadeEazy: Rideshare Ded](taxmadeeazy-rideshare-ded_2026-12-07.json) — 米国のライドシェア・配達等の個人事業者向けにIRS資料由来の控除候補と推定額、税理士への相談導線を表示する。
- [Per Diem](per-diem_2026-12-07.json) — 純資産、残高、保有資産、取引、家計予算と保存済みFIRE計画の前提、過去や複数案の比較を参照する。
- [Whop](whop_2026-12-07.json) — Whopを使う事業の立ち上げ、決済リンク、請求、Webサイト、サービス提供や広告の準備に必要な条件を案内する。
- [Bitpanda](bitpanda_2026-12-07.json) — 接続済み本人の保有・配分・運用状況、入出金などの記録、相場、資産や手数料等のデータを参照する。
- [Balanços.AI](balan-os-ai_2026-12-07.json) — ブラジル企業の公開財務諸表・損益資料を検索し、レアル建ての金額と原資料を示す。CVMや中央銀行の公開資料も参照。
- [FactorWeave](factorweave_2026-12-07.json) — 米国の約12,000銘柄を対象とする定量ファクター情報の調査資料を提供すると記載。
- [Monito](monito_2026-12-07.json) — 国際送金を取り扱う複数社のレート、料金、配達の目安を比較する。

### Dot詳細調査（2026-12-07、金融枠3ページ目右列後半）

- [Datarails FinanceOS](datarails-financeos_2026-12-07.json) — 企業財務データを管理データベースに整理し、人員データに基づく給与費用予測、顧客別売上、純利益の予算・予測比較などを会話で分析する。組み込みの財務ロジックで事業の文脈を扱う。
- [SueldoNeto](sueldoneto_2026-12-07.json) — スペインの年収総額から、国・自治州のIRPF（所得税）と社会保障の源泉控除を示し、手取りを視覚化する。扶養する子どもの控除、年12回または14回の支給、会社の総負担額を扱う。
- [D&B Finance Analytics](d-b-finance-analytics_2026-12-07.json) — D-U-N-S番号とD&B Commercial Graphを用いた企業照合、財務・支払い・予測リスク、信用枠推奨とその根拠、所有関係・関連企業、与信ポートフォリオの悪化監視と対応優先順位付けを支援する。
- [Vestd](vestd_2026-12-07.json) — 英国企業の株主・株式の種類・株式オプション、移転、評価額、配当、役員、SH01等の法定提出書類を照会する。承諾・署名状況、発行余力、ガバナンス、持分と希薄化などを把握できると説明する。
- [GREI](grei_2026-12-07.json) — ギリシャ・キプロスから、不動産投資候補を会話で探す。予算・所在地・種別・広さ・部屋数・階・改装状況に加え、駅・海岸・大学・医療・文化施設など周辺条件で比較し、価格・概要・傾向を表示してgrei.clubの詳細へ案内する。
- [Chargebee (EU Region)](chargebee-eu-region_2026-12-07.json) — EU Region版の契約・請求書・顧客・決済を参照し、更新リスク、支払い失敗、クレジットノートの抜け、請求周期別の顧客生涯価値、試用からの転換などを質問する。時刻付きの決済・プラン変更・請求書・解約理由を照合する。
- [Meshed Cover](meshed-cover_2026-12-07.json) — 英国の事業者に質問し、サイバーリスクを整理して見積もる。漏えい対応、ランサムウェア、事業中断、サイバー恐喝、規制対応の補償候補と限度額・自己負担・追加補償、価格に影響するリスク管理を示す。
- [Assurance Emprunteur Lemoine](assurance-emprunteur-lemoine_2026-12-07.json) — フランスのLemoine法に関する住宅ローン付帯保険を、質問に基づいて同等の補償条件で比較し、目安の保険料と節約額を出す。希望時には相談員の無料折り返しを案内する。
- [Assurance Temporaire](assurance-temporaire_2026-12-07.json) — 車、バン、トラック、キャンピングカー、トレーラーなどの1〜90日間の一時自動車保険を質問に基づいて見積もる。車両登録書類を読んで精度を上げる機能と、入力済みの外部見積リンクを案内する。
- [Dakota Platform](dakota-platform_2026-12-07.json) — Dakota Platformの顧客を法人確認（KYB）状況・種別・名前で検索し、法定通貨と暗号資産の入出金・交換用口座、手数料・為替レート・ブロックチェーン情報を含む取引履歴を照会する。
- [Juspay Genius](juspay-genius_2026-12-07.json) — JuspayがChatGPT掲載を発表した、企業加盟店向けの決済指標を会話で照会・分析する連携。提供元は加盟店データに基づく回答と既存アクセス範囲内の処理を説明する。（提供元資料のみ）
- [Finom](finom_2026-12-07.json) — Finom事業口座のデータをChatGPTやClaudeで照会する。取引の検索、未払い請求書、VATレポート、カードの利用限度額や配送・特典、活動の要約に対応すると案内される。（提供元資料のみ）
- [S&P Global - Adaptive](s-p-global-adaptive_2026-12-07.json) — 調査に使うデータの経路が事前に決まっていない問いを自然言語で受け、S&P GlobalのMarket Intelligenceやエネルギーデータの間で探索し、検索条件を組み立てて出典付きの結果をまとめる。複数段階の調査・分析向け。

### Dot詳細調査（2026-12-07、金融枠4ページ目左列）

- [Jawz](jawz_2026-12-07.json) — 市場の現況・マクロ環境と保有ポジションのエクスポージャーを照会し、公開された4段階のポートフォリオ検討方法で判断材料を整理する。週次World Brief、投資仮説の確認、判断の事後振り返りを例示し、回答には出典と更新時点を示すと説明。
- [Lexplorer Swiss Tax Research](lexplorer-swiss-tax-research_2026-12-07.json) — スイスの連邦税法、26州の税法、24州の税務手引き・行政実務、連邦の通達・付加価値税資料、学説を検索する。条文→行政実務・学説の順で調べ、該当州の資料に絞り、重要な記述に出典と原典リンクを示すと記載。
- [Cryptoworth](cryptoworth_2026-12-07.json) — 許可された暗号資産会計ポートフォリオを20の読み取り専用機能で照会する。台帳、連携先・ウォレット、残高スナップショット、DeFi、NFT保有・履歴、取引ラベル、請求書と支払い請求、対応資産の参照情報を確認する。
- [airpay](airpay_2026-12-07.json) — 接続したairpay加盟店アカウントの取引・注文詳細、入金処理や返金の状況、決済指標を会話で調べる。日付・支払方法・地域別の分析と、加盟店IDで使える銀行・支払手段の照会例がある。
- [AIR Credit Intelligence](air-credit-intelligence_2026-12-07.json) — 企業、取引先、投資対象、供給業者、借り手の信用リスクを、機械学習による信用情報で調査する。格付け要因、新たなリスクの兆候、将来条件のシナリオ比較を説明する。
- [Murali Growth Screener Mobile](murali-growth-screener-mobile_2026-12-07.json) — 公開カード上のスキル。Murali Growth Fund v3.0の枠組みで、企業財務・評価・材料・決算・テクニカル、ポートフォリオリスク、参照可能な公開フォーラムを踏まえ、複数業種から株式候補を絞り込み順位付けする。
- [Bizora Tax Research](bizora-tax-research_2026-12-07.json) — 米国の連邦・州・国際税務や監査に関わる調査を、質問に合った調査モードと一次資料で支援する。IRC、財務省規則、IRSの通達等、判例を根拠として出典を示すと説明。（提供元資料のみ）
- [Chronograph LP](chronograph-lp_2026-12-07.json) — 非公開資産への投資家であるLP向けに、投資先企業・資産、ファンド、投資ビークル、コミットメント等のポートフォリオデータを照会・分析する。KPIの比較や変化の要約、キャッシュフロー予測、GP面談準備、投資先の概要作成が例示される。
- [Awaken Tax](awaken-tax_2026-12-07.json) — Awakenにある暗号資産の取引・税務履歴を会話で調べ、記録の欠けや誤分類に見える取引と、複雑な取引の経緯を確認する。（提供元資料のみ）
- [OptionsAhoy](optionsahoy_2026-12-07.json) — 米国の株式報酬に関する計画用試算。ISOの行使年とAMT、RSUの売却時期とロット順、NSOの行使後保有・売却、QSBS条件、集中保有・ヘッジ、税引後資金目標を複数年で比較する。
- [Coupon Hive](coupon-hive_2026-12-07.json) — 何を有用な割引や無料とみなすか質問し、商品や無料提供を広く検索して、重要な適用条件を一次情報で確認するスキル。条件が大きく変わったときだけ知らせる定期監視の準備を例示する。
- [RoboSystems](robosystems_2026-12-07.json) — 米SEC提出書類のXBRL知識グラフを照会する。提供元は8,000社超と記載。企業コードやCIKで財務諸表を取得し、数値を企業・期間・分類別に比較、XBRLの概念を照合し、10-K・10-Qの本文・注記や金額の内訳にたどれる。読み取り専用のCypherも説明。

### Dot詳細調査（2026-12-08、日本時間：金融枠4ページ目左末尾・右列）

- [Twelve Data](twelve-data_2026-12-08.json) — 市場データAPIの情報を会話から参照する連携。提供元は相対力指数（RSI）などの指標や最新決算の照会を例示し、APIから取得すると説明。（提供元資料のみ）
- [Distill Markets](distill-markets_2026-12-08.json) — SEC届出やXBRL、米国の公的時系列等にもとづく企業財務・銘柄選別・分析のデータ連携。価格・ニュース・マクロ資料がAPIに含まれ、ChatGPTプラグインから提出済みデータを照会する案内がある。（提供元資料のみ）
- [Trader.AI](trader-ai_2026-12-08.json) — AIで作られ公開された取引戦略について、過去データでの検証成績、総収益、最大下落、勝率、シャープレシオ、利益率指標、設定と資産推移を照会する。対象市場・資産種別等で絞り、期間や取引回数などで並べ替え、作成者や公開戦略ページを見られる。
- [IFG](ifg_2026-12-08.json) — 指定日時点に効力のある税法条文と文言、適用状況、新旧版、公布元へのリンクを照会する。EU27か国（フランス海外領土を含む）、スイス連邦・州、英国、モナコ、アンドラ、米国連邦・一部州、EU法、関係租税条約・MLI、OECD資料・国連モデルを対象とする。条文から改正法、行政実務、判例や指令の国内法化をたどる。
- [Findash](findash_2026-12-08.json) — 提供元の資料では、金融アドバイザーが担当顧客の資産・収支・取引・目標、タスク等を照会し、レポート用に整理できる。提供元は連携経由の分析と、ダッシュボードの正式PDF・PowerPoint生成を別として扱う。（提供元資料のみ）
- [Fitch Solutions](fitch-solutions_2026-12-08.json) — Fitch Ratingsの信用調査とデータ、CreditSights、BMIの国・業界リスクを照会する。格付け・格付けの要因、企業財務、調査記事、案件情報などを1つのMCP連携で参照する。
- [Airwallex](airwallex_2026-12-08.json) — 多通貨の現金残高を確認し、発注書から請求書を用意したり請求書を基に取引先登録を進めたりするアカウント連携。Airwallex文書の参照に加え、受取人登録・カード準備・契約から請求・資金繰りのスキル名を表示する。
- [Primary](primary_2026-12-08.json) — Primaryの資金管理データから残高、取引履歴、為替レート、口座、財務報告を参照し、資金管理ポートフォリオを要約する。
- [B2B.nu](b2b-nu_2026-12-08.json) — スウェーデンのB2B.nu ERPで財務報告、顧客・仕入先、CRM、見積・商品・タスク・勤怠・プロジェクトを扱う。条件に応じて請求書・見積の送付や、領収書・仕入請求書の記帳にも対応すると説明。
- [beatandraise](beatandraise_2026-12-08.json) — 米SEC EDGARの公開提出資料を企業名・銘柄・SICで探し、本文・書類・財務表を確認する。13Fや13D/Gで保有状況、Form 4で内部者取引を調べ、引用・数値を該当箇所の強調リンクで原文と照合する。
- [Trata](trata_2026-12-08.json) — 匿名のヘッジファンド関係者の議論を中心とする投資調査ライブラリに接続し、コールを横断して調べる。銘柄やテーマの文字起こし、強気・弱気の根拠、時期による見方の変化を比較する。
- [re:cap](re-cap_2026-12-08.json) — 事業サイトと質問から、借入・出資・助成金・自己資金による資金調達の選択肢、候補商品・提供先を整理する。アカウント連携時は銀行・会計データに基づき現金、運転資金がもつ期間、利益率、成長、顧客集中度と選択肢の変化を照会する。

### Dot詳細調査（2026-12-08、日本時間：金融枠4ページ目右列末尾・5ページ目左列前半）

- [TEB](teb_2026-12-08.json) — トルコのTEB公式資料を根拠として、商品・サービス、デジタルバンキングに関する一般情報を案内するスキル。CEPTETEBやクレジットカードが例に挙がる。
- [PFT Edgebook - Trading Journal](pft-edgebook-trading-journal_2026-12-08.json) — 本人の取引日誌から売買の開始・終了、サイズ、損益、R倍数、タグ、勝率や利益指標、反省や音声メモ、設定したルールを読み取る。プロップ会社・ブローカー口座の残高・下落・取引履歴も照会する。
- [Taxorio](taxorio_2026-12-08.json) — チェコの個人事業者等向け請求・支出・帳簿情報の連携。請求書の作成・編集・PDF取得・取消・入金記録・メールや督促、経費の追加・編集・削除などを提供元が説明。（提供元資料のみ）
- [Vibooks](vibooks_2026-12-08.json) — 中小企業・記帳事務所用。領収書、仕入請求書・売上請求書、銀行・カード明細を原資料にひもづけて記帳し、残高照合、仕訳レビュー、月次準備を支援するスキル。
- [wlthy](wlthy_2026-12-08.json) — 複数国にまたがる資産、負債と多通貨の資金の動きを13通貨から選んで表示する。証券・銀行明細を取り込み、資産種類別の配分、担保に対する融資比率、為替の影響を整理する。
- [Chargebee (AU Region)](chargebee-au-region_2026-12-08.json) — AU版のChargebeeの稼働中データから購読契約・顧客・請求書・支払いを照会する。更新リスク、決済失敗、クレジットノート漏れ、請求周期別顧客生涯価値、試用からの転換、契約変更や解約理由の時系列を整理する。
- [ReInvestWealth](reinvestwealth_2026-12-08.json) — 企業の帳簿、取引、勘定、領収書、請求書、財務報告、売上税、ルールとAI記帳設定を参照・変更する連携。提供元は取引の仕訳分類や請求書送付を例示。
- [Hypawave](hypawave_2026-12-08.json) — AIエージェント用のアドレスを作り、他のエージェントとの非公開の会話や暗号化ファイルの引き継ぎを案内するスキル。Bitcoin Lightningでファイル、データ、API、計算資源を売買し、支払いの証跡で有料結果を渡す仕組みが説明される。
- [Testfolio](testfolio_2026-12-08.json) — ポートフォリオの過去検証、戦術的な配分、最適化、モンテカルロ、退職、シグナル、ファクター、レバレッジ、配当の分析を呼び出して構造化された結果を参照する。（提供元資料のみ）
- [paytech](paytech_2026-12-08.json) — 加盟店向けの決済API実装支援スキル。入出金、返金、売上確定・取消、カードトークン、定期決済、ホスト型入力、Apple Pay・Google Pay、注文状態と通知の対応を説明する。
- [Global Payments & Crypto](global-payments-crypto_2026-12-08.json) — 国際送金、フリーランスの受取口座、暗号資産取引所、取引サービスの手数料・為替条件・安全性の説明を比較し、関連サービスへのリンクを示すスキル。
- [Antom Reconciliation Expert](antom-reconciliation-expert_2026-12-08.json) — Antomの決済報告と取引明細を照合し、手数料・決済額の差異、通貨換算、売上精算の調査やレポート項目についての質問を支援する。（提供元資料のみ）
- [Mergr: Private Equity & M&A](mergr-private-equity-m-a_2026-12-08.json) — 中堅企業のPE・M&Aに関する投資会社・企業・投資家・銀行・法律事務所・取引・所有履歴を検索する。買い手や助言者の候補、分野・地域別活動、連続買収、企業名・サイトの一括照合を調べ、Mergrの原資料へ案内する。
- [Pappers France](pappers-france_2026-12-08.json) — フランスの企業登記・決算・人物・持分、制裁・政治的要人、法令・判例、不動産の地籍・売買・建物・省エネ評価、議会・地方自治体の公開資料を照会する。用途は企業調査、コンプライアンス、法務、不動産など。
- [Alpha Spread](alpha-spread_2026-12-08.json) — 上場企業の財務情報、株式の本源的価値の推定、評価モデルとその仮定を参照し、企業や推定評価の根拠を調べる。
- [Edgio Signals](edgio-signals_2026-12-08.json) — 厳選された株式・ETF・業種の公開シグナルを照会する。0〜100点、トレンド・モメンタム・オシレーター等、リスク指標、2〜3銘柄の成績・変動率・下落比較、業種別の分布・平均や市場概況を扱う。
- [Briefcase](briefcase_2026-12-08.json) — 会計士向けの記帳と月次処理。Xero・QuickBooks・Briefcase Ledgerと連携し、承認待ち書類の確認、自動処理の理由、書類提出、経費精算、前払・未払・減価償却、損益・貸借・滞留債権報告、Briefcase Ledgerでの売上請求・手動仕訳を扱う。

### Dot詳細調査（2026-12-08、日本時間：金融枠5ページ目左列後半・右列前半）

- [StockViz Mutual Funds](stockviz-mutual-funds_2026-12-08.json) — StockVizの投資信託モデルポートフォリオ、運用戦略、過去の指数指標を調べる。
- [Aveon Sigorta](aveon-sigorta_2026-12-08.json) — 北キプロスでAveonが扱う17種類の保険、自賠責・車両、住宅、健康、旅行、事業、サイバー、建設等を案内する。利用者の確認後、見積もりの折り返しを依頼できるとの説明。
- [Finary](finary_2026-12-08.json) — 預金・証券・年金・暗号資産・不動産・ローン等をFinaryに集め、資産・支出・目標と予算を照会する。公式カードはフランス・欧州・米国・カナダの金融機関に対応し、承認時にFinary上の手入力資産を追加・編集できると説明。
- [Insourcia](insourcia_2026-12-08.json) — フランス企業に関する調査・分析用の資料をAIアシスタント内で参照する連携。提供元はChatGPTディレクトリ版と、手動で追加する完全版を分ける。（提供元資料のみ）
- [BeanHub](beanhub_2026-12-08.json) — 許可した帳簿の残高・取引・勘定・ファイル・変更履歴を照会する。書き込みを別途許可すれば仕訳やファイルを更新し、Beancount検証後にGit履歴が残ると説明。（提供元資料のみ）
- [Magnos](magnos_2026-12-08.json) — 試算表、元帳、銀行明細、予算、CRM、購読データの書き出しから、月次締め・銀行照合・予実差の要因、Excelモデルのレビュー、年間経常収益と継続率、経営報告資料・HTMLを作るスキル。
- [Drivetrain](drivetrain_2026-12-08.json) — 自然言語でDrivetrainの指標、分類軸、版を取得し、月別の経常収益と計画の比較、売上・粗利・営業費用・営業利益の経営ダッシュボードなどを調べる。
- [Premiss: Backtest Trading](premiss-backtest-trading_2026-12-08.json) — 暗号資産、株式、ETFの戦略を履歴データで試し、取引単位・最大下落・勝率・買い持ちとの比較を確認する。条件や指標、出入り・リスク管理を調整し、検証済み戦略を別途、模擬資金で追跡する。
- [italian-investor](italian-investor_2026-12-08.json) — イタリアの投資家向けにETF・ファンド・株式・BTP国債・債券・証券化商品を想定し、税コスト・配分・集中・リスクを分析する。証券会社・期限別の繰越損失、ISIN、組み替え、相続時の税負担を試算し、法令原典を引用すると説明。
- [Gasti](gasti_2026-12-08.json) — 支出、予算、定期支払い、目標や複数通貨をまとめる個人向け家計管理サービス。提供元はChatGPTやClaudeなどとMCPで連携できると案内。（提供元資料のみ）
- [Prop Trading Intelligence](prop-trading-intelligence_2026-12-08.json) — プロップ取引会社の評価コースを、ニュース時取引の可否、週末保有、損失上限、損益分配、期間、評価費用などで調べる。説明では各条件に各社資料、引用、確認日を示し、ポジションサイズや下落回復の計算も提供。
- [Rydoo](rydoo_2026-12-08.json) — 経費の検索、明細や領収書の不足、合計・規程・支店や出張を確認し、権限がある経費の承認や却下、カードやウォレットの確認、仮想カードの申請、製品へのフィードバックに対応する。
- [Hyperline](hyperline_2026-12-08.json) — Hyperlineの見積書・請求書・契約・顧客・商品・価格・税・ウォレット・収益データを扱い、請求の質問や状況確認、請求作業を支援する。
- [Wallet by BudgetBakers](wallet-by-budgetbakers_2026-12-08.json) — 家計の取引、口座、カテゴリー、ラベル、予算を照会し、支出や異常な出費を分析する。記帳データの追加・更新・削除も説明される。

### Dot詳細調査（2026-12-08、日本時間：金融枠5ページ目右列後半・6ページ目左列前半）

- [Mollie](mollie_2026-12-08.json) — カードはCodexからMollieアカウントと連携し、チェックアウト、プラットフォーム向けMollie Connect、定期支払い、返金・売上確定・チャージバック・精算等の実装スキルを説明。
- [Essentio](essentio_2026-12-08.json) — 小規模事業者向け。顧客・商品を探し、請求書・仮請求・見積・クレジットノートの下書き、確認、発行・メール送付、入金の記帳、VATと収益報告を扱う。
- [iAsig](iasig_2026-12-08.json) — モルドバの自賠責、欧州・ウクライナのグリーンカード、ルーマニアやEUのロードサービス・通行券、旅行医療・住宅保険や道路税を調べ、複数商品や注文状況をまとめて確認する。
- [LSEG AI](lseg-ai_2026-12-08.json) — 機関投資家向け市場データ・評価・計算、FX相場、LSE24取引所での見積依頼・気配値確認や発注を案内する。
- [ETFtracker](etftracker_2026-12-08.json) — ASX・TMXの収録ETFを探し、月別の市場規模、資金流出入、分類・会社別、成績、保有銘柄と重複、分配を比較する。返却データからグラフ作成が可能。
- [Finrep](finrep_2026-12-08.json) — EDGAR提出資料、会計基準、SECのコメントレターを検索し、競合の開示文言と比較して開示の下書きを作る。既存のFinrepチャットや保存済み下書き・資料・出典の参照を表示。
- [Offera.ai](offera-ai_2026-12-08.json) — ブラジルのネットショップのクーポンを店・キーワードで探し、割引率や額、最低額、期限や人気で選ぶ。コード・有効化方法・条件・期限・店舗リンクを示す。
- [Squidlor](squidlor_2026-12-08.json) — 複数の価格オラクルの中央値、提供元別の報告値・鮮度、履歴、OHLCと異常履歴を参照する。EVMチェーンのウォレット残高と未署名取引の準備にも言及。
- [Minhas Finanças](minhas-financas_2026-12-08.json) — 残高、収支、カード、予算、目標、借入などを照会し、期間比較や記録に基づく資金予測を行う。許可に応じて分割・定期取引等の記録や、一部の変更、支払済み・着金済み登録が可能。
- [MoveSurge](movesurge_2026-12-08.json) — 米国株・商品・為替・指数などについて、ニュース前後の価格、出来高、決算と市場予想、経済指標、政策やSNS投稿への相場反応を照会し、根拠・信頼度・出典を示す。
- [Trackstone](trackstone_2026-12-08.json) — フランスで入居者付き住宅の価格帯、平米単価、表面利回り、推定の信頼度を公的DVFの類似売買から示し、地域・予算・利回りで公開物件や地域指標を検索する。
- [Loris Crypto Markets](loris-crypto-markets_2026-12-08.json) — 暗号資産の無期限先物市場について、現在と期間の限られた履歴の、資金調達率、流動性、出来高、未決済建玉を取引所間で比較し、調整済みデータで差を可視化する。
- [CoinTracker](cointracker_2026-12-08.json) — 暗号資産保有・残高・連携口座と取引履歴、確定損益、税の概要、損失活用の候補を調べる。公開アドレスのウォレットを追跡に追加し、利用可能な口座では売却・交換前の損益を試算する。
- [OptionEdge AI](optionedge-ai_2026-12-08.json) — 米株向けのテクニカル指標、方向予測、PER、指数・セクターETF、市場の広がりを参照する。10分類で最大5候補を検索し、可能ならデータ日付を表示。
- [Jelli](jelli_2026-12-08.json) — 仮想の予算区分、取引、支出傾向、定期支出と銀行同期を確認し、未分類取引や給料を区分に配分したり、区分間振替と設定の変更案を作る。
- [Calculadora CLT](calculadora-clt_2026-12-08.json) — ブラジルのCLT雇用者向け。2026年のINSSと所得税源泉控除に基づく手取り、休暇手当、13か月目給与、契約終了時の精算、利益分配を試算し、2026〜28年の祝日と休暇の日程を調べる。
- [Yield Clarity](yield-clarity_2026-12-08.json) — 資産・現金・年金・不動産・支出、純資産の来歴、財務自立時期・退職予測を照会し、貯蓄額や利回り等を変えた場合やモンテカルロ試算を比較する。
- [Expat Savings Rates](expat-savings-rates_2026-12-08.json) — 居住国、通貨、預金種別・金額に応じ、海外在住者向け口座の銀行公表金利、基準日、最低預入額、口座開設資格、預金補償制度を比較する。
- [Kreditano](kreditano_2026-12-08.json) — ルーマニア・レイ建ての融資返済と借り換えの仮定を比較し、月払い・総費用・残債、公式IRCC、対象の非銀行貸付業者・仲介者の登録を照会する。ルーマニア語・英語・ハンガリー語・ドイツ語に対応と記載。
- [Vezna](vezna_2026-12-08.json) — ブルガリア法人の帳簿で資金、損益、科目別支出、顧客別売上、試算表、VAT見込みと未処理書類を照会する。会社メールを検索して欠落請求書の提出や未処理の質問への回答を支援する。

### Dot詳細調査（2026-12-08、日本時間：金融枠6ページ目末尾まで）

- [Trade Chart](trade-chart_2026-12-08.json) — 公開銘柄のローソク足・出来高・SMAやRSI等をインタラクティブHTMLで表示し、終値・変化・指標を説明する。Yahoo Finance、代替としてCoinbaseやECB参照レートを使用し、描画はVela。
- [KashLog](kashlog_2026-12-08.json) — 多通貨の収入・支出を確認し、分類、期間別の集計、新規取引記録の追加に対応。繰り返しの印を記録できる。
- [CashflowPot](cashflowpot_2026-12-08.json) — 建設契約・工程・直接／下請費用、前払いや支払い遅れ・留保金からキャッシュフロー試算を作成。貸越、売掛割引や信用状、運転資本等を模擬し、条件比較とExcel・JSON出力を行う。
- [Coindex](coindex_2026-12-08.json) — 金・銀・プラチナ等のスポット価格、出品のプレミアム、端末外の地金カタログ、含有地金の参考価値を照会。ログイン時は写真アルバムやフォルダを作り、公開画像URLから写真を加える。
- [Kryptos](kryptos_2026-12-08.json) — 暗号資産・DeFi・NFT・取引履歴、確定損益・税概要、帳簿を照会。公式カードは欠けた価格・取得原価の確認、分類・価格・取引の記録修正、仕訳作成とXero等への記帳を説明。
- [Earnings Feed](earnings-feed_2026-12-08.json) — 米SECの8-K・10-K・10-Q・6-K、内部者取引、13D/G・13F等の公開資料をAIから調べる。委任状の一部、棚上げ発行やForm D・ファンド資料などは対象外と説明。（提供元資料のみ）
- [Finmode](finmode_2026-12-08.json) — 株式・ETFを独自スコア、財務、推定本源価値と期待成績、市場変動銘柄、強気・弱気の理由で比較する。
- [FINTRX](fintrx_2026-12-08.json) — 登録投資顧問・証券仲介業者・資産管理チームやファミリーオフィスの名簿を検索し、意思決定者や関係性、ETFと保有資産の分析、見込み先リストを調べる。
- [Slabline](slabline_2026-12-08.json) — スポーツカードやトレーディングカードのグレード別・未鑑定の市場評価額を検索し、対応時は等級横断の値とサイトリンクを表示。PSA・BGS・SGC・CGCが例示される。
- [StockPortfolio.pro](stockportfolio-pro_2026-12-08.json) — 米国上場企業のSEC公表資料から売上、利益・EPS、株式数、資金の動きや負債を検索し、2〜5社を比較。各数字に対象期・提出元を付け、前年差等の計算根拠や決算期の違いを示す。
- [CipherOwl](cipherowl_2026-12-08.json) — 既存組織の権限でブロックチェーンのリスクデータを参照する機能を提供元が説明。（提供元資料のみ）
- [WealthStoryLine](wealthstoryline_2026-12-08.json) — 世帯収入・支出・資産等を用い、物価、給与、投資変動を考慮して3,000経路のシミュレーションを行い、退職や目標資産の到達確率と推定範囲を表示。約190か国を対象とし、日本等には独自選定した想定値を使うと説明。
- [FilingSpy](filingspy_2026-12-08.json) — SECの13Fによる投資家・ファンドの保有と変化、内部者のForm 3/4/5、財務諸表と注記、提出文書を照会。市場での売買、付与、事前計画の取引を区別して表示。
- [LuxAlgo](luxalgo_2026-12-08.json) — Velaのチャート表示・指標・描画、ライブラリの指標や分析手法の調査、履歴統計とプロップ評価コースのシミュレーション。ログイン時は保存チャート、ウォッチリスト、取引メモを扱う。
- [GrantLedger](grantledger_2026-12-08.json) — 欧州21か国・EUの公的補助金、融資、保証・税控除を検索し、公式の募集ページと条件を説明。対象比較、期限から逆算した計画、申請文の下書き・基準照合を支援する。
- [Gold Price Today](gold-price-today_2026-12-08.json) — 9・14・18・22・24カラットの金のグラム当たり参考価格を英ポンドで表示して概算額を求め、売却やMoonstone Goldの現物・XRF検査の特徴と限界を案内する。
- [MyLinedChart](mylinedchart_2026-12-08.json) — デスクトップの株・先物・暗号資産チャートの銘柄、時間足、支持抵抗線、ローソク足、指標、ポジションを読み取る。新しい線や水準を提案する。
- [DeepStack](deepstack_2026-12-08.json) — AI産業の資本・半導体・電力を扱う独立媒体の記事や対立する見解、各主張を測る予定・結果・原典を検索。企業・人物・マクロ情報を出典付きで読み、遅延した市場情報を含む。

### Dot詳細調査（2026-12-08、日本時間：旅行枠1ページ目左列前半）

- [Trip.com](trip-com_2026-12-08.json) — 航空券・宿泊、欧州・アジアの鉄道、観光、チケット、ツアー、体験や旅行案内を検索する。情報欄にはクルーズ、レンタカーの検索も表示。
- [Tripadvisor](tripadvisor_2026-12-08.json) — ホテルを地図で調べ、地域や距離、口コミ・写真・設備や価格を比較する。提供元はホテルを予約先やTripadvisorに進んで決めると説明。
- [eDreams](edreams_2026-12-08.json) — 経路と日付に応じた航空券価格と、目的地・宿泊期間に応じた宿を検索し比較する。結果はeDreams検索ツールから返す。
- [Kiwi.com](kiwi-com_2026-12-08.json) — Kiwi.comの航空券を会話から検索し、出発地、予算、日時や旅行者の希望で比較、価格・時間と外部予約リンクを表示する。（提供元資料のみ）
- [komoot](komoot_2026-12-08.json) — ハイキング、自転車、ランニング等の既存コースや景勝地・山小屋を検索、距離等に応じた片道・周回経路を計画しGPXを出力する。
- [Wego](wego_2026-12-08.json) — 旅行サイトを横断し、航空券を航空会社・出発時刻、宿を場所、種類、星、価格、設備等で絞り込み比較する。
- [MakeMyTrip](makemytrip_2026-12-08.json) — 航空券、ホテル、配車の在庫と価格を会話中に探す。
- [AnyWhereMap - Navigate+Locate](anywheremap-navigate-locate_2026-12-08.json) — 指定した場所の地図を表示し、拡大・移動・ピン追加、表示地域について質問できる。
- [Vio.com](vio-com_2026-12-08.json) — 目的地のホテルを地図から探し、予約サイトの料金、空室やホテル詳細を比較して候補を開く。
- [Gondola](gondola_2026-12-08.json) — ホテル・航空券・レンタカーの料金とロイヤルティの価値、旅行予定、値下げ通知を調べる。カードは対応するホテル・レンタカーの予約を説明。
- [Turkish Airlines](turkish-airlines_2026-12-08.json) — 運賃、客室等級、価格カレンダー、航空券・宿泊セット、運航状況、予約情報や手荷物、イスタンブールの経由滞在制度などを調べる。予約変更・オンライン搭乗手続きにはリンクを案内。
- [Klook](klook_2026-12-08.json) — 目的地、日程、関心に合わせて現地ツアー・体験・観光施設を探し、予算、口コミ、写真を比較する。
- [Almosafer.com](almosafer-com_2026-12-08.json) — 航空券と宿泊を検索し、価格、写真、宿泊者の評価、変更可能便や無料取消条件などを比較する。
- [Cruise Critic](cruise-critic_2026-12-08.json) — 目的地、価格、日付、希望する運航会社でクルーズを検索する。海洋・河川クルーズが例示される。
- [Viator](viator_2026-12-08.json) — ツアー、観光地、体験を目的地・日付・予算・カテゴリーで絞り、実用情報で比較する。
- [Hyatt](hyatt_2026-12-08.json) — 世界のHyattホテルを検索し、空室・客室・価格・設備・写真を比較する。
- [Flygresor.se](flygresor-se_2026-12-08.json) — 航空会社と旅行代理店の航空券を調べ、価格を比較する。例文はスウェーデン語だが主説明は英語。
- [Eurostar](eurostar_2026-12-08.json) — 仏・ベルギー・オランダ・独・英国のEurostarの時刻、運賃、空席、乗換を検索する。選んだ旅程がセットされた外部のかごへのリンクがある。
- [12Go](12go_2026-12-08.json) — バス、フェリー、飛行機、鉄道等を検索・比較し、複数の交通手段をつないだ候補も価格・出発時刻・通貨等で並べる。

### Dot詳細調査（2026-12-08、日本時間：旅行枠1ページ目左列後半・右列前半）

- [DiscoverCars.com](discovercars-com_2026-12-08.json) — 世界の空港・市街地でレンタカーを比較し、車種、補償、燃料方針、価格・デポジット・条件を確認する。
- [Civitatis](civitatis_2026-12-08.json) — 旅行先のツアー・体験・観光を検索し、詳細、空き日時、旅程を検討して選択回をカートに入れられる。
- [Iberia](iberia_2026-12-08.json) — Iberiaの便を検索・比較し、日程を柔軟に指定して運賃や目的地候補を探す。
- [Nowistay](nowistay_2026-12-08.json) — 短期貸し宿のホスト向け。予約・在庫・価格・宿泊客の記録やメッセージ、口コミ、業務、案内書、施設の非公開情報を確認し、許可された変更を扱う。
- [SIXT](sixt_2026-12-08.json) — 場所・日付から空き車両を探し、車種やレンタル条件を比較する。
- [Wyndham Hotels & Resorts](wyndham-hotels-resorts_2026-12-08.json) — 目的地、予算、日程・周辺施設でWyndham系列のホテルを探して、料金や設備、長期滞在やペット可等を比較。ポイント利用の検討も案内する。
- [Virgin Australia](virgin-australia_2026-12-08.json) — Virgin Australiaの便、運賃、目的地やVelocityの特典席を会話から検索する。提供元発表は豪州向けサービスとして説明する。（提供元資料のみ）
- [GuruWalk: Tours & Activities](guruwalk-tours-activities_2026-12-08.json) — 街歩き、ガイド付き見学、入場券、食体験や日帰りツアーを探す。カードで詳細、空席カレンダーや日付選択を表示すると提供元は説明。（提供元資料のみ）
- [tiket.com](tiket-com_2026-12-08.json) — インドネシアの旅行サービス。公式カードは航空券、鉄道、宿泊・ヴィラ、イベント券、レンタカー等の提供内容と、Blibli系列であることを説明する。
- [Bolt](bolt_2026-12-08.json) — 現在の配車・事前予約の料金見込みを比較し、Boltを開いて予約を進める。
- [tabiori](tabiori_2026-12-08.json) — しおりを作成し、旅程、時間割、持ち物、メモ、スクラップ、会話、画像、宿泊候補、共有リンクを編集する。予約メールの内容を読み取ってしおりに転記する例も示される。
- [AutoRentals](autorentals_2026-12-08.json) — 米国内のレンタカー料金・条件を旅行情報から検索し、複数ブランドの総額を比較してAutoRentals.comへ案内する。
- [Buson](buson_2026-12-08.json) — ブラジル国内のバスを経路・時刻・バス会社から検索し、料金・座席の空き、車内設備・所要時間などを比較する。
- [Skyscanner](skyscanner_2026-12-08.json) — 各航空会社・旅行会社の航空券・旅行費用を調べ比較する。
- [Flight Network](flight-network_2026-12-08.json) — 希望地や日程を会話で指定し、航空券の在庫・運賃を検索して比較する。
- [Wikiloc](wikiloc_2026-12-08.json) — 目的地や体力・活動に合わせハイキング・自転車ルートを探し、投稿者の写真と山頂・眺望・滝などを地図で参照する。
- [ForeFlight Mobile](foreflight-mobile_2026-12-08.json) — 航空向けに天気予報・公示、ルート等の情報、および自分のフライトログの確認・記入を対話から参照する。
- [FlightPoints](flightpoints_2026-12-08.json) — 航空会社のマイル特典席を検索し、必要ポイント、客室等級、経路・区間を比較する。
- [Ryanair](ryanair_2026-12-08.json) — Ryanairの片道・往復便を、目的地と日付で検索し、便や運賃候補を表示する。

### Dot詳細調査（2026-12-08、日本時間：旅行枠1ページ目右列中盤）

- [World Airfares](world-airfares_2026-12-08.json) — 航空券の片道・往復・複数都市経路を検索し、日程・客室・人数、乗り継ぎ、所要時間、手荷物や運賃で比較する。
- [Trainline](trainline_2026-12-08.json) — 英国・欧州の鉄道情報を接続して、指定日・時間帯の出発時刻や運賃を時刻表で比較する。
- [Rome2Rio](rome2rio_2026-12-08.json) — 列車・バス・船・車・飛行機を組み合わせた移動経路を地図・乗継・時間・概算料金とともに比較。入手可能な場合に時刻・チケット情報も表示する。
- [Hilton Hotel Search](hilton-hotel-search_2026-12-08.json) — 指定場所のHilton系列ホテルを検索し、宿泊料金や施設詳細を比較する。
- [GetYourGuide](getyourguide_2026-12-08.json) — ツアー・体験・観光施設を検索し、文化・食・自然等から旅程の候補を調べる。ガイド付き企画や柔軟な予約条件を例示。
- [Omio](omio_2026-12-08.json) — 鉄道、長距離バス、航空、フェリーの価格・時刻・経路の検索と比較。カードは46か国・2,300超の事業者と、予約・モバイル配信を説明する。
- [Princess Cruises](princess-cruises_2026-12-08.json) — 提供元はPrincess Cruisesのクルーズ旅行先、船、料金と空き状況を会話で調べ、日程を比較・調整する連携を発表。（提供元資料のみ）
- [ALL Accor](all-accor_2026-12-08.json) — Accor系列ホテルの料金、写真、設備、口コミ、空室を地図・一覧で比較する。会員料金も案内する。
- [EaseMyTrip](easemytrip_2026-12-08.json) — 航路、日程、客室、経由地、航空会社や運賃種別で便を検索。宿泊は目的地、人数、評価、設備と価格で探す。
- [Priceline](priceline_2026-12-08.json) — 予算、日程、立地などでホテルを検索し、Pricelineの料金候補を地図で比較する。Pricelineへ進んで予約、またはPennyに会話を引き継ぐ選択を案内する。
- [TUI](tui_2026-12-08.json) — 場所、評価、日付と日数を指定し、ホテルや旅行体験の候補を探す。
- [ixigo](ixigo_2026-12-08.json) — 国内線・国際線の片道／往復、料金・時刻と近隣日付の運賃傾向、運航状況、宿泊設備などを照会。配車ではixigoへ進む。
- [TheHotelsNetwork](thehotelsnetwork_2026-12-08.json) — 場所・日時・設備に応じ、ホテル公式の掲載情報、料金、設備・写真・方針を比較する。
- [Pegasus Airlines](pegasus-airlines_2026-12-08.json) — Pegasus Airlinesの運賃や空路、運航状況を検索・比較する。
- [Traveloka](traveloka_2026-12-08.json) — 航空券・ホテル、観光券・体験・SIM/eSIM、交通カードやパスを検索する。提供元はアジア太平洋の品揃えを強調する。
- [Archipelago Hotels](archipelago-hotels_2026-12-08.json) — Aston、fave hotel、Hotel Neo、Harper等の系列ホテルを探し、比較して空き状況を確認する。
- [Recreation.gov](recreation-gov_2026-12-08.json) — Recreation.gov収録のキャンプ場を場所・キーワードで探し、日にち別の空き、料金、設備、写真を地図で見る。車長、電源、利用形態などで絞る。
- [AbhiBus](abhibus_2026-12-08.json) — バスの経路と空きを出発時間帯、冷房、寝台／座席、運行会社、予算で絞り込み比較する。
- [Lambus](lambus_2026-12-08.json) — 旅程、費用、立ち寄り先、日ごとの予定を整理する。提供元はチャットで旅行を作成・停留地を更新する例、アプリで共同作業・オフライン表示・遅延通知を説明。
- [redBus](redbus_2026-12-08.json) — 都市間バスを検索し、空調や寝台・車内トイレ、価格、出発時刻、運行会社で絞り込む。

### Dot詳細調査（2026-12-08、日本時間：旅行枠1ページ目右列末尾・2ページ目左列冒頭）

- [Turo](turo_2026-12-08.json) — 旅行先や予定に合う車両を、Turoのホストの在庫から探して候補を表示する。
- [Travel Advisory](travel-advisory_2026-12-08.json) — 各国の米国務省旅行勧告、安全・健康のリスク、社会や治安の指標を照会し、旅行者の形態や国ごとに比較する。
- [FareFirst](farefirst_2026-12-08.json) — 国内外の片道航空券の価格を旅行会社や各航空会社の情報から集め比較する。
- [TravExp](travexp_2026-12-08.json) — 会話で作成した旅程を、観光地、口コミ、季節、アクティビティを載せた編集・共同利用可能な旅程表にする。TravExpで開いて作業スペースへ進む。
- [Yatra](yatra_2026-12-08.json) — 航空券、時刻、運賃、ホテル情報を自然言語で検索し、旅行の選択肢を整理する。
- [TourRadar](tourradar_2026-12-08.json) — 複数日ツアー、河川クルーズ、サファリや体験旅行を検索する提供元の案内。本文には取扱事業者や国・ツアーの数も表示される。
- [Wave by Vento](wave-by-vento_2026-12-08.json) — Wave 2026イベントの開催セッションや登壇者、予定表、サイドイベント、会場、パス、参加案内などを照会する。
- [Fattal](fattal_2026-12-08.json) — イスラエルと欧州のFattalホテルを検索し、空き、料金、候補日、宿泊設備、スパやコーシャ認証、会員制度・規約を調べる。
- [DirectBooker](directbooker_2026-12-08.json) — 目的地、周辺環境、設備に合う宿を探して比較し、写真や料金・空きを見る。直接予約向けの会員料金・特別プランも案内する。
- [Kismet](kismet_2026-12-08.json) — 専門管理業者が扱うバケーションレンタルを検索。複数週末の価格を比較し、開示された清掃・ペット等の料金と見込税、設備・写真・規約・口コミを確認する。
- [Akasa Air](akasa-air_2026-12-08.json) — Akasa Airの国内・国際便、現在の運航状況を検索し、ウェブでのチェックイン方法を案内する。
- [Ouigo France](ouigo-france_2026-12-08.json) — フランスとベルギーのOUIGO高速列車・在来列車を駅・日付から探し、運賃・時刻やEssentiel、Plus、Fullの内容、座席・荷物等のオプションを比較する。
- [TrainPal](trainpal_2026-12-08.json) — 英国・欧州の列車を検索し、出発・到着時刻、所要時間、乗継や、表示可能な料金を比較する。
- [Get My eSIM](get-my-esim_2026-12-08.json) — 旅行用eSIMの価格、データ量、有効期間、評価、電波の範囲、速度や制約を地域・国別に比較する。多数の通貨で候補を表示する。
- [Adin Flights](adin-flights_2026-12-08.json) — LiteAPIの航空券から都市・空港を特定し、実勢運賃と空き、条件を比較。ログイン時は予約履歴、PNRの照会、取消支援と説明する。
- [TripO by FreeTravel](tripo-by-freetravel_2026-12-08.json) — 世界のホテルで、空室、料金、客室タイプ・ベッド・取消条件を比べる。ロイヤルティ番号を付けた予約や、一部プランの朝食・クレジット・アップグレード等を案内する。
- [Travomint](travomint_2026-12-08.json) — 航空券や割引・口コミの検索と予約案内を掲げる。
- [Cottages](cottages_2026-12-08.json) — 英国の貸別荘を立地・人数・好みで探し、空き、料金、口コミを比較する。
- [Ferryhopper](ferryhopper_2026-12-08.json) — 欧州と地中海の出発港、直行先、片道・往復・最大5区間のフェリーを検索。車両・ペット・客室・設備、概算料金と空き、欠航・気象等の注意情報を照会する。
- [RouteStack.ai](routestack-ai_2026-12-08.json) — ホテル、航空券、レンタカーの空きや価格を比較し、客室や運賃条件、目的地を調べて購入手順へ進む。

### Dot詳細調査（2026-12-08、日本時間：旅行枠2ページ目左列中盤）

- [Pricewin Hotels & Flights](pricewin-hotels-flights_2026-12-08.json) — ホテルと航空券の複数経路をUSDで比較する。ホテルはBooking.com、Agoda、TravelokaとOpenTravel提携施設、航空券はAgoda・Trip.comの片道・往復を案内。部屋や取消条件を表示する。
- [Recorrido](recorrido_2026-12-08.json) — チリの都市間バスを会社ごとの時刻・運賃・空席で比較する。
- [Rail Monsters - Train Tickets](rail-monsters-train-tickets_2026-12-08.json) — 国内外の鉄道路線の切符や料金の検索・予約を案内し、即時配信や常時の有人サポートを掲げる。
- [Cleartrip](cleartrip_2026-12-08.json) — 複数航空会社の料金・直行便、取消手数料や手荷物条件を出発地・目的地と日程から比較する。
- [Atlys](atlys_2026-12-08.json) — 国籍・渡航先に応じてビザの要否や必要書類を調べ、政府・大使館の資料を参照する案内。
- [Yango](yango_2026-12-08.json) — 配車の料金見込み、到着見込み、候補経路・乗車場所を交通情報に基づき比較する。
- [FareHarbor](fareharbor_2026-12-08.json) — 現地事業者の観光、屋外活動や文化体験等の案内と空き状況の確認。カードは体験を発見し予約する用途を説明する。
- [Motel One](motel-one_2026-12-08.json) — Motel OneとThe Cloud Oneを街、周辺、日時、予算等で検索し、空き・価格、地図と設備・評価を比較する。
- [Travelenie](travelenie_2026-12-08.json) — 旅程作成から旅行中や記録までを支援する個人向け旅行アシスタント。カード本文はなにが実行可能かを詳細には列挙していない。
- [Book Direct](book-direct_2026-12-08.json) — ホテル・B&B・貸別荘を場所や施設名で探し、写真・評判、公式サイトや事業者の連絡先を案内する。人数・日時・場所に合わせ問い合わせ文を作る。
- [Wanderz](wanderz_2026-12-08.json) — 旅行ブロガーや観光の専門家の体験を参考に、現地の旅行、価格・助言・現地支援を案内する。
- [JourneyBay](journeybay_2026-12-08.json) — 今後の旅行、日別日程や場所の情報を照会し、旅行・保存場所の作成と編集、会話から旅程の取り込み、ビザ情報の参照を行う。
- [Milepoint](milepoint_2026-12-08.json) — 航空旅行のマイル、会員資格、アップグレードや特典、カードなどについて質問を受け付ける。
- [Paradise Beach Cozumel](paradise-beach-cozumel_2026-12-08.json) — Paradise Beach Cozumelのデイパス、料金、設備・追加サービスを調べ、予約の管理や変更にも対応すると説明。
- [Abandoned World App](abandoned-world-app_2026-12-08.json) — 廃施設などに関する公開の地図情報や写真、詳細ページを参照するアプリ。
- [WeatherPromise](weatherpromise_2026-12-08.json) — 旅行先・日程・旅行費用から、雨量の基準に応じた返金付き商品を案内。購入後はダッシュボードから天候を確認し、NASA・NOAA等のデータで測ると説明。
- [OutReserve](outreserve_2026-12-08.json) — 場所、サイト形態・日付からキャンプ場やRVパークを探し、季節、料金、写真・口コミ、地図、設備や空きを見る。
- [Headout](headout_2026-12-08.json) — 各都市のツアー、観光施設、アクティビティを、目的地・関心・旅行者のタイプ・観光名所などで検索する。
- [Direct Host](direct-host_2026-12-08.json) — ホテルや貸別荘などの施設について、宿の所有者・運営者へ直接予約する公式サイトへの導線を検索する。
- [A-Z London Transport](a-z-london-transport_2026-12-08.json) — ロンドンの交通網の地図と運行状況を会話で表示する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠2ページ目左列末尾・右列冒頭）

- [Executive Hotels AI](executive-hotels-ai_2026-12-08.json) — カナダと米国のExecutive Hotels & Resortsの施設を探し、客室タイプや設備、屋上ダイニング、周辺の候補を比較する。
- [Kombo](kombo_2026-12-08.json) — 経路と日付から欧州の鉄道、バス、航空便を比較する。SNCF、Eurostar、Trenitalia、Renfe、DB、FlixBusなどを例示。
- [BeachFinder](beachfinder_2026-12-08.json) — 世界の海岸・湖など18万4,900地点を、家族向け、水温、弱風、サーフィンなどで比較。天気・水温・風・紫外線・波、地域ガイド、根拠付き事業者、匿名集計の利用者報告を表示する。
- [Vegas](vegas_2026-12-08.json) — ラスベガスの天気と7日予報、公演・ライブ、ホテル、観光施設を探し、日ごとの旅程を対話式画面で作る。
- [BE-A](be-a_2026-12-08.json) — 希望地域のホテルの空室・料金をリアルタイム検索。施設への直接予約と会員・ロイヤルティ料金を案内する。
- [Total Parks](total-parks_2026-12-08.json) — オーストラリアのキャンプ場、ホリデーパーク、キャラバンサイトを検索し、日付・利用人数・ペット・車両の寸法や電源、設備、バリアフリーのキャビン等で絞る。
- [Bytetravel](bytetravel_2026-12-08.json) — RoamicのeSIM、Visagovのビザ申請、PrioVipの空港ラウンジ、Globelyの旅行保険をまとめて探し、比較する。
- [TiCATi](ticati_2026-12-08.json) — 高級ホテルの空室・料金を利用者の通貨で検索し、船内クレジットや特典付きクルーズも探す。
- [WAUG](waug_2026-12-08.json) — 目的地や関心からツアー、観光券、鉄道パス、空港送迎、アクティビティを探し、価格や口コミ等を比較。
- [Worldschedule](worldschedule_2026-12-08.json) — 世界のバス・鉄道、空港送迎などを経路から検索。公式説明では100超の国、4万超の都市・空港、2,500超の事業者を挙げ、乗車券案内と空き・価格の表示を掲げる。
- [FunNow](funnow_2026-12-08.json) — 台湾、日本、香港、タイ、マレーシア、シンガポール、フィリピンの主要都市で、現在地・好み・会食目的に合う飲食店、直前の空席・割引を検索。
- [Tripuck](tripuck_2026-12-08.json) — 航空券の運賃カレンダー・乗継・荷物、宿泊空きと料金、プリペイドeSIMの容量・有効日数・料金を比較。Meeting Pointは2～5人の出発地から公平性や1人ごとの費用、合わせた往復日程を提示。
- [Barceló Hotel Group](barcelo-hotel-group_2026-12-08.json) — スペイン・カリブ海・メキシコなどの系列4ブランド、160超のホテルから、空室・料金・設備・規約を検索。複数の言語・通貨に対応するとの説明。
- [TrailVerse](trailverse_2026-12-08.json) — 米国の国立公園、国定記念物、史跡を検索。日程・歩き方・ペースに合わせた旅程の作成と修正、2～4公園の比較、NPS警報、天気、入園料、イベントなどを案内。
- [Goshuin Atlas](goshuin-atlas_2026-12-08.json) — 日本の寺社や御朱印の公開記録を探し、近隣との比較や訪問候補一覧を作る。切り絵御朱印の検索例がある。
- [Pick your match](pick-your-match_2026-12-08.json) — 部屋タイプでなく予約できる個々の部屋を眺望、階、ベッド、子ども・犬の可否で選び、料金・空きを表示。GauVendiの宿泊施設データを毎晩更新し、テーマ別のプランも検索。
- [SecretBox](secretbox_2026-12-08.json) — フランスを中心とした欧州で、目的地に応じてレストランの食事体験、ホテル滞在、スパを提案。
- [LDN Travel](ldn-travel_2026-12-08.json) — ロンドンの地下鉄、Overground、Elizabeth Line、DLR、トラムの運行状況、駅の次の発車、駅間経路を検索する。
- [Hotels Booking](hotels-booking_2026-12-08.json) — MASKの提携ホテルで空室・料金を比べ、バスケットと見積条件を確認して予約を準備する。
- [Busbud](busbud_2026-12-08.json) — 世界のバス・鉄道の運行時刻・価格・設備・空きから最安／最短便を探す。80超の国、数百万の経路を掲げ、北米・中南米・欧州・アフリカの事業者を例示。

## Dot詳細調査（2026-12-08、日本時間：旅行枠2ページ目右列前半）

- [Road Trip Planner](road-trip-planner_2026-12-08.json) — 目的地や座標、キャンプ形態、設備からRVパーク、テントサイト、キャビンなどを検索。サイト数、規則、地図も比較する。
- [EconomyBookings](economybookings_2026-12-08.json) — 200超の国のレンタカーを、空港コード、片道・往復、受渡時刻、車種や上限価格で比較。17言語に対応と説明し、総額・日額、保証金と残額、燃料・走行距離・保険・無料取消期限を表示する。
- [Israir](israir_2026-12-08.json) — テルアビブ発着便の運航日、航空券とホテルのパック、添乗ツアーを検索。荷物、チェックイン、取消、アクセシビリティ、SuperFly、エイラート補助対象便の案内も掲げる。
- [Sigtrip](sigtrip_2026-12-08.json) — 行先、日付、予算、設備、部屋タイプに合う宿を検索し、空室と料金、写真、ホテル条件を表示する。
- [Direct Ferries](direct-ferries_2026-12-08.json) — 世界4,000超のフェリー横断便を空きと料金で比較。人数や車を指定した検索例を掲載。
- [HappyFares](happyfares_2026-12-08.json) — インド向けの航空券検索。運賃表示、値動きの予測、安い前後日や別空港、払い戻し可フィルター、7人以上の団体料金と価格通知を案内。
- [ADAC Mietwagen](adac-mietwagen_2026-12-08.json) — 世界のレンタカーを軽自動車クラスからSUV・バン・上級車まで比較し、空港・都市・座標から受取場所を指定する。
- [AirHelp](airhelp_2026-12-08.json) — 遅延・欠航・搭乗拒否や乗継失敗について便情報から補償対象・見積もりを案内し、該当者は請求を始められると説明。EU、英国、トルコ、ブラジルの法制度に触れる。
- [Mondial tourisme](mondial-tourisme_2026-12-08.json) — トルコ、チュニジア、エジプト、ギリシャ、スペイン、モロッコ、タイ、ドミニカ共和国やラップランドの旅行商品を、日付・出発都市・旅行タイプで探す。宿の写真、説明、空きと料金を案内する。
- [Bed-and-Breakfast.it](bed-and-breakfast-it_2026-12-08.json) — イタリアの独立系B&B、貸別荘、農家民宿、ゲストハウスを目的地・日付・希望で検索。施設提供の空き・料金を示し、宿主への問い合わせを案内。
- [Direct Book AI](direct-book-ai_2026-12-08.json) — 宿の公式予約エンジンから空室、最安の直接料金と利用できるプロモーションコードを探す。
- [eSIM Finder](esim-finder_2026-12-08.json) — 190超の国・地域のプリペイドデータeSIMを旅行先と期間で検索し、容量・価格を40通貨で比較。約130か国を対象とする12か月の再利用可能なデータ専用パスも案内。
- [Is It Safe To Travel?](is-it-safe-to-travel_2026-12-08.json) — 国または一部の都市を入力し、利用可能な英国FCDOと米国国務省の渡航情報や原典へのリンクを見る。
- [hoppa](hoppa_2026-12-08.json) — 空港送迎、タクシー、配車、シャトル、スキー送迎を車種・価格・所要時間で比較。182超の国、2,600超の空港を掲げる。
- [eSIM Copilot](esim-copilot_2026-12-08.json) — 旅行先のモバイルデータを比較し、アカウント作成、注文、eSIM導入案内、使用量と支出の確認、更新・取消、残高追加、接続のトラブル案内を行うと説明。
- [Hotelzify - Book Direct](hotelzify-book-direct_2026-12-08.json) — 日付を指定してホテルの空きと料金を検索し、画面上で部屋と料金プランを比較する。
- [Otto Travel](otto-travel_2026-12-08.json) — 出張便と宿を探し、座席・クラス・ホテルや航空会社の好みを条件に比較。出発時刻、宿住所、予約番号を表示。
- [Oojo](oojo_2026-12-08.json) — 最新の航空便候補を料金・時刻・経由・航空会社で比較する。
- [AkbarTravels](akbartravels_2026-12-08.json) — 国内・国際線の片道・往復（最大9人）をINRで比較し、30日運賃カレンダー、乗継・時刻・会社・価格フィルターを利用。都市やホテル名で最大6部屋の料金、星、口コミ、朝食・無料取消等も検索。
- [BonjourRATP](bonjourratp_2026-12-08.json) — イル＝ド＝フランスの地下鉄、RER、Transilien、バス、トラムをまたぐ経路、駅や住所、地物、運行・工事を検索。乗車券、運賃、公式FAQも案内。（提供元説明のみ）

## Dot詳細調査（2026-12-08、日本時間：旅行枠2ページ目右列後半）

- [Shangri-La Circle](shangri-la-circle_2026-12-08.json) — 目的地・日付・好みに合うShangri-Laのホテルやリゾートを探し、写真、設備、規約、直接予約料金を一覧や地図で比較。
- [VisitorsCoverage](visitorscoverage_2026-12-08.json) — 旅行保険の補償範囲を調べ、予算や希望に合う商品・見積もりを比較する。
- [Novasol](novasol_2026-12-08.json) — 欧州18か国の自炊型貸別荘を、日付・人数・予算・設備・ペットの条件で検索。料金、評価、寝室数や写真を表示し、条件変更に合わせて候補を更新する。
- [ChecklistIQ](checklistiq_2026-12-08.json) — 行先・日数・同行者・活動に合わせ、気候・用途・グループ別の持ち物と出発前チェックを作り、閲覧、編集、印刷、書き出しができる。
- [WeRoad](weroad_2026-12-08.json) — 一人参加者向けに、引率者つきの8～15人のグループ旅行を、地域、日付、旅行の雰囲気などで探し、日別旅程を閲覧。
- [FINN](finn_2026-12-08.json) — 車の定額利用契約を案内。保険・整備・登録・CO₂相殺込みの月額と説明し、納車または拠点受け取りを案内。
- [SparkSpot](sparkspot_2026-12-08.json) — 目的地の近くにある私有駐車枠の空きを探して予約する。
- [Chapka](chapka_2026-12-08.json) — 旅程の質問に答えて旅行保険を比べ、見積もりを取得する。
- [Hotel Emperador Madrid](hotel-emperador-madrid_2026-12-08.json) — Hotel Emperador Madridの設備・規則、チェックイン／アウト、客室の空きと追加サービスを案内する。
- [HelloSafe Travel Insurance](hellosafe-travel-insurance_2026-12-08.json) — 20超の保険会社の70超の旅行保険を、目的地・日程・年齢から比較。490超の銀行カードの付帯保険条項から不足を案内し、医療・取消・シェンゲン向け・年間などを比較。
- [Dayuse Hotels](dayuse-hotels_2026-12-08.json) — 数時間の日中利用ができるホテルを都市、予算、設備、時間で探し、地図で比較して施設の詳細を見る。
- [Perigee Fishing](perigee-fishing_2026-12-08.json) — 潮位と日照、風の予報・注意報、水温、潮流や公的規則へのリンクから、米国・領域の沿岸で当日～7日先の候補を比較。漁法・時間・風などを指定し、最大6つの日や水域を比べる。
- [Extra Holidays](extra-holidays_2026-12-08.json) — ホテル・リゾートの空き、Amadeus iHotelierの価格、客室タイプ、料金プラン、パッケージ、規則・連絡情報を比較する。
- [TravelSearch.io](travelsearch-io_2026-12-08.json) — 目的地、予算、日程、設備や旅行スタイルを解釈し、複数提供元のホテル、パック、リゾートの空きと価格、評価、適合理由を表示。
- [FlatHunt](flathunt_2026-12-08.json) — 欧州の家具付き住居、ワンルーム、個室、学生向け物件を地域、家賃、入居日、間取り、ペット、住民登録可否で比較。提携サイトの割引コードを案内する。
- [Wanderu](wanderu_2026-12-08.json) — 米国内のバスと鉄道をGreyhound、FlixBus、Amtrakなどから探し、出発時刻、所要時間、価格を比較する。
- [Tripbtoz](tripbtoz_2026-12-08.json) — 都市、地区、目印からホテルを探し、日程に合う客室候補や料金を一覧で比較する。
- [ToursByLocals](toursbylocals_2026-12-08.json) — 世界の都市・国で現地ガイドの貸切ツアーを探し、人数や家族向け条件で絞り、プロフィールと希望日の空きを確認。
- [Skyalo eSIM](skyalo-esim_2026-12-08.json) — 旅行先で必要な通信量を見積もり、eSIM導入手順とオフラインの備えを提示。端末型番、地域版やSIMロックを確認する観点を案内し、Skyalo自社プランの容量・有効期間・在庫・米ドル価格を表示。
- [Motel 6](motel-6_2026-12-08.json) — Motel 6の空き、価格と設備を比較し、選んだ施設の詳細、予約リンク、施設から別の場所までの移動時間の目安を表示。

## Dot詳細調査（2026-12-08、日本時間：旅行枠2ページ目末尾・3ページ目左列前半）

- [Simbye](simbye_2026-12-08.json) — 目的地・日数とデータや通話の希望からeSIMを探し、USD・EUR・GBP価格、回線、5G、公平利用条件を表示。選択地域では電話番号付き、最大10か国の組合せも説明。
- [IbiPoint — prepaid data eSIMs](ibipoint-prepaid-data-esims_2026-12-08.json) — 200超の国向けにData PackまたはUnlimited Flexを提案し、価格、ネットワーク、独自の透明性評価を表示する。
- [Mozio](mozio_2026-12-08.json) — 空港、ホテル、港、鉄道駅、都市間の送迎を検索。専用車、シャトル、タクシー、運転手付き車両を案内。
- [Amapas Vacation Rental](amapas-vacation-rental_2026-12-08.json) — メキシコのプエルト・バジャルタのAmapas 353という2寝室の貸別荘の設備、空き、税・清掃料込みの内訳を確認し、予約希望を送る。
- [Eurostars Hotel Company](eurostars-hotel-company_2026-12-08.json) — Eurostars、Áurea、Dorma、Exe、Ikonik、Crisol、Tandem Suitesの宿を目的地・日付・予算や朝食、駐車場、スパなどで検索する。
- [Life Happens Outdoors](life-happens-outdoors_2026-12-08.json) — キリマンジャロなどの少人数遠征を日程・難度で検索し、旅程、含まれるもの、高地での説明や出発枠を確認できる。
- [Hotel Moderno](hotel-moderno_2026-12-08.json) — 客室、設備、空き、施設規則や追加サービスを案内。
- [Valpas Hotels](valpas-hotels_2026-12-08.json) — Valpasの害虫予防技術を使うホテルを街・地区・価格・タイプから検索し、写真・設備・評価を表示、予約リンクを案内。
- [PrivateJet.com](privatejet-com_2026-12-08.json) — 世界の空港間の個人向けチャーター便を検索し、機体クラス、定員、室内寸法、Wi-Fiや空港を比較する。
- [SnowSure](snowsure_2026-12-08.json) — 世界500超のスキー場で降雪情報、複数気象モデルの14日予報、ゲレンデ別状況・シーズン履歴を比較する。
- [uhomes.com](uhomes-com_2026-12-08.json) — 大学、街、地区、交通停留所の近くで学生向け住居を探し、予算、タイプ、通学時間、ブランドで絞る。写真や賃料・設備を確認。
- [Kindred](kindred_2026-12-08.json) — 行先・日程・人数から会員向けの住居交換先を探す。地元ホストの周辺情報も得られると説明。
- [isango!](isango_2026-12-08.json) — 世界の主要都市で観光ツアー、入場券、送迎、クルーズ、観光パス、日帰り体験などを予算・関心・空きの条件で比較する。
- [UkraineBorder](ukraineborder_2026-12-08.json) — ウクライナへの渡航者向けに、国境・税関・地域情報を10言語で案内し、現地保険会社の旅行保険の概算料金と記入済みのリンクを提示する。
- [Gullivr](gullivr_2026-12-08.json) — 共有旅行を作り、日別旅程に場所、航空便、宿、費用、持ち物を追加し、距離や概要をワークスペースから取得。
- [BNESIM](bnesim_2026-12-08.json) — 国・地域別のeSIMを容量、日数、価格で比較し、ログイン済み利用者はeSIM件数、残り容量・残高やインストール方法を確認できる。
- [Tralendr](tralendr_2026-12-08.json) — ChatGPTで作った旅行案を日別の旅程にし、全地点を地図で表示、携帯閲覧と共有リンクに対応。
- [Airport Pickups London](airport-pickups-london_2026-12-08.json) — ロンドンの5空港や港と英国各地の専用車送迎を車種別の固定料金で案内。空港出迎え・便追跡・無料取消を含むと説明。

## Dot詳細調査（2026-12-08、日本時間：旅行枠3ページ目左列末尾・右列冒頭）

- [VoyageHacks](voyagehacks_2026-12-08.json) — 11言語の旅行ガイドを検索し、旅の時期・種類・予算などから目的地を提案。装備候補、航空・宿泊・レンタカー・送迎・eSIM等の外部リンクを返す。（提供元説明のみ）
- [Yoteiko](yoteiko_2026-12-08.json) — 観光地、ホテル、飲食店、イベントやコミュニティ旅程を検索し、旅程の作成・変更・複製・共有・公開ができると提供元は説明。（提供元説明のみ）
- [Southwest Airlines](southwest-airlines_2026-12-08.json) — Southwest便と運賃区分を出発地・日程から検索、日付・時刻を比較し、旅行先が未定なら候補を探す。
- [Ognissanti Hotels](ognissanti-hotels_2026-12-08.json) — フィレンツェのグループ7施設の空室、実料金、写真、個別見積もりを案内。提携Ciao Florenceの観光ツアー、試飲、レンタルや料理体験も検索。
- [FREETOUR.com](freetour-com_2026-12-08.json) — 150か国・2,200目的地の2万1,000超の観光ツアー、体験、日帰り旅行、入場券を日付・言語・価格・評価などで比較。集合場所、日程、評価、空きを表示する。
- [Stayonomy](stayonomy_2026-12-08.json) — 航空・鉄道・バス・フェリーを比較し、運賃カレンダー、宿・レンタカー・eSIM・体験・街ガイドを案内。EUR運賃の一部はキャッシュ。（提供元説明のみ）
- [tickadoo](tickadoo_2026-12-08.json) — 700超の都市の演劇・ミュージカル、公演、ツアーや観光施設を探し、現在の価格・空きと会場情報を表示。
- [PLAZA Hotels](plaza-hotels_2026-12-08.json) — ドイツのPLAZAグループ5施設の設備・規約・周辺情報を検索し、空室と料金を確認。予約／オファー作成と、同じ会話で作った予約の確認SMSの再送を案内。
- [Nomadic](nomadic_2026-12-08.json) — 街や地区の観光・立ち寄り候補を対話で探し、カードをスワイプして選び、好きな候補を保存してGoogle Mapsで開く。
- [Preferred Hotels & Resorts](preferred-hotels-resorts_2026-12-08.json) — 世界の独立系高級宿を目的地や好みから提案し、設備と宿の特徴を案内。参加施設のI Prefer会員特典・報酬に言及。
- [Retreats and Venues](retreats-and-venues_2026-12-08.json) — 企業合宿などの会場候補をAIが提案する。カードはイタリアの会場や、25人の暖かい地域での合宿先を探す例を掲げる。
- [Stockholm Archipelago Trail](stockholm-archipelago-trail_2026-12-08.json) — スウェーデンの約270kmの島歩きルートについて、区間距離・難度・港・カフェ等を案内し、地図とフェリー日程を使い日帰りや複数日を計画。
- [Condor](condor_2026-12-08.json) — Condor便を路線図で探し、旅程時期・目的地を変えて、空き・便の詳細、運賃やクラスを比較する。市場・通貨設定に応じ価格表示。（提供元説明のみ）
- [Campiri](campiri_2026-12-08.json) — 旅行の日付・場所・人数・希望からキャンピングカーの候補を検索する。
- [MoodTrip.Ai](moodtrip-ai_2026-12-08.json) — 宿泊地、人数、日程、上限料金などを自然文で指定し、ホテルの料金と空き、写真、評価を検索。候補が少ないと検索条件を調整する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠3ページ目右列中盤）

- [Charge Atlas](charge-atlas_2026-12-08.json) — 世界のEV充電所を場所・座標・地図範囲・経路で探し、充電速度、端子、対応車両、ネットワークで絞り地図に表示。
- [Simsurf](simsurf_2026-12-08.json) — 複数のeSIM事業者の数千のデータプランを旅行先・期間・データ利用に合わせて比較。
- [Heymondo](heymondo_2026-12-08.json) — 日本、欧州、英国、メキシコ等への旅行保険を、旅行条件から見積もる。
- [TIRAVA - Taxi in Albania](tirava-taxi-in-albania_2026-12-08.json) — アルバニアの専用送迎とタクシーの固定運賃、所要時間の目安を調べ、乗車リクエストを送る。
- [Tineo](tineo_2026-12-08.json) — Tineoの旅程を参照し、航空・宿や交通・活動を追加／更新、保存した航空便の情報を調べる。貼り付けた予約確認文は保存前にプレビューすると記載。
- [Radisson Hotels](radisson-hotels_2026-12-08.json) — Radissonの宿を日程・予算・設備や目的地への近さから地図上で比較し、価格や施設詳細を確認。
- [Kingston Hotels](kingston-hotels_2026-12-08.json) — バンコクのKingston Hotelsの宿、部屋、設備、公式予約の特典を案内。
- [Shqiponja eSIM](shqiponja-esim_2026-12-08.json) — 目的地・国、容量、日数、価格上限等を条件に公開eSIMカタログを検索する。（提供元説明のみ）
- [TripCanvas](tripcanvas_2026-12-08.json) — 旅行の日程、好み、同行者から、日別旅程、宿泊拠点、距離・道路名・地図を公開サイトにまとめる。
- [EF Ultimate Break](ef-ultimate-break_2026-12-08.json) — 18～35歳向けのグループ旅行と出発日候補を、行先に合わせて探す。
- [Simcardo Connectivity Planner](simcardo-connectivity-planner_2026-12-08.json) — 旅行先の通信量を見積もり、ローミング、現地SIM/eSIM、周遊プラン、ホットスポットを比較。
- [easyJet](easyjet_2026-12-08.json) — easyJetの便、航空と宿のパックを空き・価格から検索し、運航状況も確認する。（提供元説明のみ）
- [MapQuest](mapquest_2026-12-08.json) — 住所間の車の経路と交通反映の到着予想、近隣の店、住所と座標の相互検索、複数の立ち寄り順の調整に対応。
- [HemmaBo](hemmabo_2026-12-08.json) — 場所・日程から宿主が運営する貸別荘サイトを探し、公開仕様VRPの署名付きオファーを検証して要約する。
- [Alpy.com](alpy-com_2026-12-08.json) — 欧州、特にアルプスのスキー・スノーボード用品を日程、レベル、子ども用などで検索。装備・価格・受取地点を比較。
- [sharc Travel](sharc-travel_2026-12-08.json) — ダイビング船の宿泊付きツアーを目的地と日付から検索し、日程、船・客室、出発予定、得られる場合は空きと料金を表示。
- [Travel & Flights by SlickTrip](slicktrip_2026-12-08.json) — 航空券・宿・座席を検索し、空席や価格の通知を設定・変更・停止する。候補は検索入力済みで公式サイトを開き、購入は販売業者に移る。
- [MeranO](merano_2026-12-08.json) — 南チロルのメラーノ市で、催事、宿、サイクリング・散歩道、飲食情報を案内する。
- [NEBLES](nebles_2026-12-08.json) — バンコクの月単位のコンドミニアムを検索し、家賃、入居時費用、部屋情報、申込み手順を比較する。
- [MilanMetroStatus.it](milanmetrostatus-it_2026-12-08.json) — ミラノ地下鉄M1～M5の遅延、運休や通常運転を公共データで調べる。

## Dot詳細調査（2026-12-08、日本時間：旅行枠3ページ目右列末尾・4ページ目左列冒頭）

- [HOTEL ROMA MCP](hotel-roma-mcp_2026-12-08.json) — イタリア・パルマノーヴァの3つ星Hotel Romaの空きと直接予約を案内する。
- [Sobo Beaches](sobo-beaches_2026-12-08.json) — 場所、日、予算、眺め、犬同伴、アクセシビリティの希望からビーチ小屋を検索する。
- [Hoseasons](hoseasons_2026-12-08.json) — 英国のホリデーパークを場所、到着日、人数、寝室数、予算、ペット・ホットタブ・Wi-Fiなどから比較する。
- [ChooseCruise](choosecruise_2026-12-08.json) — 海や川のクルーズを行先、寄港地、日程、運航会社、価格、日数で検索し、旅程と客室を比較する。
- [Parra-Glideator](parra-glideator_2026-12-08.json) — パラグライダー向けに日付ごとの候補地、気象予報に基づく飛行の見込み、季節傾向、離着陸地点と地域資料を比較する。
- [AgentRoam](agentroam_2026-12-08.json) — 提供元のAI連携は目的地別のeSIM検索・比較、暗号資産での見積もり、注文と配送状態の照会を説明。（提供元説明のみ）
- [ENUYGUN](enuygun_2026-12-08.json) — トルコを中心に国内外の航空、都市間バス、ホテルとレンタカーを比較し、事業者・価格や旅行条件から候補を探す。
- [The Visa Services](the-visa-services_2026-12-08.json) — ビザの種類・費用・日数・書類や条件の一般案内と、提供元で扱えるかの照会を行う。（提供元説明のみ）
- [Piazza in Festa](piazza-in-festa_2026-12-08.json) — イタリアの自治体公示から集めた祭り、市場、公演、展示会等を、地域・自治体・日付・種類で正規情報へのリンクとともに検索。（提供元説明のみ）
- [The Houstonian](the-houstonian_2026-12-08.json) — 米国ヒューストンのThe Houstonian Hotel, Club & Spaの設備・サービス、空きと価格を調べる。
- [Travon](travon_2026-12-08.json) — 保存済みの旅行、航空便、宿、活動、持ち物等の旅程内容を会話で確認する。
- [Parks n Paws](parks-n-paws_2026-12-08.json) — 米国の国立公園60か所とその他25か所の周辺にある犬連れ向け宿1,300件超を案内。料金・体重や犬種制限、設備、動物病院や飲食の周辺情報を表示する。
- [Yescapa](yescapa_2026-12-08.json) — 欧州、英国、米国、カナダ、豪州の個人・業者のキャンピングカーを、場所、日程、人数、価格、評価・写真で比較。
- [Flaut.Travel](flaut-travel_2026-12-08.json) — 日付の航空券価格、年間の価格推移、出発・到着空港、直行便・運航会社を比較し、気候・地域・予算から行先を探す。
- [billiger-mietwagen.de](billiger-mietwagen-de_2026-12-08.json) — 行先・日程・希望からレンタカーを検索。車種、保険、受領場所、主要提供元の価格、規約・内訳を比較。
- [eSIM-Global.VIP](esim-global-vip_2026-12-08.json) — 旅行先ごとにプリペイドeSIMの価格・容量・条件を検索・比較し、端末の質問にも対応する。
- [Forktime](forktime_2026-12-08.json) — 豪州、米国、カナダのForktime提携飲食店を地域・料理で検索。日時・人数の空席を調べ、チャットで予約確定できると記載。
- [Airside Labs Aviation Tools](airside-labs-aviation-tools_2026-12-08.json) — 航空業界の調査向けに、空港・航空会社・機種・便識別の出典と過去時点を比較し、統計・過去の運航事例や業務別AI用途を調べる。

## Dot詳細調査（2026-12-08、日本時間：旅行枠4ページ目左列中盤）

- [RegioJet](regiojet_2026-12-08.json) — RegioJetの移動を目的地の指定から検索し、合う経路と切符を案内する。
- [AHORN Hotels & Resorts](ahorn-hotels-resorts_2026-12-08.json) — AHORN Hotels & Resortsの宿、特典や滞在中のサービスを探す。家族旅行やアクティブな休暇などを想定。
- [Adam Vacations](adam-vacations_2026-12-08.json) — 行先に合わせて片道・往復の航空券と運賃候補を探す。
- [WAS Travel Insurance](was-travel-insurance_2026-12-08.json) — オーストラリアの旅行保険を単発旅行・年間複数旅行別、任意補償や料金から比較。
- [CatamaranSite](catamaransite_2026-12-08.json) — 市場に出ている帆走・動力カタマランをメーカー、モデル、価格、全長、建造年、客室、海域等で検索。写真・仕様を見て2～4艇を比較する。
- [SeeyaTrip](seeyatrip_2026-12-08.json) — 旅行日に合わせてSeeyaTrip掲載のホテルを検索し、外部予約リンクを案内する。
- [Futrumi](futrumi_2026-12-08.json) — チェコの料理人、批評家、ソムリエ等の公開推薦から、主にプラハ・ブルノの店とおすすめの料理や飲み物を案内。住所、営業時間、発言者名とチェコ語原文を表示し、翻訳は任意。
- [BirdWatch](birdwatch_2026-12-08.json) — 野鳥観察旅行を行先、観察対象、スタイル、期間・日付・予算で探し、日程と内容を読む。
- [VroomVroomVroom - Car Hire](vroomvroomvroom-car-hire_2026-12-08.json) — 行先と日程からレンタカーの料金を比較する。
- [AuroraReach](aurorareach_2026-12-08.json) — 現在のオーロラ状況、予報、過去の活動と最近の利用者報告から場所と時間を比較。GetYourGuideやViatorのツアーを取得できる場合は案内する。
- [Vacanța România](vacanta-romania_2026-12-08.json) — ルーマニアの自然、城郭、寺院、博物館、散策地を地域・近隣半径・テーマで探し、ルーマニア語か英語の説明、座標と公式リンクを表示。
- [Trips, Made Yours.](trips-made-yours_2026-12-08.json) — 旅程、移動、宿候補、アクティビティ、予算、チェックリストをまとめて共有できるプランとして保存し、後から開いて変更する。
- [Houfy](houfy_2026-12-08.json) — 貸別荘を行先、日程、人数、価格、種類、設備で検索し、写真・口コミ・空きと公開詳細を比較。
- [Zuzli](zuzli_2026-12-08.json) — 旅行の日程、訪問地、食事と経路をインタラクティブな地図にまとめ、旅行中の予定変更を反映する。
- [The Grand Hotel Collection](the-grand-hotel-collection_2026-12-08.json) — 米オレゴンのTigardとSalemのブティックホテル2施設の客室写真、設備、日付別の価格を比較する。
- [Seaclub Alcudia](seaclub-alcudia_2026-12-08.json) — マヨルカのSeaClub Alcudiaの客室・アパートを写真・間取り・定員で比較し、設備や周辺地図、チェックイン・アウト・連絡方法を確認する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠4ページ目左列末尾・右列前半）

- [Flight Queue](flight-queue_2026-12-08.json) — 空港の待ち時間情報を旅行の出発計画に使う。提供元には一般的な時間別待ち時間と、リアルタイム・予報・履歴等がある。（提供元説明のみ）
- [Slashtel](slashtel_2026-12-08.json) — 100超の国の携帯チャージや190超の行先向けeSIMを探す。運航照会、運賃が安い月、価格通知も案内する。英・西・仏・アラビア・ヒンディー語の例あり。
- [Sonar Connections](sonar-connections_2026-12-08.json) — イベント会場の出展・日程、結婚式等の公開情報、会場施設の時間や商品・受取メニューを案内する。
- [Andeor](andeor_2026-12-08.json) — モーリシャスの体験を提供元の掲載情報、参加条件、出発地、時間、価格の単位、公開出発日から比較。（提供元説明のみ）
- [StayThere](staythere_2026-12-08.json) — 宿を目的地、日時、人数、寝室数、価格と設備で探し、写真や口コミ、規則、現在の空きや料金を照会。（提供元説明のみ）
- [Movably](movably_2026-12-08.json) — ロンドンの到着予測、エレベーターの停止、段差なし経路、トイレや乗降用スロープの公式情報を確認する。
- [Baraglo Travel Insurance](baraglo-travel-insurance_2026-12-08.json) — 行先・日程・年齢・居住国を条件に海外旅行保険の見積・補償を比較する。
- [Despegar](despegar_2026-12-08.json) — フライト・ホテル・アクティビティ・保険を探して比較し、対応する画面ではカルーセルで候補を見る。
- [Wolfonso by Booking Wolf](booking-wolf_2026-12-08.json) — Wolfonsoは連携メールの旅行予約を基に宿やツアーの値下がりを監視し、同じ内容に安く取り直せる場合を知らせる。
- [Smart Travel Planner](smart-travel-planner_2026-12-08.json) — 世界の旅程、季節の見どころ、航空・宿・ツアー・体験を、低予算と高価格帯の候補で比較する。
- [ride.auto](ride-auto_2026-12-08.json) — 日常車からトラック・SUVまでのレンタカーを、場所・日程・車種で探し価格の内訳を表示する。
- [Le Bon Road Trip Planner](le-bon-road-trip-planner_2026-12-08.json) — 保存旅程を参照し、経由地、日程、メモ・写真、予算などを作成・更新する。
- [Rio Las Vegas](rio-las-vegas_2026-12-08.json) — Rio Las Vegasの客室・スイート、写真、料金、施設を案内し、予約・取消リンクとサービス依頼確認を扱う。
- [Bellhopt Concierge](bellhopt-concierge_2026-12-08.json) — 貸別荘利用者が食材、出張料理、移動、スパや設営等を選び、滞在内容や施設住所を入れて提供元の審査を依頼する。
- [Teemeup](teemeup_2026-12-08.json) — ゴルフ場を名称・住所・地域から探し、営業時間、口コミ、天気、ニュース、開始枠の空きと料金を表示。
- [Fridey](fridey_2026-12-08.json) — 旅程の作成・表示、航空・宿・食事・移動の追加、通貨別支出集計、目的地検索。
- [ReturnOS Hospitality Commerce](returnos-hospitality-commerce_2026-12-08.json) — 宿の直接予約用の空き、現在の価格を照会し、宿側の直接予約経路を提示。
- [trip1](trip1_2026-12-08.json) — 世界の宿の空き・客室料金・取消条件を探し、予約と暗号資産による支払いを扱うと掲載。
- [eSIMradar](esimradar_2026-12-08.json) — 60超の事業者、210超の行先のプリペイドeSIMを、容量、有効期間、USD総額とGB単価、5G等で比較する。本人確認、速度制限、回線や開通方式も案内。
- [SplashScout](splashscout_2026-12-08.json) — 水遊びができる家族向けホテルとキャンプ場を、プールやスライダー、遊び場、口コミから幼児・子ども・ティーン別に比較。

## Dot詳細調査（2026-12-08、日本時間：旅行枠4ページ目右列中盤）

- [Metro MCP](metro-mcp_2026-12-08.json) — ワシントンDCとニューヨーク市で公共交通の到着、駅、運行障害、エレベーター停止、車両位置や路線を検索。
- [BookMyDestination.com](bookmydestination-com_2026-12-08.json) — 旅行パックと体験を検索し、価格、日別旅程、選択可能な旅行日を比較する。
- [K-Beauty, Spa & Hair Booking](k-beauty-spa-hair-booking_2026-12-08.json) — 韓国のソウル・釜山・済州などでスパ、マッサージ、美容室、スキンケア、ネイル、頭皮ケアを検索し、価格・場所・空き・言語対応を比較。
- [Sóley](soley_2026-12-08.json) — アイスランドの免許登録事業者を一次資料・更新時点つきで検索。気象・道路・注意報・地震・オーロラ等の情報と複数日旅程を案内する。
- [Provue](provue_2026-12-08.json) — 航空券・旅行候補と、検査や健診パック・在宅検体採取の空き等を比較する。
- [Scioperi](scioperi_2026-12-08.json) — イタリアの公表済みストライキを地域、日付、交通・学校・医療等の分野から検索する。
- [Transferhood](transferhood_2026-12-08.json) — 世界の専用空港送迎を探し、移動の詳細を案内。公式例では人数・日時の料金や空港からの移動時間を質問できる。
- [BookYolo](bookyolo_2026-12-08.json) — 公開情報・口コミからホテルや貸別荘の設備、費用、繰り返される不満や期待とのずれ等を調べる。
- [Car Shipping](car-shipping_2026-12-08.json) — 車両輸送について概算を比較し、開放型と密閉型の違いや事業者の見積窓口を案内する。
- [bluerails](bluerails_2026-12-08.json) — ドイツ・オーストリア・スイスのホテルを地域・半径・分類で探し、滞在総額・平均泊単価・条件を比較。
- [StayFritz](stayfritz_2026-12-08.json) — 旅行先・日程・人数や好みから貸別荘やホテルを探し、設備・価格と候補を比較。
- [Westbahn](westbahn_2026-12-08.json) — ウィーン、リンツ、ザルツブルク、ミュンヘン等を結ぶ鉄道の空き・発着とグループ全体の運賃、座席クラスを比較する。
- [OUIGO España](ouigo-espana_2026-12-08.json) — スペイン15目的地への高速鉄道を出発・到着駅・日付で検索し、時刻と運賃を比較。€9からと掲げる。
- [AFerry](aferry_2026-12-08.json) — 世界のフェリー100超の運航会社、4,000超の航路とされる候補を検索・比較する。人数、車両、ペット等の利用例がある。
- [DRAIV](draiv_2026-12-08.json) — チューリヒ市内と空港のレンタカーを探し、CHFで空きと価格を表示。携帯で開錠し、受付や鍵渡しは不要と説明。
- [Concierge Radar](concierge-radar_2026-12-08.json) — 一般利用者には宿の写真・日程・仮料金を最大3件表示。旅行代理店には顧客・見積の参照や提案準備を案内。
- [Coliving](coliving_2026-12-08.json) — 1か月以上の家具付き個室を、街、日付、月予算や設備で検索し、共用部・掲載賃料や口コミを比較。
- [FindCamp](findcamp_2026-12-08.json) — 欧州のキャンプ場を公開コメントから家族、静けさ、犬連れ、自然など条件別に評価し、向き不向きの理由と欠点を表示する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠4ページ目末尾・5ページ目左列前半）

- [Solartrip](solartrip_2026-12-08.json) — 目的地・日程・好みからヴィラ、スパのあるホテル、都市のアパート等を探す。
- [Vacation Planner Pro](vacation-planner-pro_2026-12-08.json) — 旅の重要な選択を利用者に確認しながら下調べ、経路、宿や食事、体験、予算、画像つき比較画面とレビューを組み合わせる。
- [MOT Check](mot-check_2026-12-08.json) — 英国登録の車・バン・二輪の車検期限、最初の検査時期、検査結果・走行距離・欠陥の履歴をプレート番号から調べる。
- [Max Eats Out](max-eats-out_2026-12-08.json) — 編集者や地域の食通が選ぶ飲食店を街・料理・雰囲気、飲み物・注文内容で探す。
- [Kratons](kratons_2026-12-08.json) — スペイン、ポルトガル、モロッコの個人旅行や体験、日別モデル旅程を検索。希望・日程・人数・予算をまとめて提案依頼を提出し、参照番号で照会する。
- [Gloria Palace](gloria-palace_2026-12-08.json) — Gloria Palace系列の設備・規約・客室や食事条件、追加サービスを調べ、空きを比較する。
- [restplass.no](restplass-no_2026-12-08.json) — 行先・日程・予算・ホテル・食事・海岸などの希望に合わせ、チャーターやパック旅行、割安な休暇商品を検索する。
- [Greenfee365](greenfee365_2026-12-08.json) — 1,400超のゴルフ場を、場所、日時、人数から検索し、時刻・空き・現地通貨の1人料金を比較する。
- [seats.aero](seats-aero_2026-12-08.json) — 路線、日付、クラス、マイルプログラム、必要ポイントから特典航空券のキャッシュを検索し、ポイント移行先や比率、ボーナスも比較。
- [Slothy by CRMaps](slothy-by-crmaps_2026-12-08.json) — コスタリカの行先、飲食・体験・事業者をCRMapsの公開情報から探し、リンク、画像があれば表示する。
- [Fare Deals](fare-deals_2026-12-08.json) — 出発地から安い行先や日付を探し、直近48時間にAviasales利用者が見つけた価格を表示する。
- [LetsPackUp](letspackup_2026-12-08.json) — 共同旅行の日別旅程、地図、荷物、費用分担、投票とチャットをまとめ、同行者と共有・更新する。
- [Cria.al](cria-al_2026-12-08.json) — アルバニアの空港・都市でレンタカーを検索し、全日程価格、保険、子ども用座席や越境、片道、保証金、取消期限を比較。
- [Daypass.com](daypass_2026-12-08.json) — メキシコ、カリブ海、コロンビア、スペインや東南アジアなどのホテル、リゾート、海辺やスパの日帰り券を探す。日付・人数・設備・通貨、子どもの利用条件で絞り、個人・グループ料金を比較。
- [Motion4rent](motion4rent_2026-12-08.json) — 車いす、歩行器、電動スクーター等の移動補助用品を、街・日程から検索し、税・管理料込みの価格、仕様、配送先、保証金・無料取消を比較。
- [Gangwaze](gangwaze_2026-12-08.json) — 提供元の公開AI連携で、行先・日付・船・港や予算からクルーズを検索し、運賃履歴、客室や寄港地の体験を比較する。（提供元資料のみ）
- [Tourision](tourision_2026-12-08.json) — ホテル、住宅、学校、博物館、店舗などの公開360度ツアーを名称・場所・分類から探し、視点や部屋を切り替えて見る。
- [MiqatAir](miqatair_2026-12-08.json) — フライト番号・出発日から機内での礼拝時刻の目安を計算。便の情報はキャッシュかAeroDataBox Directを使用する。
- [WINGIE](wingie_2026-12-08.json) — 300超の航空会社の航空券、宿の客室とレンタカーを比較し、通貨別価格と写真・規約等を表示。
- [RouteXL](routexl_2026-12-08.json) — 出発地と最大25件の訪問先を入力して車で回る順番、距離・時間を計算し、外部のRouteXLに案内する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠5ページ目左列中盤）

- [SelectBNBs Verify](selectbnbs-verify_2026-12-08.json) — 韓国の短期宿の許可を、登録欄、事業者名、住所や管理番号から公的登録簿で照合し、種別・状態・住所、基準日と出典を返す。
- [Koko](koko_2026-12-08.json) — 地図付きの候補リストや時間入りの日別旅程を作り、Kokoアカウントへ保存。写真、評価・営業時間を補い、後から確認や編集。
- [Psiri Vibes](psiri-vibes_2026-12-08.json) — アテネのPsiri Vibesの客室・スイートを案内。カード例には空き・客室比較・口コミの質問がある。
- [HotelME](hotelme_2026-12-08.json) — 九州ふっこう割の対象に見えるプランと公式予約リンク、通常の日本国内ホテル情報を検索。通常は口コミの個別本文でなく傾向を集計し最大3施設を比較。
- [How Walkable](how-walkable_2026-12-08.json) — 住所・地区・都市の歩きやすさを0～100で推定し、食料品店等への徒歩目安と大都市ランキングを表示。
- [HostelHound](hostelhound_2026-12-08.json) — ホステルのドミトリーと個室、日別価格や価格が下がる見込みを比較。通知や都市・施設フォローを設定し、外部サービスで旅程を確認・保存。
- [Baolau](baolau_2026-12-08.json) — 東南アジア中心に鉄道・バス・フェリー・航空を検索し、所要・発時刻・会社・料金クラスを比較。中国・日本等も鉄道の対象。
- [FishFriender](fishfriender_2026-12-08.json) — 釣果、釣行履歴、統計と釣り道具を参照し、釣り場、潮、天気、対象魚に合う道具を比較。
- [NYC RSVPs](nyc-rsvps_2026-12-08.json) — ニューヨーク約70の飲食店の予約枠が開く時刻を現地時間で表示。日付別に3店比較、料理・地域で6店まで、予約サイトへのリンクやリマインダー用情報を案内。
- [Flying Fine](flying-fine_2026-12-08.json) — 米国内1,503路線のビジネス・ファーストの過去販売データを幅や典型値で表示し、予算別の路線、フルフラットとリクライニングの違いを案内。
- [Frip](frip_2026-12-08.json) — 韓国各地の体験、教室、交流、スポーツ・アウトドア等を地域・興味・予算で探す。
- [CarJet](carjet_2026-12-08.json) — 提供元の公開連携では、レンタカーの行先・日程の公式検索リンク、最安候補と規約・保険・保証金等のFAQを案内する。（提供元資料のみ）
- [LalaGo](lalago_2026-12-08.json) — 主にロシア語の公開カタログからガイドツアー、散策、開始価格・日程を比較。通貨と人数／グループ単位を保持する。
- [Gjirafa eSIM](gjirafa-esim_2026-12-08.json) — 国・地域・世界のeSIMを容量、日数、価格で比較し、端末対応、接続やインストールの案内を表示する。
- [Lumina](lumina_2026-12-08.json) — モルディブ中心に高級宿の地図、月ごとの価格、設備、食事、現地移動、観光や利用者レビュー等を、出典・時点とともに比較する。
- [EscapeStays by Luxury Lodging](escapestays-by-luxury-lodging_2026-12-08.json) — 米国の貸別荘約250件を場所、部屋数、人数、日程、ペット、設備から検索し最大5件比較。税・清掃料を含む価格、規則、チェックイン・保証金等を表示。
- [Webcam Live](webcam-live_2026-12-08.json) — 公開されている景観・動物などのウェブカメラを検索し、位置・参照時点の状態、既存サムネイルと元の閲覧ページを案内。
- [ate](ate_2026-12-08.json) — 利用者が共有した食事写真を料理名・地域等の情報とコレクションに保存し、食べた料理や場所の履歴を確認。
- [CarHauler247 - Car Shipping](carhauler247-car-shipping_2026-12-08.json) — 米国の車両輸送を、出発・到着、車種、日程・輸送方式から見積。市況開始価格と対応時の価格・集荷枠固定を区別し、アラスカ・ハワイは船を含む見積。
- [Smart Studios](smart-studios_2026-12-08.json) — インドのGreater Noida West周辺で家具付きスタジオやサービスアパートを探し、設備・利用規則を確認する。

## Dot詳細調査（2026-12-08、日本時間：旅行枠5ページ目左列末尾・右列前半）

- [chucho — Book Direct](chucho-book-direct_2026-12-08.json) — 宿主が公開した貸別荘をChatGPTの旅行検索に出し、宿主サイトで直接予約するサービス。（提供元資料のみ）
- [AllTheStreet](allthestreet_2026-12-08.json) — ソウルの明洞・鍾路の旅行・街歩き動画で店や名所の登場時刻を探し、その時点からの再生リンクを表示。地名を日・韓、一部英語で表示。
- [Adónde](adonde_2026-12-08.json) — 場所・日程から日別計画を組み立て、宿、航空便、見学・体験等を地域・料金・営業時間で比較する。
- [ChauffeurFlow](chauffeurflow_2026-12-08.json) — 専用車・空港送迎の提携事業者を探し、定員・荷物、連絡先と概算運賃を案内する。
- [Remap](remap_2026-12-08.json) — 自転車・ランニング・徒歩・登山の距離や時間、坂、景色や道路の静けさを条件に地図上で経路を提案。自転車旅行の分割にも対応。
- [AegeanBot Direct Stays](aegeanbot-direct-stays_2026-12-08.json) — ギリシャの貸別荘を検索し、日程・人数に合う空き、施設情報、料金、規則を比較する。
- [Visa Submission Flow](visa-submission-flow_2026-12-08.json) — ビザ申請資料を公式要件と比較し、本人情報や日付の不一致、資料不足を整理して面談の準備を助ける。
- [ELA Map](ela-map_2026-12-08.json) — 出生年月日・時刻・場所を基に西洋占星術のアストロカートグラフィーを地図で表示する。
- [Stymie Golf](stymie-golf_2026-12-08.json) — 街・駅・住所など近くのゴルフ場を一般開放の有無・ホール数・距離等から調べ、スコアカードや用具を比較。
- [Motiva](motiva_2026-12-08.json) — ブラジルMotivaの管理道路や鉄道の運行、工事・通行止め、通行料、駅の設備・運賃、公式窓口などを検索できる。
- [Flight Gate](flight-gate_2026-12-08.json) — 航空便番号と日付から運航、ターミナル・搭乗口、遅延と変更を案内する。
- [Standby: Theme Park Companion](standby-theme-park-companion_2026-12-08.json) — 対象のDisney、Universal等のパークで待ち時間、運行状況、公演と営業時間を調べる。
- [Hotel Liabeny](hotel-liabeny_2026-12-08.json) — Hotel Liabenyの施設規則、設備、客室・空き、追加サービスを照会。新規予約、既存予約の照会・変更・取消やホテルへの依頼を扱うと説明。
- [TrainBrain](trainbrain_2026-12-08.json) — 英国の鉄道の計画・実績、停車駅、編成、運行進捗を検索。3回までの乗換候補、地図・画像を表示。
- [OpenVan.camp Travel](openvan-camp-travel_2026-12-08.json) — 車・キャンピングカー向けの国境をまたぐ経路と日別計画、燃料・道路・フェリーの概算、入域・車両規則、天候や警報等を案内。
- [Hotely](hotely_2026-12-08.json) — 世界のホテルを日程・場所から検索し、リアルタイム価格と評価の高い候補を案内する。
- [Discriminantly](discriminantly_2026-12-08.json) — 気になった場所・体験を保存、再確認し、旅程や計画にまとめる。
- [Traveler.md](traveler-md_2026-12-08.json) — 旅の好み、同行、移動・宿・食事の条件をまとめ、旅程や日別イベントを参照・作成・変更し、持ち運べるTrip.mdに保存する。
- [Spin My Day](spin-my-day_2026-12-08.json) — 天候・営業情報をもとに都市や近隣で朝から夜までの外出プランを提案する。
- [Aviasurf](aviasurf_2026-12-08.json) — 安い日付・出発空港・予算で航空券候補を探し、目的地の月別気候、水温、海岸や観光施設を参照する。

### Dot詳細調査（2026-12-08、日本時間：旅行枠5ページ目右列中盤）

- [RESTL – Table Reservations](restl-table-reservations_2026-12-08.json) — オーストリアの加盟飲食店を場所・料理・日時で探し、空席を確認する。チャットから予約すると店のシステムに即時登録され、取消リンク付きのメールが届く。
- [HPRG Hotel Concierge](hprg-hotel-concierge_2026-12-08.json) — パリのHôtels Paris Rive Gauche参加ホテルの情報・空室・価格、周辺施設や距離・天気を比較する。
- [Singapore Airlines](singapore-airlines_2026-12-08.json) — シンガポール航空の希望日と前後日の運賃を自然文で検索・比較し、カードごとに対象日を確認できる。
- [Mom I am OK](mom-i-am-ok_2026-12-08.json) — 連携済みアカウントの現在・今後の旅行概要、日程表、交通・宿泊・活動を読める。
- [Parks Open](parks-open_2026-12-08.json) — カナダBC Parksのキャンプ場を日程・車両設備・区画の希望で探し、サイト全泊分の空き、天気・告知・カレンダーと、エリア・時間帯ごとの日帰りパスを調べる。
- [OlaChill Travel](olachill-travel_2026-12-08.json) — 日本の体験・日帰りツアー・観光や交通券・旅館を探し、空き日を確認。遊覧ヘリ、最大6名の送迎、車・バスの貸切、ゴルフ、日本のeSIMにも対応。対応シェンゲン諸国では団体バスの見積もりに限定。
- [XiaoHongShu RedNote China](xiaohongshu-rednote-china_2026-12-08.json) — 小紅書（RedNote）の既収集の調査をもとに中国の飲食店、商店、市場、観光地、日帰り先を地域・関心・予算で提案。中国語の地名や地図、実用情報も案内する。
- [TravelYalla](travelyalla_2026-12-08.json) — エジプト・サウジアラビアを含む各地の航空券と宿泊価格を検索。片道・往復・複数都市、乗継回数や手荷物で比較し、宿は星・評点・予算・中心からの距離で絞る。柔軟な日程や航空券と宿の同通貨表示にも対応。
- [poste — Slovenian post offices](poste-slovenian-post-offices_2026-12-08.json) — スロベニアの郵便局・宅配ロッカー・街頭ポストを地名・郵便番号・支店コード・住所・通称で探す。最寄りと距離、祝日を反映した7日間の営業時間、当番・移動郵便局、取扱業務や電話を確認する。
- [Matchday Parking](matchday-parking_2026-12-08.json) — 英国のスポーツや公演などのイベントで、提供元の駐車場の空き・照会時の価格と外部予約リンクを探す。チャット内予約はなく、外部サイトの条件と金額が確定情報。
- [e-eSIM](e-esim_2026-12-08.json) — 渡航先のプリペイド携帯データeSIMを探し、料金、仕様、カバー範囲を見比べる。
- [TripWays](tripways_2026-12-08.json) — 約120か国のツアーや体験を地域・予算・長さ・取消条件で検索し、集合場所・内容・空き時間と人数構成別の現在見積もりを確認。
- [Voyscout.com](voyscout-com_2026-12-08.json) — 中欧8空港発の47目的地について、航空券・パッケージ旅行の日次観測価格をCZKで比較する。グループ構成別に最安値・中央値・現在の観測値の位置と実測日数・基準日を確認できる。
- [swissrailways](swissrailways_2026-12-08.json) — スイスの鉄道・船・公共交通向けのSwiss Travel Pass、Flex、Half Fare Cardを旅程・人数で比較。等級・日数・Family Card等の割引を選び、CHF、EUR、GBP、USDの総額を表示する。
- [Train Price Tracker](train-price-tracker_2026-12-08.json) — 独自に追跡するロンドン・パリ・ブリュッセル・アムステルダム・ケルン間のEurostar運賃で、安い日・期間比較・列車別の履歴・購入リンクを案内。
- [TomTom Maps](tomtom-maps_2026-12-08.json) — TomTom Maps連携は地図対応のChatGPT等で位置・住所・経路結果を対話内の地図で表示する。地図非対応クライアントでも座標・住所・経路等をテキストで受け取ると説明。
- [Alice Flights](alice-flights_2026-12-08.json) — 世界の航空券を検索し、運賃・座席状況と外部予約リンクを表示。最良・最安・最速で比較する。イスラエル発着・国内が比較的充実し、ヘブライ語で質問すると右から左に表示される。
- [Jade Beach Hotel](jade-beach-hotel_2026-12-08.json) — Jade Beach Hotel限定で空室と総額を検索し、複数日程や施設体験を比較。ホテル提供の資料で質問に答え、客室と体験をまとめたオファーを組む。
- [Localrydes](localrydes_2026-12-08.json) — 経路と日付をもとに運転手付き車両の空きと価格を検索・比較し、車両を選択。既存予約の支払い状況も確認できる。
- [PopUp Surf Trips](popup-surf-trips_2026-12-08.json) — 南北米・カリブ海の138地点の16日予報から、技量・波高上限・水温・出発空港・予算に合う3〜14日先出発の候補を選ぶ。適合点と理由、航空券価格、宿やツアーを表示する。

### Dot詳細調査（2026-12-08、日本時間：旅行枠5ページ目末尾・6ページ目左列前半）

- [Destiny Blue](destiny-blue_2026-12-08.json) — 会話で旅程を調整し、空室・料金、航空券・レンタカー候補、天気・潮汐・活動を比較する。現行の宿泊案内はフロリダ州DestinのPelican Beach Resort内の対象コンドミニアム。
- [HomeToGo - Vacation Rentals](hometogo-vacation-rentals_2026-12-08.json) — 目的地・期間・人数・予算・設備で貸別荘やアパートなどを探し、チャットで結果を見比べる。
- [Déstaire](destaire_2026-12-08.json) — 編集部の選んだホテル・貸切宿を国・場所・滞在タイプから探し、価格・地域の案内・旅行記事を表示する。結果はdestaire.comへリンク。
- [FlyEthio](flyethio_2026-12-08.json) — 世界の片道・往復便を人数区分（成人・子ども・乳児）とエコノミー／ビジネスで検索し、合計運賃・時間・経由・手荷物を比較。おすすめツアー・行き先や窓口と支払方法も案内。
- [hoteldiscount24 Hotels](hoteldiscount24-hotels_2026-12-08.json) — 約150の設備からホテルを探す。名前・場所または提供元リンクから設備情報を確認し、目的地と月の参考泊単価を表示。設備はホテル申告、参考価格は日付付きの過去検索の観測値。
- [ConnectMeGuru eSIM](connectmeguru-esim_2026-12-08.json) — 190以上の国向けの旅行eSIMデータプランを検索。国別・地域別・世界のカバー範囲や容量を比較し、情報欄は価格比較とクーポンの確認も掲げる。
- [DroneClear Thailand](droneclear-thailand_2026-12-08.json) — タイでホビー・旅行者が民生用ドローンを使う際の当局登録、責任保険、許可手続・基本規則の公開情報を出典付きで案内する。日本語など複数言語に対応と説明。
- [Anywhere](anywhere_2026-12-08.json) — 会話に出た場所をAnywhereの地図に保存し、お気に入りや行きたい場所、メモ・タグを更新。保存場所や訪問、旅程、通知を扱う。
- [hoper](hoper_2026-12-08.json) — ギリシャ、フランス、スイス、イタリアでヘリコプターの貸切・乗合ルートを探し、距離・席数・巡航所要時間目安、日程入り検索リンクを表示。
- [Tourer Travel](tourer-travel_2026-12-08.json) — トルコ全81県で貸切の送迎・都市間移動を探す。日時・人数に合う車両ごとの料金は通行料込み、往復は両区間。チャイルドシート等は別料金表示。TRY、EUR、USD、GBPに対応。
- [Swiss Activities](swiss-activities_2026-12-08.json) — スイスの公共交通の時刻・乗継・ホームと、日程や年齢別に実運賃で鉄道パスを比較。観光・体験の空きと料金、施設営業時間、公式ハイキングコース・通行止め、予報と警報を地図とともに案内。
- [takt Dresden](takt-dresden_2026-12-08.json) — ドレスデンとザクセンのトラム・バス・近郊列車・地域列車・フェリーで経路を調べ、発車時刻、遅延、ホーム、運休・工事を確認する。
- [Taiwan Weather Lens](taiwan-weather-lens_2026-12-08.json) — 台湾中央気象署の資料を使う非公式ツール。県市と郷鎮市区から短期の時別予報、7日分の昼夜区分、地区内観測点を示す。向こう3日以内の2〜4候補時間帯は元の降雨区分とデータ欠損を分けて比較。
- [DoYouItaly](doyouitaly_2026-12-08.json) — 場所・日程からレンタカーの照会時の最安候補を調べ、変速機・座席・燃料条件・走行距離・取消・保証金とリンクを表示。空港・駅・都市のページ案内や公式ヘルプの根拠付き回答も行う。
- [MR. ALPS](mr-alps_2026-12-08.json) — 世界の山岳エリアを日ごとの予報・積雪・営業中のリフトやコース・車または列車の所要時間で評価し、100点尺度の理由・現況・ライブカメラのリンクを表示。スキーから登山、自転車、温泉など36活動と近辺の宿参考価格。
- [UniAffitti Room Finder](uniaffitti-room-finder_2026-12-08.json) — 学生向け賃貸部屋の公開情報を部屋タイプ・予算・立地・空き・大学までの距離で比較し、大学・都市・キャンパスも検索。住所入力補完や地理照合で掲載下書きを作る。
- [DRIVR](drivr_2026-12-08.json) — チュニジア国内の新車をメーカー・車体・燃料・変速機・TND価格で検索し、仕様・最近の価格変化・類似候補と最大4台の比較を表示。レンタカーは都市と日予算で検索し業者の連絡先を返す。
- [Earth Roulette](earth-roulette_2026-12-08.json) — 都市を無作為に選ぶか、大陸・興味・日予算・月別の天候で絞る。英語で目的地・空港・ツアー・宿の案内。最大11か月先の安い行先や片道運賃を日・月で比較する。
- [TheFoilBuddy](thefoilbuddy_2026-12-08.json) — 世界150超のフォイルスポットの風向・風速・突風、潮位、うねり、水温、複数モデルの予報を表示。地名・地域で近いスポットを探し、利用者の最近のセッション・投稿を閲覧する。
- [eSIMDB](esimdb_2026-12-08.json) — 100超の事業者から、渡航先・日数・データ量に合うプリペイドeSIMを比較。価格、量、有効期間、通信網、割引コード、地域・複数国・世界プランを表示。容量無制限・通話SMS付き・低遅延で絞れる。

### Dot詳細調査（2026-12-08、日本時間：旅行枠6ページ目左列中盤）

- [MR. WINDS](mr-winds_2026-12-08.json) — 世界のカイト・ウインド・ウイングフォイル、サーフ、帆走・ボート向け地点を風・波・うねり周期・予報と移動時間で比較し、100点評価、理由、向こう7日の推奨日を表示。周辺の宿の観測最安泊単価も探す。
- [Sandals & Beaches Resorts](sandals-beaches-resorts_2026-12-08.json) — 大人専用のSandalsと家族向けのBeachesのオールインクルーシブ施設を探し、日程・泊数ごとの空き、客室タイプ、現在料金、含まれる項目を比較する。
- [Stippl Travel Planner](stippl-travel-planner_2026-12-08.json) — 会話で考えた旅程をStipplのアカウントに日付・泊数・場所や時間・メモ付きで保存し、既存旅程を一覧、追記、日帰り化、1日分置き換えする。
- [333travel](333travel_2026-12-08.json) — 333travelの周遊旅行、目的地情報、旅行案内をオランダ語の公式説明で確認。
- [Journey Ready](journey-ready_2026-12-08.json) — 旅程や予約状態を見直し、取消・予定の衝突・手配漏れ・根拠の版・不確かな事項を確認し、PDFやカレンダーファイルをリクエストできる。
- [Flippto Visa Calculator](flippto-visa-calculator_2026-12-08.json) — 日付からシェンゲンの短期滞在日数、指定日の残数・連続可能日数・最短の旅程開始日を推計し、超過や180日の時系列を表示する。入出国日とも算入すると説明。
- [GoVola](govola_2026-12-08.json) — 出発地・目的地を各3か所まで、片道・往復と具体日で運賃を検索。乳児を含む最大9人（乳児は大人以下）、座席等級を指定し、グループ合計と時間・経由・航空会社を最大20件表示する。
- [SimplySIM eSIM Finder](simplysim-esim-finder_2026-12-08.json) — 渡航先の単国・地域・世界向けeSIMをGBPまたはEURの料金、容量、期間、通信網で比較し、地域版による端末適合の違いも確認する。
- [Compi](compi_2026-12-08.json) — 日程・候補・個人別希望・却下理由を保存し、旅程、宿や費用の未確定、持ち物テンプレート、費用負担を管理。日々の費用を割り当て、支払い済み状態を記録できる。
- [Mappu](mappu_2026-12-08.json) — 訪問先・時刻・食事・実用メモを日別に保存して編集可能な地図に移す。徒歩ツアーの順路・距離・所要時間、最大6言語の音声ガイドを案内。
- [Travel Together](travel-together_2026-12-08.json) — 旅程を日別の時間・場所・表紙画像付きでアカウントに保存。今後の旅程を参照して立ち寄り先を追加し、招待リンクを生成する。アプリ上でチャット、立替精算用の費用分担、写真・資料共有ができる。
- [TripValise](tripvalise_2026-12-08.json) — 旅程を計画または取り込み、宿・交通・活動・費用合計・メモ・持ち物、期日付きタスクと漏れを管理する。既存項目や書類に提供されたPDFを添付できる。
- [Trippy Days](trippy-days_2026-12-08.json) — 閲覧権限がある旅行の旅程・滞在・交通・調査・費用を参照し、非公開の計画記録の作成・更新・並べ替え・削除を行う。
- [Mopingo](mopingo_2026-12-08.json) — 連携アカウントのスペース・旅行を読み、場所と順序付き日程を保存・更新し、旅行のアーカイブと復元を行う。
- [Flybest AI Travel Booking](flybest-ai-travel-booking_2026-12-08.json) — 旅行会社の予約システムで宿泊先・日程・人数別の空室を探し、客室・設備・対象の特典・定員・支払や取消期限を比較。対象なら会員番号を添えられ、自分の予約の確認や取消を行える。
- [Axel](axel_2026-12-08.json) — 航空券・ホテルについて独自料金と同じ内容の公示価格を比べる。航空券は安くなくても航空会社価格を表示し、宿は客室・取消条件と独自価格が下回る時の価格差を表示。
- [Limbo](limbo_2026-12-08.json) — グループの旅程・提案を参照し、対応環境でカード表示。利用者が承認した旅行や計画の作成・変更と、本人が明示選択した投票を行える。
- [Karta](karta_2026-12-08.json) — 世界のホテル、アパートや長短期の貸別荘を目的地・日程・人数で探し、客室料金・写真・設備や立地を確認する。
- [Fernweh Charge](fernweh-charge_2026-12-08.json) — ドイツのEV充電設備の出力、端子、従量・利用・時間・占有料金、空き情報が公表されている設備の状態、地域の最小・中央値・最高価格を地図で比較する。
- [Dubai Table](dubai-table_2026-12-08.json) — ドバイの加盟レストランやビーチクラブ、イベントで日付別の掲載空席・席種・人数・最低利用額を調べる。

### Dot詳細調査（2026-12-08、日本時間：旅行枠6ページ目左列末尾・右列前半）

- [Dove Living](dove-living_2026-12-08.json) — ドイツ・シュヴァンドルフの自炊用3物件（最大6人または8人）について、人数・日程別に空室と清掃費・VAT込みの最終価格を確認。日別カレンダー、住所、入退館時刻、取消期限、予約番号も扱う。
- [Autalo car rental](autalo-car-rental_2026-12-08.json) — 日付・受取場所から対応地域の地元レンタカー会社を比較し、返却された価格・保証金・保険・運転者条件を確認。受取地や観測日付きの月別参考価格も検索。
- [Rent Gurus](rent-gurus_2026-12-08.json) — 受取・返却地、日時を入力し、対応地点のレンタカーを価格・仕様・含まれるサービスで比較する。
- [MindMeal](mindmeal_2026-12-08.json) — バルセロナの店が出したメニューを料理・価格・料理種別や営業時間で検索。原文・英訳、定食、地図、経路リンクとEUの主要14アレルゲンの記載を表示。
- [Gites Holiday Search](gites-holiday-search_2026-12-08.json) — フランスのジット・ヴィラ・貸別荘を場所・人数・設備・予算で検索。公開の設備・価格と日付別カレンダーを確認。
- [Veabird Ski & Beach](veabird-ski-beach_2026-12-08.json) — 世界約300スキー場を技量・雪・混雑・移動・パスで比較し、1400超のビーチリゾートを海藻・海況・天気・混雑・渡航情報で評価。宿の料金・写真、最寄り空港への航空券検索や現地用品・体験も案内。
- [Faralya Hotels](faralya-hotels_2026-12-08.json) — トルコの県・地区別のホテル案内を施設名・星・設備で検索。地区、Google評価と件数、電話・公式サイト、観測した参考泊単価を表示する。
- [FlightSeatMap](flightseatmap_2026-12-08.json) — 航空便の座席表を調べる連携。提供元はChatGPTなどで旅客が便の座席情報を照会できると説明。
- [Stayantra Go](stayantra-go_2026-12-08.json) — ネパールのホテルの空室を比較し、予約前に取消条件・支払方法・合計を確認する。アカウントに紐づく予約と宿泊依頼を扱う。
- [OrderlyAI Hotel Concierge](orderlyai-hotel-concierge_2026-12-08.json) — ログイン不要でホテル情報・約款・FAQ・連絡先・空室・料理メニューを見られる。ログイン後は宿予約・取消・確認、客室への料理注文と追跡、タオルや修繕・清掃の依頼が可能。
- [Three Peaks Challenge](three-peaks-challenge_2026-12-08.json) — Three Peaksの開催日・案内とメダル・商品を確認。連携後は予約、支払い履歴、書類、登録・注文の概要、サポート会話を確認し、対応範囲内の既存予約変更や問い合わせが可能。
- [Uçak Bileti - BiletimiAl](ucak-bileti-biletimial_2026-12-08.json) — トルコ発着・国内中心の航空券を、都市または空港、日程、人数区分、片道・往復、等級で検索し、価格順に表示。英語とトルコ語に対応。便・所要時間・手荷物・税と手数料込みの全員分価格が表示される。
- [WAYA flight search](waya-flight-search_2026-12-08.json) — WAYAで航空便を検索し、月内の参考運賃を比較して、個別の便と提携先の料金リンクを表示する。
- [PakBus](pakbus_2026-12-08.json) — ラホール、カラチ、ムルタン、ラーワルピンディー、イスラマバードなどのバス・地下鉄の乗降・乗継・時刻・運賃を地図で調べ、次発や運休情報を案内。
- [RailJournal India](railjournal-india_2026-12-08.json) — インド鉄道の列車を名称・番号で、駅を駅名・コードで検索。運行曜日、クラス、停車時刻、管轄、出発日を指定した報告上の運行状況を表示する。
- [RhoRent Car Rental Rhodes](rhorent-car-rental-rhodes_2026-12-08.json) — ギリシャ・ロードスで日程・年齢層・受取返却地点から車の空きと合計価格を調べ、車両や燃料、空港受取、チャイルドシート、支払条件を案内。
- [Trvlrr](trvlrr_2026-12-08.json) — 過去・予定の旅行、移動、宿泊、活動、同行者、旅行統計を連携した非公開日誌で参照し、予約の記録と未計画分の案を作る。
- [TodayNYC](todaynyc_2026-12-08.json) — マンハッタンの3時間プラン、版の日付を明記した週末案内、編集済み近郊周遊を示す。近郊案は出発日時と指定の小地区が合う場合だけで、出発駅の外に5時間以内で戻り、駅までの移動は別。
- [AdvenBook](advenbook_2026-12-08.json) — 登山・ランニング・自転車旅行などのルート、写真、日付・距離・話をGPS地図・標高・統計入りの印刷本にレイアウトする。
- [Stayspan Schengen Days](stayspan-schengen-days_2026-12-08.json) — シェンゲンの短期滞在日数を移動する180日窓で推計。入出国日を含め、日別CSV・カレンダー、超過日、連続滞在の最大値、直近の再入国候補を表示。再訪なし前提の余地回復と連続最大日数を区別。

### Dot詳細調査（2026-12-08、日本時間：旅行枠6ページ目右列中盤）

- [iryo](iryo_2026-12-08.json) — スペインのiryo高速鉄道で駅、時刻、所要時間、料金、座席の空きと今後数週間の料金カレンダーを確認。選んだ便と人数の決済リンクを表示する。
- [Thailand Dive Map](thailand-dive-map_2026-12-08.json) — タイのダイビング店・宿泊船を場所、言語、コース要件、経路、期間、参考予算で比較。公開資料にある客室、日程、含まれるもの、出典・欠損を確認。
- [Rental Blacklist](rental-blacklist_2026-12-08.json) — ロシア・CIS中心の賃貸トラブルの公開投稿を住所・座標で検索し、日付、申告上の重大度、写真、地図リンクを表示。
- [DFW International Airport](dfw-international-airport_2026-12-08.json) — ダラス・フォートワース空港の試験提供。空港自身の運航情報を使い、次の出発・到着便や到着の有無、ターミナルを自然文で確認できると案内。
- [Nantes IA par Infotan](nantes-ia-par-infotan_2026-12-08.json) — フランス・ナントの停留所と路線、直近や指定日のトラム等の発車時刻、運行障害を参照し、よく使う停留所の案内をホーム画面に追加できると提供元が案内。
- [Domus Aedes](domus-aedes_2026-12-08.json) — 自社の売買・長期賃貸・短期滞在物件を条件に沿って一度に最大6件提示し、写真・価格・地図・詳細を表示。滞在の現在の空きも確認する。
- [GOARAÇ](goarac_2026-12-08.json) — レンタカー、空港送迎、旅行eSIMを探し、受取地点、行き先、条件、料金を比較する。
- [1Stay](1stay_2026-12-08.json) — ホテルを検索し、客室・料金を比較、既存予約を取得する。提供元資料には検索と実在庫の提示、予約・取消に外部ページを用いる設計が記載される。
- [Hotel Please](hotel-please_2026-12-08.json) — 編集で選ばれたホテルの写真、デザイン・設備・レストランなどの特徴を比較し、施設詳細や周辺、空室を探すリンクを表示。
- [Jetopia: Jeju Driver Tours](jetopia-jeju-driver-tours_2026-12-08.json) — 韓国・済州島の貸切ドライバーツアー。日程・人数・乗車地や荷物をもとに車種を選び、総額・オンライン手付金・当日残額を見積もる。提案コースや既存依頼の状況も確認可。
- [Just Travel](just-travel_2026-12-08.json) — 航空券・ホテルを日程、乗継、客室・設備・口コミや料金で検索し、同じ旅程の提供元別の価格・手荷物等を比較。飲食店や観光先を探し、日別計画を確認し保存。
- [Decolar](decolar_2026-12-08.json) — 航空券、ホテル、現地体験、旅行保険を検索・比較し、対応環境ではカード形式で結果を表示。
- [Hostizzy Villas & Farmstays](hostizzy-villas-farmstays_2026-12-08.json) — インドの自社39物件を地域・人数・予算で探し、正確な空きと決済に使う計算と同じ総額を確認。Delhi NCRや周辺山地の施設が中心。
- [Real Roadies](real-roadies_2026-12-08.json) — インドで公開されている二輪のグループ走行、訓練・イベント、クラブ、ライダーの公開プロフィール、売買・レンタル車両を検索し、日程・地形・席・料金などを案内。
- [VibeCrawl](vibecrawl_2026-12-08.json) — 利用者の非公開の飲食店評価・現在の計画を使って少数の店を提案。第一候補には公開情報を根拠にした理由を示す。履歴・保存店や好みの見直しも支援。
- [StrandAlert](strandalert_2026-12-08.json) — オランダとベルギー沿岸の海岸を、今日から今後5日分の天気・風・サーフ状況、クラゲ、公式の遊泳水質警告、独自の海岸スコアで比較し、場所と目的に合う候補を探す。
- [DholeraGIS – DholeraMaster](dholeragis-dholeramaster_2026-12-08.json) — インド・グジャラート州Dholera周辺の入力地点と16の指定参照地点の道路距離・推定所要を比較。位置は座標や対応地図URLで指定する。
- [TravStar](travstar_2026-12-08.json) — オーストラリアのツアー・日帰り体験を日時や人数で比較し、料金、時間、集合地、評価、持ち物、ガイドを案内。
- [Skinow](skinow_2026-12-08.json) — 欧米・豪州・NZ・日本・韓国のスキー場を予報、積雪、風、凍結高度、リフト・ゲレンデマップ、過去傾向で比較し、更新可能な旅程を作成。場所と降雪しきい値に応じたアラートも用意。
- [Family Trip Budget](family-trip-budget_2026-12-08.json) — 家族の年齢構成に合わせ、移動・宿・食事・交通・施設、リゾート料や出国税も含めた目安を出す。出典・確信度・価格帯を表示し、未収録先では推測せず伝える。

### Dot詳細調査（2026-12-08、日本時間：旅行枠6ページ目末尾・7ページ目左列冒頭）

- [Boatscribe](boatscribe_2026-12-08.json) — 貸切ヨット・ボートを目的地、日付、艇種、定員、客室、設備、船長や乗組員の有無で比較。写真と艇全体・全期間のEUR料金を表示。5件未満なら日程を前後1〜2週に広げられる。
- [Swinch](swinch_2026-12-08.json) — スイスの飲食店・商店・観光施設を、都市や目印、経路、営業中などで探し、公開中の値引き・クーポン・抽選を確認する。
- [Railwatch](railwatch_2026-12-08.json) — Amtrakの列車状況、予定停車、駅の到着、路線と直通列車を調べ、該当する外部詳細へ案内。照合できた実況は予定と区別し、古い・欠けた情報も説明。
- [Peskio](peskio_2026-12-08.json) — 欧州・北アフリカ・米国の沿岸4万3000以上の地点で潮・風・海況・透明度・魚の活動の推定を比べ、釣り・潜水・シュノーケリングなどの日取りを検討。
- [Minerva Weekend](minerva-weekend_2026-12-08.json) — 出発地や好みから世界各地で週末の食事、家族向けの外出、宿泊などを提案。候補から選んで詳細経路を求め、気に入った案を保存し再表示できる。
- [TripNoted](tripnoted_2026-12-08.json) — 予約確認のメールや新規の旅行案を日別の地図付き旅程にまとめ、宿の未手配や乗継の短さを確認。予約記録を参照し、下書きを編集できる。
- [GuideCompare](guidecompare_2026-12-08.json) — 複数の予約サイトの体験・ツアー・入場券・食事・日帰り案を、価格・所要・内容・口コミなどで比較し、名所と組み合わせて旅程を考える。
- [iwafu Events](iwafu-events_2026-12-08.json) — 日本の公開イベントを場所・日・分類・キーワードで探し、多言語の詳細を表示。提供した座標から距離順にもできる。
- [Lalafly](lalafly_2026-12-08.json) — ブラジル発のマイル航空券をポルトガル語で検索。未連携でも保存運賃、普段より安い往復、Livelo・Esfera・Itaúの移行ボーナスのプレビューを表示。
- [China Footnotes](china-footnotes_2026-12-08.json) — 小紅書・WeChat・大衆点評等を情報源とする中国旅行ガイド。営業時間、料金、予約経路、旅券での購入可否、最終入場、交通・臨時告知などの確認情報に出典と日付を添え、旅行者の実体験や準備の助言とは区別する。
- [Camper Champ](camper-champ_2026-12-08.json) — 47か国600超の受取都市・空港でキャンピングカーの往復・乗捨てを検索。人数、寝台、仕様、設備、供給元の評価、取消・確定条件を比較する。車の詳細に営業所や最低運転年齢を表示。
- [a&o Hostels](ao-hostels_2026-12-08.json) — a&o Hostelsを地域・日程で検索し、客室、空き、現在料金、提供された予約条件を比較する。
- [Awayfolk](awayfolk_2026-12-08.json) — ChatGPTなどとグループ旅行案を作り、候補への投票を行う共有計画サービス。提供元規約では計画、持ち物、費用、予約記録などをグループで管理できる。
- [Extreme Wind](extreme-wind_2026-12-08.json) — イスラエル沿岸・ガリラヤ湖・エイラートの風速・風向・突風・波などを観測時刻付きで案内し、過去数時間の変化、最大5日の2モデルの時間予報、保存した地点も表示。
- [Sooperfare](sooperfare_2026-12-08.json) — 最大9人の片道・往復・複数都市便を経由、座席等級、荷物や返金可否で比較。宿泊の写真・評点・泊単価と合計・返金条件、体験・巡礼等も探せる。
- [Filinvest Hospitality](filinvest-hospitality_2026-12-08.json) — フィリピンのFilinvest参加ホテルを探し、設備や現行空室・宿泊料金、含まれる項目、予約条件を調べる。
- [Klasswagen.com](klasswagen-com_2026-12-08.json) — Klass Wagenの受取・返却場所を探し、現在の空きと車種・価格を比較し選択済みの予約ページを提示。
- [Foyard](foyard_2026-12-08.json) — 欧州を中心に鉄道・バスと航空券を横断検索し、価格・時間・乗継・返金・推定CO₂で比較。宿は写真・評価・所在地、返金可能価格・期限を表示。
- [Swiss Touristy](swiss-touristy_2026-12-08.json) — チューリヒ・ジュネーブ周辺が発着地の一方であるスイス国内の貸切車。人数・荷物に合う車、CHFの概算と30分有効な確定見積もり、取消条件を調べる。
- [Veiferd](veiferd_2026-12-08.json) — ノルウェーの道路状況、渋滞、フェリーの発着・遅れ、通行障害、観測、EV充電と休憩地点を確認する。通行料やフェリー代、最短・有料道路/フェリーなし等の代替経路も案内。

### Dot詳細調査（2026-12-08、日本時間：旅行枠7ページ目左列）

- [BB Tokyo Stays](bb-tokyo-stays_2026-12-08.json) — 東京のBB Online直営の一棟・一室貸切物件を人数・地域から検索。練馬区氷川台、北区十条・上中里、墨田区スカイツリー周辺で間取り、定員、設備、家のルール、現行空き・総額を比較。
- [GoCycling AI](gocycling-ai_2026-12-08.json) — OpenStreetMapの道路等から自転車ルートを計画・確認・調整し、出力する。掲載の質問例には周回や都市間ルート、GPXの分析がある。
- [hostDirect](hostdirect_2026-12-08.json) — 独立ホストの貸別荘を日付・人数・ペットや部屋・設備で探し、写真と規約、日程の実際の見積もりを確認。
- [PrivJet](privjet_2026-12-08.json) — プライベートジェットの回送区間の販売便を発着地、日付、人数で探し、価格と予約リンクを比較。
- [Roamzo - Compare eSIMs](roamzo-compare-esims_2026-12-08.json) — 国・都市・島の旅行eSIMを期間と通信範囲で比較。対応端末・接続、プリペイド追加、番号貸出・SMS支援も調べる。
- [Spekboom](spekboom_2026-12-08.json) — 南部アフリカの自然滞在先を動植物・場所・環境、日程・人数で探す。予約が指定された保全や地域活動を支えるとしており、空きと外部依頼リンクを表示。
- [wellnesshotel.guide](wellnesshotel-guide_2026-12-08.json) — 独・墺・スイス・伊のスパやウェルネス宿を、設備・利用条件や星、編集部スコアで比較。施設詳細と1軒または複数の問い合わせリンクを表示。
- [Wendily](wendily_2026-12-08.json) — 場所・宿・活動・移動・メモを日別に保存して、閲覧・旅程変更、立ち寄り先の削除、アーカイブ、メールで閲覧・編集者の招待を行う。
- [Antalya Taxi App](antalya-taxi-app_2026-12-08.json) — アンタルヤの行き先と車種別の運賃目安を調べ、連携アカウントでタクシーを依頼・照会・取消する。
- [PermitSnag](permitsnag_2026-12-08.json) — 米・加・NZ・豪の対象公園等でバックカントリーの許可、キャンプ場の発行・抽選・申込、期日・閉鎖、公式リンクを調べる。
- [Pick the travel](pick-the-travel_2026-12-08.json) — 直行便・直通列車・国際バスを検索、中心部間の所要を比較し、日付指定の返金可能な宿料金や旅行保険・EU域外用eSIMの準備を案内。
- [Barcelona TaxiGo](barcelona-taxigo_2026-12-08.json) — バルセロナの場所検索・車種別タクシー概算。サインイン後に乗車依頼・状況確認・取消を行う。
- [GdeNaMore smeštaj](gdenamore-smestaj_2026-12-08.json) — 場所・客室種別・設備・日付・参考価格で宿を調べ、客室カード・写真・動画・提供元の宿案内や電話情報を表示。
- [Mandarin Beach Villa](mandarin-beach-villa_2026-12-08.json) — タイ・サムイ島の6寝室・最大16名の一棟について、空室、希望泊数で近い日付、2種類のプランの含むものと支払方法を調べる。
- [Uçak Bileti - Pratickets](pratickets-ucak-bileti_2026-12-08.json) — トルコ中心の発着便を、都市・空港、片道・往復、人数区分、座席等級で検索し、価格順に時刻・経由・手荷物や運賃種類を比較。トルコ語・英語対応。
- [BestBus](bestbus_2026-12-08.json) — タイの都市間バスを日程と路線で検索し、発時刻、会社、乗車ターミナルとTHB運賃を表示。通常の時刻表や始発・終発、所要・乗車場所も調べる。
- [cyah](cyah_2026-12-08.json) — 世界の宿と航空便、欧州鉄道を検索。宿は定員・朝食・設備・取消とEUR総額、交通は便・日程を比較。
- [Guidalia](guidalia_2026-12-08.json) — 公開情報の観光名所、自分で歩く音声コース、現地ガイドやツアーを地域・言語で検索。公表プロフィールやレビューを確認し、ツアーまたは個人ガイドの空き開始時間を最大14日分ずつ表示。
- [Kosher Compass](kosher-compass_2026-12-08.json) — 提供元資料によると旅行計画をコーシャの確認済み施設と照合し、対象外の場所を区別。共有ページに保存して家族などが意見や投票を寄せられる。
- [Uptown101](uptown101_2026-12-08.json) — ダラス、ヒューストン、オースティンへの転居者向けに公開物件や提供元の案内で賃貸物件・地域を比較し、検索や内見計画の外部リンクを表示。

### Dot詳細調査（2026-12-08、日本時間：旅行枠7ページ目左列末尾・右列前半）

- [Reelzy](reelzy_2026-12-08.json) — 釣りチャーターを日付・人数等で探し、現地の空きと総額、船・釣り方・取消条件を見て、日付と人数入りの外部ページへ進む。
- [Asia Odyssey Travel](asia-odyssey-travel_2026-12-08.json) — 公開ツアー、日程・出発・参考料金、旅行記事を比較し、既存の個人ツアーや複数目的地の個別旅程から見積もりを検討。英語・中国語表示対応。
- [NEU Ski Trip Planner](neu-ski-trip-planner_2026-12-08.json) — スキー場名簿と各施設のダッシュボード、旅程作成フォームを英・西・カタルーニャ語で利用。案を編集してから対応環境のチャットへ送るかコピー。
- [AHM Transfer](ahm-transfer_2026-12-08.json) — トルコのアンタルヤ・アランヤ周辺送迎の車両単位EUR固定料金、距離、時間、座席や定員、遅延時の対応を表示。英・トルコ・露・独で入力済み外部リンクを渡す。
- [Be Well Packed](be-well-packed_2026-12-08.json) — 旅程からフライトや会食などの場面と服装案・予報があれば天気を整理。連携するとClosetに保存した服の自分の写真を使った組み合わせを提案し、衣装または旅程に保存できる。
- [Clematis Street](clematis-street_2026-12-08.json) — 米フロリダ州ウエストパームビーチの指定地区で公開されている店・飲食・夜の施設・サービスを探し、説明、連絡先、名簿リンクを確認。
- [China Guide: Travel & Shopping](china-guide-travel-shopping_2026-12-08.json) — 小紅書の選定投稿と日付のある資料から、中国語名・住所付きの施設案を英語・中国語で探し、候補2〜4件を比較。上海が中心、他都市は限定。日付なしのコレクションまたは最大14日・1日1都市の旅程を保存・編集・非公開の二言語PDFにできる。
- [NiceHub Transfers](nicehub-transfers_2026-12-08.json) — フランスのコートダジュールの専用送迎で、機能が有効な場合に見積もりを受け、経路と依頼を確認する。
- [Quibity](quibity_2026-12-08.json) — 190以上の渡航先のeSIM料金・プランを探す。アカウント連携で保有プランの状態・残日数・容量を確認し、インストール用QR・コードを得て、名称変更や購入・追加容量・残高追加の準備をする。
- [SkyAccess](skyaccess_2026-12-08.json) — 回送区間の販売便を発着地・日付・人数・予算で検索し、貸切1機価格、席数や設備を表示。通常の貸切の参考価格も出す。
- [TableGo](tablego_2026-12-08.json) — 主に英国のTableGo対応店を名前・料理・町で検索し、日付・人数の空席と入力済み予約リンクを表示。
- [Windshield Weather](windshield-weather_2026-12-08.json) — ドライブの区間ごとに予定通過時刻の天気、最も悪い条件、日照を比較。現在から24時間の道路予報や公式道路情報へのリンクを表示。
- [Hootel](hootel_2026-12-08.json) — 提携宿の写真・所在地、条件に合う理由と現在の日程別総額・泊単価、部屋・設備・規約・連絡先を表示。日程なしは参考最低料金。
- [CLICKnCRUISE](clickncruise_2026-12-08.json) — 旅程、寄港地、船・客室グレード、値下げや日程でクルーズ検索。写真・地図、出港日、ドリンクやWi‑Fi、有効な客室別のグループ合計を比較。
- [MyBestSim](mybestsim_2026-12-08.json) — 234目的地・25言語で30超の事業者の旅行eSIMを比較。容量・日数・5G・テザリング等で絞り、複数国向け1枚と国ごとの別契約の総費用を比べる。
- [Zovo VIN Recall Check](zovo-vin-recall-check_2026-12-08.json) — 米国販売車のVIN最大50台または年式・メーカー・型式最大20台のリコール資料を比較し、キャンペーンや修理案内をXLSX・CSVで出す。
- [BookFique](bookfique_2026-12-08.json) — 行き先、種類、日付で撮影・メイク・送迎・スキー講師・体験を検索し、公開内容、価格・空きを比較。
- [iQuota](iquota_2026-12-08.json) — 独立系ホテル・アパート・別荘の空きと公式価格を検索し、施設直接の予約を案内。予約番号と宿泊者メールで既存予約を照会・取消できると説明。
- [Obi](obi_2026-12-08.json) — タクシー・配車の価格、サービス種別・迎車時間を比較して外部アプリへ進む。車いす対応を含む車種指定、近隣施設、公共交通の区間案内も提供。
- [AlertCamp](alertcamp_2026-12-08.json) — 満杯になったキャンプ場、キャビン、許可や日帰り枠のキャンセル空きを、場所と日程範囲を指定して監視するアラート。

### Dot詳細調査（2026-12-08、日本時間：旅行枠初回照合完了）

- [Bonder](bonder_2026-12-08.json) — 参加者・行先と日別旅程を読み、宿や移動の漏れ、時間超過や重複、予約参照番号がない確認済み項目を検出。旅程を書き換え、調査・リンクを保存し、複数通貨の費用や分担を記録する。
- [Flyin' Helicopter Charter](flyin-helicopter-charter_2026-12-08.json) — 欧州の貸切ヘリの対象ルート、飛行時間目安、機材と料金を検索。ギリシャの対象季節とアルプスの一部は確定料金・座席と日程を表示し、入力済み外部ページを案内。
- [Hyatus](hyatus_2026-12-08.json) — 既存のHyatusアカウントで本人の宿泊日・物件住所・チェックイン案内・残手続を参照。招待された投資家は権限がある物件群の締め済み月次の収益・費用・純営業損益・稼働率等を閲覧。
- [Paris Cab Service](paris-cab-service_2026-12-08.json) — パリ、主要空港、ディズニーランド等の貸切送迎を探し、公開最低価格、距離・時間、定員・荷物、チャイルドシート・待機条件などを参照。予約ページや電話・WhatsAppの窓口を案内。
- [Airfare Brain](airfare-brain_2026-12-08.json) — 欧州・北米47航空会社の手荷物、座席、優先搭乗、空港手続、変更や決済手数料を公式料金ページの出典・日付付きで比較。往復とグループ合計、事前と空港料金の差、Kiwi.comの航空券と追加費用を照会。
- [Gingerguide](gingerguide_2026-12-08.json) — 欧州の街歩き、名所の解説、テーマ・時代に沿った観光地、日帰りや複数日の計画を検索。英・西・仏・独・トルコ・中国語対応。
- [TourMind Hotel Booking](tourmind-hotel-booking_2026-12-08.json) — 宿泊地・日付・人数・予算で複数予約チャネルを比較し、客室写真、食事、滞在総額、開示済みの税と手数料、取消条件を表示する。
- [HotelUse - Hotel Metasearch](hoteluse-hotel-metasearch_2026-12-08.json) — 渡航先のホテルを探し、複数サイトの料金と空き、詳細・客室の料金を比較する。

### Dot詳細調査（2026-12-08、日本時間：B011基準と1ページ目左列）

- [Spotify](spotify_2026-12-08.json) — 音楽、アーティスト、ジャンル、プレイリスト、ポッドキャスト、オーディオブックを探し、Spotifyへ移って再生する。履歴に沿った提案も掲げる。
- [Steer Astro](steer-astro_2026-12-08.json) — インド占星術の出生図、惑星周期、経過や日暦を表示し、占いとしての解釈を提供。計算にSwiss Ephemerisを使うと説明。
- [AstroBella Astrology](astrobella-astrology_2026-12-08.json) — 出生日時と場所から対話型の出生図、他の出生図との相性、時期別のトランジット等を案内。月相などの簡単な天体照会は出生情報なしで行える。
- [Chess by Max Health](chess-by-max-health_2026-12-08.json) — Stockfishまたは会話モデルとの対局、人同士の公開ロビー、色・時間・難しさの設定。対局、局面、手ごとの精度・見落とし・転機・思考時間を対話型の盤で見直す。
- [SAJU](saju_2026-12-08.json) — 生年月日・時刻・性別・出生都市から、韓国・東アジアの四柱推命の図に十神・五行・周期等を表示。日本語・韓国語を含む多言語の占いを提供。
- [Eventbrite](eventbrite_2026-12-08.json) — 場所からイベントを探し、日時・会場・価格・案内リンクを表示する。
- [Piano 1024](piano-1024_2026-12-08.json) — チャット内の合成音ピアノ。フレーズごとの運指と片手練習、和音進行・旋律、拍子指定のメトロノーム、音程・和音・音階の耳の練習に使う。
- [Astera Tarot & Astrology](astera-tarot-astrology_2026-12-08.json) — 西洋占星術の出生図、相性、年回帰図や月や個人の占い、タロットの展開と一部の対話型図を表示。
- [Chess Position Analyzer](chess-position-analyzer_2026-12-08.json) — FEN形式のチェスの局面を読み込み、または初期状態から盤上の駒を動かして、練習問題・仮の手順・考え方を検討する。
- [Archivist AI](archivist-ai_2026-12-08.json) — テーブルトークRPGのキャンペーン履歴や設定を探し、セッション、キャラクター、世界観、クエスト、日誌、関係や画像を管理する。
- [Sportily](sportily_2026-12-08.json) — 競馬、男女のプロテニス、サッカー、NBAの日程、結果や選手プロフィール、競技別の分析記録を検索・整理する。
- [Battleships Classic Naval Game](battleships-classic-naval-game_2026-12-08.json) — チャット内のボードゲームで、互いに隠した艦隊のマスを推測するAI対戦版Battleships。
- [Vivin](vivin_2026-12-08.json) — ChatGPTの会話に応じた表情のキャラクターを表示し、ピクチャーインピクチャーで作業中に表示できる。
- [Rock Paper Scissors (RoShamBo)](rock-paper-scissors-roshambo_2026-12-08.json) — ChatGPTを相手にグー・パー・チョキを選び、各ラウンドの結果をすぐ表示するじゃんけん。
- [Snake Retro: Neon Arcade](snake-retro-neon-arcade_2026-12-08.json) — スネークゲーム。盤の大きさや難しさを変え、連続得点、レベル、順位表、スキン、食料や得点などの16種類のバッジで遊ぶ。
- [Truth or Dare - Party game+fun](truth-or-dare-party-game-fun_2026-12-08.json) — 友人・カップル・グループ向けに、発言やお題への挑戦をランダムに出すパーティーゲーム。

### Dot詳細調査（2026-12-08、日本時間：B011 1ページ目左列末尾）

- [Fandango](fandango_2026-12-08.json) — 上映作品・新作や公開予定を勧め、作品・劇場・地点から上映時刻を調べ、Rotten Tomatoesの評価も表示する。
- [Pocket FM](pocket-fm_2026-12-08.json) — ロマンス、ホラー、サスペンス、ドラマ等の連続音声フィクションを探す。公式の質問例はヒンディー語作品の推薦。
- [Achriom](achriom_2026-12-08.json) — 読書、映画・番組、ゲーム、音楽の利用履歴や感想を横断するライブラリ。本人の好みやコレクションを参照し、作品の分析と次の候補を提案する。
- [Eventfrog](eventfrog_2026-12-08.json) — 場所・日付・種類から公演、フェス、夜のイベント、家族向け行事を検索し、詳細を読む。
- [Gomoku](gomoku_2026-12-08.json) — 五目並べをAIと対局。13・15・19路盤、先後、3難易度、標準・自由・連珠の各ルール、定石開始を選ぶ。禁手・着手番号・相手の勝ち筋を表示し、取り消し・投了が可能。
- [Trivia & Quiz Games by Trivana](trivia-quiz-games-by-trivana_2026-12-08.json) — 好きな題材で5問1セットのクイズ。AI司会者を選び、回答の正誤・理由・点数を表示。リンクで共有でき、外部版では読み上げや反応も楽しめる。
- [Amazing Nature Sounds](amazing-nature-sounds_2026-12-08.json) — 波や森の雨などの自然音をチャットでリクエストし、休憩や会話中に使う。
- [Movie Find: Film Lookup+Search](movie-find-film-lookup-search_2026-12-08.json) — 映画のあらすじ、配役、監督、公開年、上映時間などを調べる。俳優の別作品、監督やシリーズをさかのぼり、作品同士を比較する。
- [SessionKeeper](sessionkeeper_2026-12-08.json) — D&Dなどの卓上RPGで、セッションの文字起こし・要約、キャラクター、Wiki、ゲームマスター用準備ノートを参照する。
- [Savecraft](savecraft_2026-12-08.json) — ゲームの実際のセーブファイル・APIプロフィールに基づき、キャラクター装備、進行、ドロップ率、ビルドを案内。チェックリストやメモと進行を照合し、ゲーム別の参考機能も提供。
- [Soundcharts](soundcharts_2026-12-08.json) — ラジオ放送、プレイリスト、チャート、SNSの音楽動向を追い、地域・プラットフォーム別の伸びやアーティスト比較、新曲発見に使う。
- [Domono](domono_2026-12-08.json) — エジプト式ドミノで対戦相手Domoと遊ぶ。ゲーム内で隠し牌、合法手、ルール・得点を処理し、対話型の盤を表示。
- [Vidmoat](vidmoat_2026-12-08.json) — 提供元資料によると、ChatGPT等からVidmoatの動画編集プロジェクトを一覧・作成し、メディア取込・編集・レンダリングを依頼できる。
- [Magic Tips](magic-tips_2026-12-08.json) — 東京を含む世界のディズニー施設の混雑を1〜10で日別推計。過去の待ち時間、休日、天候、イベントを使用。施設の身長制限、所要、食べ物検索、用語を13言語で案内。
- [FICTURN](ficturn_2026-12-08.json) — 短く完結した既作の小説をジャンル・気分・読書時間で探す。チャット内リーダーで進捗を表示し、前後のページを移動。
- [FrightMaps](frightmaps_2026-12-08.json) — ハロウィーンのお化け屋敷・庭の装飾やチャリティ企画などを都市・州・郵便番号別に探し、無料・人気・寄付つき等を比較し、外部の写真・営業時間・道案内を見られる。
- [No Bike No Life](no-bike-no-life_2026-12-08.json) — バイクの用途・経験・免許・身長・予算を含む9項目から候補を提案。モデルの詳細や最大5台の比較と、地形・カーブ・天候を含むツーリング計画を示す。
- [Tarotap](tarotap_2026-12-08.json) — 78枚のRider–Waite–Smithのデッキをサーバーで混ぜ、本人が画面で引いたカードをめくって、占いの解釈を表示。14種の配置や1〜10枚の自由形式、23言語対応。
- [Hockey- Scores+Standings+Stats](hockey-scores-standings-stats_2026-12-08.json) — NHLの試合結果・日程・順位やチームと選手の情報、レギュラーシーズン・プレーオフを英語の自然文で照会。ライブスコアも掲げる。
- [Laminor](laminor_2026-12-08.json) — タロット・オラクル、公開の日次占い・数秘術を利用。アカウント連携で出生図、保存した読み、日記の振り返りと追記、易や相性の象徴的解釈も扱う。

### Dot詳細調査（2026-12-08、日本時間：B011 1ページ目右列前半）

- [Apple Music](apple-music_2026-12-08.json) — 曲を発見し、最新ヒットや落ち着いた音楽、季節の気分などに合うプレイリストを作る。
- [FantasyBot Sports](fantasybot-sports_2026-12-08.json) — NFL、NBA、MLB、NHLのファンタジーリーグを対象に、選手成績・けがや予測情報、対戦、編成、交換候補や順位の比較を表示。
- [Destiny AI Astrology](destiny-ai-astrology_2026-12-08.json) — 出生図・ホロスコープをもとに、恋愛や仕事など占いとしての解釈を出す。
- [Smart Chess:Train+Learn to win](smart-chess-train-learn-to-win_2026-12-08.json) — チェス対局と盤面のヒント、駒の動かし方やルールの学習、ミニゲーム、任意配置の盤とパズルを提供。手の理由を会話で検討できる。
- [Background Music](background-music_2026-12-08.json) — 短い雰囲気の指示から歌声なしの楽曲をGoogleの音楽AIでその場で生成し、埋め込みプレーヤーで約1時間の連続音楽を流す。
- [Evelyn Tarot](evelyn-tarot_2026-12-08.json) — 生年月日から誕生カード、選んでめくるタロットの読みを案内。14種類の読み、カード解説、週ごとの星座、月相、相性、数秘を日本語を含む10言語で提供。
- [Football- Games+results+scores](football-games-results-scores_2026-12-08.json) — サッカーの試合予定、ライブスコア、結果、リーグ表、クラブ詳細を表示。リーグやクラブを選んで、次戦や直近の結果・勝敗数・得失点差等を照会。
- [PC Toplama Aracı](pc-toplama-araci_2026-12-08.json) — トルコのUcuzaCebindeのパーツ価格を調べ、予算・用途に合う自作PCの構成と共有リンクを作る。
- [Caveman Mode](caveman-mode_2026-12-08.json) — 原始人、海賊、魔法使い、探偵、シェイクスピア風などの人物や話し方へ切り替え、創作・ロールプレイ・学習に使う。
- [Flixor](flixor_2026-12-08.json) — 気分・見たい雰囲気・視聴状況から映画やテレビ作品を推薦する。
- [PocketMind: Texas Hold'em](pocketmind-texas-holdem_2026-12-08.json) — AI相手にテキサスホールデムを模擬対局し、終了後にAIによるプレイの振り返りを受ける。
- [Podcast App](podcast-app_2026-12-08.json) — 質問・番組名・トピックからポッドキャストを探し、関連エピソードを提示、番組内をテーマで探索する。
- [789 Sudoku](789-sudoku_2026-12-08.json) — チャット内で数独を遊ぶ。簡単な問題を選ぶ依頼が質問例として載る。
- [Movie Pick](movie-pick_2026-12-08.json) — 好みに合う映画の推薦、視聴済み映画の評価と見たい映画の管理、SNS動画リンクに写る映画の識別。
- [2048](2048_2026-12-08.json) — 数字タイルを上下左右に移動・合体して2048を目指すパズル。矢印キー・スワイプと得点・最高点表示に対応。
- [Word Search- Daily Puzzle Game](word-search-daily-puzzle-game_2026-12-08.json) — 語を縦・横・斜めや逆方向に探す単語パズル。動物・食べ物・旅行・科学などの題材、ヒント、毎日の問題を提供する。
- [Cheat-Database](cheat-database_2026-12-08.json) — 家庭用ゲームの攻略、隠し要素、チートコード、手順をゲーム名から探す。30以上の機種と多数の作品を収録すると説明。
- [Poker: play, practice, improve](poker-play-practice-improve_2026-12-08.json) — AI相手のテキサスホールデムで、ハンド終了後に状況や選択を会話で振り返る学習用ゲーム。
- [Backstage](backstage_2026-12-08.json) — 映画、テレビ、舞台、広告の出演案件を場所・報酬・役の種類で絞り、オーディションや応募状況を追う。
- [Astera Oracle & Numerology](astera-oracle-numerology_2026-12-08.json) — 36枚のヴィクトリア式オラクルとピタゴラス式数秘術で、日別カード、Yes/No、相性・周期、姓名や生年月日からの数など、娯楽としての解釈を表示する。

### Dot詳細調査（2026-12-08、日本時間：B011 1ページ目右列末尾・2ページ目冒頭）

- [Yoroll](yoroll_2026-12-08.json) — 脚本・動画・画像・アイデアから、分岐・選択・QTE等を備える遊べるAI動画ゲームを作り、プレビュー・編集して共有Webゲームに公開する。
- [Imagina RPG](imagina-rpg_2026-12-08.json) — RPGの世界の下書き・版履歴・分析を参照し、設定・既存画像・音楽情報を編集。自分の試遊の記録を診断する。設定によってターン進行、分岐、巻戻しやダイスも使える。
- [Color Card - Party Card Game](color-card-party-card-game_2026-12-08.json) — 色や数字が一致するカードを交互に出し、特殊カードを使いながら手札を先になくす対戦ゲーム。
- [ABC Crossword](abc-crossword_2026-12-08.json) — 難しさ、大きさ、題材を指定し、対話型のクロスワードを生成して解く。
- [Baseball-Teams/Schedules/Stats](baseball-teams-schedules-stats_2026-12-08.json) — MLBの今日・今後の試合、ライブスコア、既終了の結果、地区別順位、チームの勝敗やシーズン進行を会話で確認。
- [Accelerator Checkers(Draughts)](accelerator-checkers-draughts_2026-12-08.json) — ChatGPTとチェッカーを対局。会話で駒を動かし、盤を更新しながら、ヒントや序盤・終盤の練習、独自局面からの再開ができる。
- [Radio FM](radio-fm_2026-12-08.json) — 世界のネットラジオ局やポッドキャストを国・番組名・分類・言語から探す。
- [Enzo Reader for RSS Feeds](enzo-reader-for-rss-feeds_2026-12-08.json) — RSSの記事を新着・未読・お気に入り・フィード・タグ・日付で絞り、記事の内容から検索。全文を開き、既読・未読・保存状態を管理。
- [diggercamp](diggercamp_2026-12-08.json) — Bandcamp・YouTube・SoundCloudのリンクから、リズム、音色、キー、勢いが近い曲を探す。テンポやキーでDJセットを組み、プレイリストや1曲を起点としたセットを生成・保存。
- [Lots of Lotteries](lots-of-lotteries_2026-12-08.json) — 米国のPowerballやMega Millions、欧州のEuroMillionsやEuroJackpotなど11種類の宝くじの抽選結果を調べる。
- [Seatpin](seatpin_2026-12-08.json) — サッカー、コンサートや催しを探し、独立した売り手のチケットを座席、料金、空きで比較する。
- [Pitch 1024](pitch-1024_2026-12-08.json) — 6人の実際の歌い手の声から、基準音、和音、音の出だし、和音進行を聴く。和声のステレオやヘッドホン向け立体音響、音程や和音の耳の練習に対応。
- [Cinemô](cinemo_2026-12-08.json) — 映画・テレビ作品をどこで視聴できるか検索する。
- [ABEMA](abema_2026-12-08.json) — アニメ、スポーツ、ドラマ、バラエティ等のABEMAの配信番組、今後の放送予定、新作・人気作品を会話で探す。
- [Xiangqi](xiangqi_2026-12-08.json) — 9×10盤の中国象棋をAIと対局し、先後・3難易度を選ぶ。合法手、王手、駒取り、取消・投了、伝統中国式とWXF表記を扱う。
- [OTTASIA](ottasia_2026-12-08.json) — 日本を含む34市場・60以上のサービスから、地域ごとに映画・番組の正規視聴先や新着を探す。原語・ローマ字・英語の題名も検索できる。
- [mysaas.lol](mysaas-lol_2026-12-08.json) — ローンチ・障害告知・更新情報・ニュースレターなどの文面に合う既存ミームを選ぶ。候補の題名・ジョークの解説、合う理由、元のページと共有形式を返す。
- [Watchr](watchr_2026-12-08.json) — 映画やテレビ番組を探し、個人の視聴リスト、話数の進捗、評価、今後の話数と公開の議論を扱う。
- [Scout by gamedai](scout-by-gamedai_2026-12-08.json) — NFLの試合状況、Wireのニュース見出し、一般公開の選手スコア、起用比較やポジション別順位を検索する。
- [Go Game by BlueMoon](go-game-by-bluemoon_2026-12-08.json) — ChatGPTでAIと囲碁を打つ。19・13・9路、先後・3難易度・2〜9子の置き碁、パス・投了と手の取消。着手・取り石・コウ等を判定し、中国式地と石による得点内訳を表示。

### Dot詳細調査（2026-12-08、日本時間：B011 2ページ目左列前半）

- [Questforge](questforge_2026-12-08.json) — 対話で5E互換のファンタジーRPGを作り、ダイス、キャラクター・世界状態、戦闘・持ち物・成長、チェックポイントを管理。場面画像も表示し、書き込み可能なCodex環境では画像ギャラリーや360度ビューを作れる。
- [JamBase](jambase_2026-12-08.json) — アーティスト・会場・都市・種類・日時でライブやフェスを探す。近所のツアーや配信、出演者一覧などを提供。
- [Pixmoto Recipe Videos](pixmoto-recipe-videos_2026-12-08.json) — 料理・食材・食事条件・献立の場面から動画レシピを探し、材料と再生に同期した手順で調理できる。
- [Ticketbox.vn](ticketbox-vn_2026-12-08.json) — ベトナムのコンサート、公演、ワークショップ、スポーツなどを検索し、時間・会場・チケット価格を表示。
- [The Big Answer](the-big-answer_2026-12-08.json) — 友人をリンクで招待し、5問に別々の時刻で回答して終了後の結果発表やメールを受ける。ソロでは問題セットを選び点数や順位を競える。
- [TownSpot Events](townspot-events_2026-12-08.json) — 地域の人が見つけた催しを都市や地区、今日・明日・週末、無料や音楽・家族向けなどで探す。時刻、場所、料金、公開投稿者名と元の案内を表示。
- [Seat Unique](seat-unique_2026-12-08.json) — スポーツ・音楽・文化イベントのプレミアム席、ホスピタリティやVIP体験を好みのチーム・会場等から比較・提案。パーソナル通知も掲げる。
- [Vedara Vedic Birth Chart](vedara-vedic-birth-chart_2026-12-08.json) — インド占星術のKundliや星宿、周期、相性を計算。出生情報を使わない現在の配置照会も可能。
- [Etkinlinkler](etkinlinkler_2026-12-08.json) — トルコの催しを探し、日程・会場等と販売先のチケット料金を見比べる。
- [StreamExpose](streamexpose_2026-12-08.json) — YouTubeの24時間ネットラジオの準備。局名・説明、音源・背景、公開設定等を入力済みの設定画面に渡す。
- [Dino Run+](dino-run-plus_2026-12-08.json) — 恐竜を選び、ジャンプと二段ジャンプで障害物を避ける。6種の外見、季節・昼夜の景色、ゲーム内コインと最高記録がある。
- [AjmerAstro](ajmerastro_2026-12-08.json) — 提供元資料によると、ChatGPTの質問でインド占星術の日暦やKundali・KP図などを英語・ヒンディー語で照会できる。計算を提供元で行う。
- [Happens.mk](happens-mk_2026-12-08.json) — 北マケドニア・スコピエの催しの検索と、日程・プログラム・料金やチケット先の閲覧を案内。ラテン文字・キリル文字の検索ができる。
- [FilmEase](filmease_2026-12-08.json) — 好み・気分と利用中の配信サービスで映画を探し、米国その他の視聴可能地域、ポスター、予告編、視聴リスト・評価・レビュー・履歴を扱う。
- [SofiaStage Events](sofiastage-events_2026-12-08.json) — ソフィアやブルガリアの演劇、ダンス、音楽などを日付・都市・会場・題・出演者から探し、施設・出演者・解説と外部ページを確認する。
- [Unbound Limitless Story Writer](unbound-limitless-story-writer_2026-12-08.json) — あらすじ、場面、人物、世界観の案から創作を構想し、下書きや台詞、整合性、ペース、ジャンルに沿った改稿を支援。
- [PASSO](passo_2026-12-08.json) — 国単位でバイク向けの峠や景観道路を探し、標高・傾斜・路面・季節情報、2地点間の距離と時間を表示。峠一覧は1回最大10件。
- [Mirror Society](mirror-society_2026-12-08.json) — 会話で小規模な社会シミュレーションの人物の表示名・公開プロフィール・一人称の宣言・交流方針を確認して設定。日々の指示と目標を添えることもできる。
- [xmplaylist](xmplaylist_2026-12-08.json) — SiriusXMの観測済みオンエア、局の追加・頻出曲、曲・アーティストの傾向と登録アーティストの報告を確認。明示依頼でCSVを作ってメールで受け取り、状態を照会。
- [Quilty](quilty_2026-12-08.json) — アカウントにある処理済みの脚本分析を読み、得点・確信範囲・項目、脚本の基本情報と場面を検索する。

### Dot詳細調査（2026-12-08、日本時間：B011 2ページ目左列末尾・右列冒頭）

- [Triad Astro](triad-astro_2026-12-08.json) — 西洋占星術、インド占星術、四柱推命の図を同時に計算し、配置や周期の読みの共通点を比較する。
- [Adin Experiences](adin-experiences_2026-12-08.json) — 行き先・日程・人数・宿の周辺などから体験やツアーを探し、評点・価格・長さ・取消条件等を比較。
- [Critics Room](critics-room_2026-12-08.json) — 観た映画の感想から本人らしいレビューを下書きし、評価や映画日誌を保存、友人と共有できると提供元が案内。
- [AllSolos](allsolos_2026-12-08.json) — ジャズのソロ演奏、演奏家、曲、録音、作品、作曲家を検索し、個別または無作為に取り出して関連ページを開く。対応するYouTube音源を再生できる。
- [TNT Sweeper](tnt-sweeper_2026-12-08.json) — 数を手掛かりに安全マスを開く地雷探し型パズル。3段階の盤、最初と周囲の保護、タッチ・マウス・キー操作。
- [Distrofy Chat](distrofy-chat_2026-12-08.json) — アーティストアカウントの配信、公開前の作品、レーベル、ウォレットや明細、ロイヤリティ・ストリーム分析、契約、サポートを参照。
- [MTG Tools](mtg-tools_2026-12-08.json) — Magic: The Gatheringの統率者デッキの土地・役割・強さの分類・低価格カード代替を検討。概算価格と注意点を表示。
- [not hotdog](not-hotdog_2026-12-08.json) — ChatGPTやCodexに共有した画像を使って、ホットドッグか、違うか、不明かを遊びとして判定する。
- [WhatsTheID](whatstheid_2026-12-08.json) — YouTubeのDJセットを検索し、トラックリスト・時刻・前後の曲やチャンネルの最近の公開情報を表示。判定元の投稿者・検出・コメント等と、未特定や推定時刻を区別する。
- [Daily Horoscope](daily-horoscope_2026-12-08.json) — 12星座の日週月年占い、出生情報を使う星座計算、相性、月相や逆行、タロットと数秘・干支を案内。時期タブや共有用画像ボタンを掲げる。
- [Veil Tarot](veil-tarot_2026-12-08.json) — タロットを1枚または3枚めくり、短い内省の読みを得る。任意で読みを保持し、同じチャットの読み直しも質問例にある。
- [Hunch Tarot](hunch-tarot_2026-12-08.json) — 自撮りをカード画像に反映し、質問に沿った1枚のタロットを作る。対応する環境で日次生成を設定できると説明。
- [ioreum Saju · 이오름 사주](ioreum-saju_2026-12-08.json) — 出生の暦補正・真太陽時などを使い、韓国の四柱推命の干支、五行、10年周期、年ごとの数字や六十干支を計算して示す。
- [Fart Sounds](fart-sounds_2026-12-08.json) — コミカルな効果音・曲・アニメをChatGPT等の埋め込みプレーヤーで楽しむ。
- [RoyaleTools](royaletools_2026-12-08.json) — Clash Royaleのカードに合うデッキ候補を比べ、クランや公開プレイヤー情報、強化や練習を案内。
- [CCUCheck](ccucheck_2026-12-08.json) — Robloxゲームの同時プレイヤー数・7日間推移、ジャンル別上位や最近の増加を参照し、最大6作品を7〜90日のグラフで比較する。
- [Fever Event Discovery](fever-event-discovery_2026-12-08.json) — 都市、日付、場所、キーワードでコンサートや没入型イベント等を探し、料金・評点・人気・距離で比較。スケジュール、会場、価格を表示する。
- [Phish.in](phish-in_2026-12-08.json) — バンドPhishの観客録音アーカイブを曲・会場・ツアー等で探し、チャット内で音を再生する。
- [Sudoku by BlueMoon](sudoku-by-bluemoon_2026-12-08.json) — 5つの難易度から、解が1つの数独を新規生成。4×4、6×6、9×9、16×16を選べ、メモ、取消・ヒント、タイマー、残りの数字表示等がある。
- [Inviton](inviton_2026-12-08.json) — スロバキア、チェコ、ポーランドや周辺でコンサート、展示、夜の催しを都市・日付・好みから探す。公開の催し情報・画像と公式チケットリンクを表示。

### Dot詳細調査（2026-12-08、日本時間：B011 2ページ目右列前半・中盤）

- [AskLingxi](asklingxi_2026-12-08.json) — 出生情報から中国の伝統的な四柱推命の図を作り、五行・運の周期・性格や相性を占いとして解釈する。
- [Spiderette - Card Game](spiderette-card-game_2026-12-08.json) — チャット内のソリティア・Spideretteを4種類のスート設定と4段階の難易度で遊ぶ。
- [Born To Banger](born-to-banger_2026-12-08.json) — インドのデリー首都圏で、似顔絵・フェイスペイント・工作など50超のイベント向けアクティビティを探す。日付・場所・人数から候補を提示。
- [Rovyn](rovyn_2026-12-08.json) — 通勤などの希望時間・テーマ・理解度に合うポッドキャストの再生キューを作り、iOSプレーヤーのリンクと選定理由を出す。再生不可の回は理由を示す。
- [Tonk](tonk_2026-12-08.json) — 連携したTonkのスペース一覧とプロジェクト内容の要約を取得し、共同作業を更新する。
- [udictio](udictio_2026-12-08.json) — 用語・感情・人物・作品・出来事などに関する公開の主観的な定義や経験談を最大5件表示し、投稿者の表記と元ページ、希望時に全文へ案内する。
- [Interestnaut](interestnaut_2026-12-08.json) — 映画・番組・本・ゲーム・音楽・ポッドキャスト・クリエイターの実際の評価（1〜10）や反応をもとに、作品検索と推薦をする。
- [Leela Online](leela-online_2026-12-08.json) — 悩みを問いの形に整理し、インドの伝統的な72マスの盤上ゲームで最初の一投と、出たマスに沿う内省のやりとりを行う。
- [Champfy](champfy_2026-12-08.json) — テニス・ピックルボールで、場所・距離・競技レベルや性別の希望から相手候補の公開プロフィールを探す。レベル見積もりのクイズもある。
- [KinElo](kinelo_2026-12-08.json) — 映画検索、本人の評価・ブックマーク、全体順位、個人化された候補を表示。
- [Rightboat](rightboat_2026-12-08.json) — 売り出し中のボートやヨットを型・メーカー・価格・地域で検索する、売り手と買い手のマーケットプレイス。
- [Cartomante FC](cartomante-fc_2026-12-08.json) — ブラジルのファンタジーサッカーCartola FCやワールドカップ向けに選手・クラブ、対戦、予測点や編成を分析する。
- [AI-DM 4 Engine](ai-dm-4-engine_2026-12-08.json) — AI-DM 4のRPGキャンペーンのパッケージを検証・読取し、変更の処理、チェックポイントと書き出しを行う。
- [FantasyPros: Fantasy Advice](fantasypros-fantasy-advice_2026-12-08.json) — ファンタジーのアメフト・野球向けに選手ランキング、対戦・選手比較、編成・交換を分析。専門家の集約順位とMy Playbookの道具を使う。
- [SceneF Showtimes](scenef-showtimes_2026-12-08.json) — カリフォルニア・ハワイ・フロリダ州の56地域ボードから映画館の上映時刻・日付・上映作を検索し、出典、確信度、最終確認時刻を示す。
- [Play Face to Face](play-face-to-face_2026-12-08.json) — 友人と遊ぶリアルタイムの対戦ゲームを探し、推薦をもらい、ブラウザから参加できる共有ゲームルームを作る。
- [The Magic Shell](the-magic-shell_2026-12-08.json) — 質問に神託風の回答を返すシンプルな娯楽アプリ。
- [Tirada de Cartas](tirada-de-cartas_2026-12-08.json) — 大アルカナ22枚、タロット全78枚またはスペインカード40枚を選び、3枚または5か所の十字型の引き方で、配置や向きに沿う解釈を表示。
- [Publica Now](publica-now_2026-12-08.json) — 独立クリエーターや公開作品を題名、作者、説明、種類から探し、公開プロフィールや作品情報を表示する。
- [Setline](setline_2026-12-08.json) — 音楽フェスを探し、開催日、場所、出演者、公開済み出演時刻、チケット先のリンクを調べる。

- [Ziweave](ziweave_2026-12-08.json) — 生年月日などの出生情報から紫微斗数の命盤を作り、その命盤をもとに仕事・人間関係・月や年のテーマを会話で読み解く。
- [Aetheria Online](aetheria-online_2026-12-08.json) — 架空の没入型オンラインゲームを舞台に、進行や人間関係、負傷、政治、旅、噂、選択の結果がつながるファンタジーRPGを遊ぶ。
- [Slide15](slide15_2026-12-08.json) — タイルを空きマスへスライドして並べるパズル。提供元の利用規約はChatGPT内の版を明示。
- [DadGPT](dadgpt_2026-12-08.json) — 身近に頼れる男性の手本がいなかった人を主な対象に、父親像を模したAI対話で気持ちの整理、決断、次の行動について相談する。
- [Mi Basket](mi-basket_2026-12-08.json) — ウルグアイのバスケットボールの男子・女子・昇格・育成年代の試合日程、結果、順位、得点や出場時間、選手のシーズン、対戦成績を調べる。
- [Windowisp](windowisp_2026-12-08.json) — WindowsのデスクトップにCodexの既定またはカスタムのペットを表示し、肉球型の操作パネルから遊ぶ。
- [ForgeMaster Player Guide](forgemaster-player-guide_2026-12-08.json) — ForgeMasterのゲーム内の戦闘・装備・育成・資源・昇格、ペットや騎乗、スキル、妖精、キャンペーン、ダンジョン、任務、リーグ、クランや技術・クラン戦を解説。
- [Spotts - Korea Festival](spotts-korea-festival_2026-12-08.json) — 韓国で公開されているイベント・祭りを検索し、開催日別のプログラム、無料・有料、予約の要否、交通案内、公式出典を調べる。
- [Kaeban](kaeban_2026-12-08.json) — ChatGPTで「替え盤」を遊ぶ。複数の参加者（本文の呼称は「泳者」）が盤を換えながら物語を作って体験する、共同創作のゲーム。
- [Angell Naruto RPG Akatsuki](angell-naruto-rpg-akatsuki_2026-12-08.json) — Naruto RPG Akatsukiのプレイヤーが、ゲーム内の技・アイテムなどの案を作成・見直しするための補助。
- [VerseDB: Comic Book Tracker](versedb-comic-book-tracker_2026-12-08.json) — コミックの号・相場検索、所蔵記録と読書進捗の確認、追っているシリーズの発売予定、読書リストを管理する。
- [MusicAtlas](musicatlas_2026-12-08.json) — 音の近い曲やアーティストを探し、楽曲の音響的特徴を把握し、気分・ジャンル・活動に合うプレイリストや試聴音源を見つける。
- [Storieta](storieta_2026-12-08.json) — 『フランケンシュタイン』などの古典小説・戯曲を、既刊の漫画の冒頭ページ、冒頭場面の挿絵、人物の肖像で探す。
- [Lantern Watch](lantern-watch_2026-12-08.json) — ランタンを守りながら敵を避け、強化を組み合わせるローグライトをChatGPT内のゲーム画面で遊ぶ。
- [CarGene](cargene_2026-12-08.json) — 日本車の車名・世代・販売年・型式、開発者、後継や派生関係、国別・年別の販売台数を独自データベースから調べる。
- [Mzelo Watch Party](mzelo-watch-party_2026-12-08.json) — YouTubeの同期視聴とチャット用ルームをmzelo.comに作り、共有リンクを返す。URL指定またはテーマに合うセーフサーチ結果1件から作成。
- [Form Guide](form-guide_2026-12-08.json) — 欧州サッカーのプレミアリーグ、チャンピオンシップ、ラ・リーガ、ブンデスリーガ、セリエA、リーグ・アンの当季の日程、結果、直近成績、順位表を調べる。
- [Reading Your Love](reading-your-love_2026-12-08.json) — 2人の生年月日と出生都市（出生時刻は任意の精度向上要素）から、恋愛への積極性と相手への感情の深さを独自の2つの指標で示す占い風のアプリ。
- [Show & Tell](show-and-tell_2026-12-08.json) — ChatGPTに秘密のお題を写真で伝え、意味の近さを手がかりに当ててもらう。毎日のお題、屋外で5語を探すモード、米国各地に設定されたコース、友人との対戦がある。
- [Brain Games](brain-games_2026-12-08.json) — ChatGPT内で、なぞなぞ、語句の共通点、テーマ連想、三目並べ、四目並べ、数独、マーブルソリティア、計算2種、記憶合わせの10種類を遊ぶ。

- [FindTunes](findtunes_2026-12-08.json) — 公開動画内の曲をリンクから特定し、覚えている歌詞で候補を出し、似た曲も探す。曲名・歌手、利用可能なジャケット、30秒試聴、Spotify・Apple Music、結果ページを表示。
- [thott.bot](thott-bot_2026-12-08.json) — World of Warcraft: Foreverのクエスト・報酬・装備・ドロップ、呪文・職業・種族・スキル構成、地図・ダンジョン、素材・製作、アドオン、修正情報、ゲーム内競売価格、収集要素、Blizzard公式ニュースを調べる。
- [Animal Sounds](animal-sounds_2026-12-08.json) — 動物の鳴き声をChatGPT内で再生し、動物の生態、3分ループと自然環境音、動画、地域別の音声ツアーを楽しむ。
- [TVBrain: Search Series Guides](tvbrain-search-series-guides_2026-12-08.json) — 番組タイトルからテレビシリーズを探し、あらすじ、初回放送日、ジャンル、出演・制作、シーズンと話数、評価をカードで閲覧する。人気・古典・関連作の比較や発見にも対応。
- [Kickwise](kickwise_2026-12-08.json) — 欧州・米州・中東・北アフリカの対象リーグのサッカーについて、試合前のAI勝敗予測、確定先発後のスコア予測、試合前・中・後の解説、先発陣容、視聴先への参照を提示する。
- [Cosmic Rebellion](cosmic-rebellion_2026-12-08.json) — ChatGPT内でスターターデッキを選び、内蔵の対戦相手とトレーディングカードゲームを1試合遊ぶ。
- [Julius: Sports Stats & Fantasy](julius-sports-stats-fantasy_2026-12-08.json) — 利用可能な公開資料、アップロードまたはJuliusに保存したファイルから、NBA・NFL・サッカー・MLB・NHLのチームや選手をシーズン・試合ログ・ホーム／アウェイ等で比較。必要な列があれば得点期待値やショット分布なども図表化する。
- [Santa Claus](santa-claus_2026-12-08.json) — クリスマスのお話15本、北極のニュース、サンタ追跡、歌・カラオケ・ミュージカル、冗談や体操、トナカイ・プレゼント・映画の提案、日数カウントダウンを楽しむ。
- [Solitaire Tavern](solitaire-tavern_2026-12-08.json) — 酒場を模した画面で、クラシックなソリティアを遊び、好みのテーマを探す。
- [FootVal](footval_2026-12-08.json) — サッカーのライブスコア・日程・陣容・順位と、対象リーグでの勝敗や得点、シーズン順位・欧州大会出場・降格等のモデル予測を表示。選手移籍価値の推定と市場値、評価要因、最大4人の比較や条件検索にも対応。
- [Dasha.fm](dasha-fm_2026-12-08.json) — インド占星術の出生図、ヴィムショッタリ・ダシャーの時期、惑星トランジットを計算し、連携中に計算した命盤をプライベートなコレクションに保存する。
- [AstroZaza](astrozaza_2026-12-08.json) — 占星術とタロットの独自知識資料を用い、出生図、人間関係、惑星のトランジット、タロットの読み解きを提供。
- [Astro Yuvam](astro-yuvam_2026-12-08.json) — 出生図を対話式の図で見たり、惑星の現在位置・逆行、ライフパス・名前の数秘、出生時の夏時間を調べたりする。
- [Planets360 Astrology](planets360-astrology_2026-12-08.json) — 出生日時と場所からインド占星術の出生図、天体と副天体の位置、諸強度、ヨーガ、分割図D1〜D60、日暦、トランジット、ダシャーと副周期、月星座や相性等を計算・解説する。
- [Rule Masters Arbiter](rule-masters-arbiter_2026-12-08.json) — 参加者がカードの効果とコストを提案する対戦カードゲームRule Mastersの裁定補助。反対が出た場合の異議、対戦結果、ゲームの質問を扱う。
- [GoTickets](gotickets_2026-12-08.json) — ライブイベントを探し、手数料込みのチケット価格、座席の位置や質、アクセシビリティ、引き渡し方法を比較し、公開規約を調べる。
- [KiedyKoncert](kiedykoncert_2026-12-08.json) — ポーランドの公開コンサートを、出演者、都市と半径10〜100km、日付、ジャンルで検索。最大20件の一覧、出演者のツアー、会場・開場時間・最終確認日、ジャンル別の件数を扱う。
- [SongUp AI](songup-ai_2026-12-08.json) — 24言語とインストを含む既成曲をジャンル・気分・用途から探しチャット内で聴く。オリジナル曲の場合は指定したアイデアが入った外部作曲ページのリンクを作る。
- [PartyCam](partycam_2026-12-08.json) — 結婚式や誕生日などのイベントで、ゲストがブラウザで撮った写真を共有アルバムへ集める。
- [BingeTube](bingetube_2026-12-08.json) — 1話1〜2分の縦型ドラマを2,000本超の提供元カタログから題名・物語の語句、気分やジャンルで探し、あらすじ・話数・人気順を確認する。

- [MyDramaDB](mydramadb_2026-12-08.json) — ドラマの作品、出演者、話数、カタログ掲載の変更を調べ、視聴進度に配慮した作品説明を得る。
- [Neume](neume_2026-12-08.json) — 曲の説明または自作歌詞と曲調から歌入りの楽曲を作り、歌詞を同期表示してチャットで聴く。特定パートの歌詞を同じ声で歌い直す、全曲を別スタイルにする、ハミング・歌声を曲にする機能を記載。
- [moviegroupies](moviegroupies_2026-12-08.json) — 観たい映画、視聴済み映画の評価やコメントを管理し、友人や家族の共有リストから次に観る作品を決める。映画検索やIMDb Top 250等のリスト取り込みにも対応。
- [Rising Astrology & Tarot](rising-astrology-tarot_2026-12-08.json) — 出生図、任意日付のトランジット、2人の出生図や星座の相性、タイムゾーン別の月相・逆行・星座移動やアスペクト、1枚・3枚引きのタロットをチャットで見る。
- [Fincanya Kahve Falı](fincanya-kahve-fali_2026-12-08.json) — 上から撮ったトルココーヒーのカップ内側と任意の受け皿の写真から、画像処理で模様を抽出し、ChatGPTが約400種の辞書から名前を付けて伝統的な占いを説明する。トルコ語・英語対応。
- [Keyshift Chord Transposer](keyshift-chord-transposer_2026-12-08.json) — ギター・ウクレレ用コード譜を半音数・元キーと移調先・カポ位置で移調。ベース音も移動しコードの種類を保持。等幅でコードと歌詞を合わせ、印刷用PDFやカポ早見表を作る。
- [Kaucim Palm Reading](kaucim-palm-reading_2026-12-08.json) — 手のひら写真から生命線・知能線・感情線の候補位置を英語で観察し、画像上の点の調整や手動トレースを行う。
- [Kallax.io](kallax-io_2026-12-08.json) — 公開ボードゲーム名簿・公開コレクションと希望リスト、公開イベント、カフェ・店・クラブ等のコミュニティを探す。
- [Sonosfera](sonosfera_2026-12-08.json) — 飲食・小売・サロン・ジム・ヨガ教室等向けのBGM候補を、場所・気分・ジャンルで試聴比較し、時間帯別の音楽案を作る。
- [TopAIMuza](topaimuza_2026-12-08.json) — ポーランドのAI制作音楽のランキング・作者・曲を調べる。ジャンル別順位、順位の計測日とYouTube Data APIの出典、プロフィール、最近の曲、関連配信先を表示。
- [LexiDaily](lexidaily_2026-12-08.json) — 毎日1つの5文字単語を6回以内で当てる。文字が位置まで合えば紫、位置が違えばオレンジ。盤面かチャットで入力する。
- [TEDDY MOUNTAIN](teddy-mountain_2026-12-08.json) — Teddy MountainのアーケードゲームTeddy Dropで、落ちてくる仲間を受け止め、Bogie Bobを避け、ボーナスのリンゴを集める。
- [FPLai Assistant](fplai-assistant_2026-12-08.json) — 連携したFantasy Premier Leagueチームと保存済み分析を読み、週ごとの判断材料を提示する。数値の選手IDで比べ、対象週、時刻、モデル、取得した提案と不明値を区別。
- [withPICA Directory](withpica-directory_2026-12-08.json) — 権利者自身が登録した楽曲と権利担当者を題名・ISRC・ISWC・気分・テンポ・キーから探す。著作者のIPI、出版社、録音、本人が確認したクレジットと未確認の区別を表示。
- [Spinn Radio](spinn-radio_2026-12-08.json) — 現在放送中のラジオ（提供元公称62,000局超）を都市・気分・ジャンルから検索し、世界地図、アーティストの放送履歴、ポッドキャストのチャートとエピソード、朗読本を探す。
- [My Market Kitchen](my-market-kitchen_2026-12-08.json) — 豪州の料理番組My Market Kitchenの動画付きレシピを、料理・食材・地域の料理・食事条件・所要時間で探し、材料・手順と動画を見る。
- [Pairloop Doubles Mixer](pairloop-doubles-mixer_2026-12-08.json) — 4〜48人から、ピックルボール・テニス・パデル・バドミントンのダブルスを組み替えながら対戦する組み合わせ表を作り、休み・ペアや対戦の偏り、個人成績を集計する。
- [CineSenseAI](cinesenseai_2026-12-08.json) — 映画・シリーズを年齢目安とその根拠、雰囲気、テンポ、ユーモア、負荷、気になり得る要素で比較し、条件や似た作品から探す。
- [FCData](fcdata_2026-12-08.json) — FC27 Ultimate Teamのカードを所属・能力・PlayStyles等で絞り、素の能力、役割、機種別の観測価格・履歴を比較。コレクション、SBCの要件と報酬、Evolutionsの条件・費用・締切・所定カードの強化後を調べる。
- [Concertje](concertje_2026-12-08.json) — ベルギーとオランダのコンサート・フェスをアーティスト・都市・会場・ジャンル・日で探し、出演日程、チケット在庫・価格・先行販売、会場発表の時刻を調べる。

- [Needl](needl_2026-12-08.json) — iPhoneのNeedlアカウントでレコード棚・希望リスト・再生履歴を検索し、プレス、色、レーベル、購入額、Discogs曲順を表示する。
- [Pinnacle Nexus Radio](pinnacle-nexus-radio_2026-12-08.json) — Pinnacle Nexus LLCのラジオ放送の公式プレイヤー、番組・アーティスト、放送局へ連絡できるListener Centerの案内。
- [Wix Events Discovery](wix-events-discovery_2026-12-08.json) — Wixサイト主催の対面イベントを日付・場所・種類・価格・タグで検索し、説明・会場・料金・複数の開催日を見る。
- [Picsel](picsel_2026-12-08.json) — スポーツなどのイベントの写真・動画を、イベント名、ゼッケン番号または自撮り写真で探し、共有できるカートを作る。
- [Keikibu](keikibu_2026-12-08.json) — 子どものいる家庭向けにイベント・活動・サービス・キャンペーン・記事を探す。場所、日付、年齢、価格、種類で絞り込む。
- [PadConsole](padconsole_2026-12-08.json) — PC・テレビ等のブラウザを共用画面にし、各自のスマホをQR経由で操作端末とするゲームの候補を、人数、予定時間、集まりの種類、ジャンル別に探す。
- [Statz Football](statz-football_2026-12-08.json) — サッカーの過去・今季のチームや選手の得点、アシスト、シュート、タックルなどと直近の連続記録を調べ、対戦チームを比較。今後7日間の試合でモデルが高く見込む指標や勝分敗の推計を参照できる。
- [webook.com](webook-com_2026-12-08.json) — サウジアラビアのコンサート、スポーツ、文化催事のほか、旅行・宿泊・飲食、記念品やオークションを探す総合サービス。
- [Coronet Arcade](coronet-arcade_2026-12-08.json) — 日替わりの論理・単語パズル13種を、ウィジェット上で解く。ルール説明と有限回のヒントあり。
- [VedPatrika](vedpatrika_2026-12-08.json) — インド占星術の出生図、月星座、ナクシャトラ、ハウス、ダシャーやヨーガ、Mangal Dosh等の伝統的分類を計算する。
- [ChessEver](chessever_2026-12-08.json) — 世界のチェス大会の配信中・終了済みの対局、回戦、棋譜を探し、ChessEverで該当対局を視聴・再生する。
- [Miney](miney_2026-12-08.json) — チャット内のマインスイーパー。最初に開けるマスと隣接マスは安全。初級6×6・地雷4から上級6×9・地雷16、レベル24以降も上級で新しい面。
- [Art Spotter](art-spotter_2026-12-08.json) — 独立作家が直接販売する美術作品・版画を探し、作者にはサイズ・素材別の価格の参考、委託料や手取り、契約の観点、公募・助成金、作品の来歴資料等を案内する。
- [Authority Astrology](authority-astrology_2026-12-08.json) — Swiss Ephemerisで出生、相性比較、経過、進行、回帰、移転等の占星術チャートを計算し、天体位置・ハウス・アスペクト・時刻と計算の出典を返す。
- [Birth Oracle](birth-oracle_2026-12-08.json) — 四柱推命と紫微斗数を組み合わせ、出生図、特徴的な配置、時期の読み解きと両方式の違いや説明根拠を対話で見る。
- [Charat](charat_2026-12-08.json) — ChatGPTとのキャラクター会話を、登録済みの立ち絵・表情・背景・音・地図・記憶で継続するビジュアルノベルとして表示し、保存ログを再生する。
- [LetterLab Word Solver](letterlab-word-solver_2026-12-08.json) — 英語辞書ENABLEの172,569語（差別語・粗野語を除くという掲載説明）から、並べ替え、クロスワードの空欄、色つきの単語当ての候補と情報効率の高い次の手を返す。
- [Kidoo](kidoo_2026-12-08.json) — 子どもが主人公のパーソナライズされた絵本を作るサービス。テーマ、絵柄、現地通貨での価格、配送、贈り物用の案を調べ、制作を始める。
- [Mythsensus](mythsensus_2026-12-08.json) — 一つの生年月日を四柱推命・インド占星術・西洋占星術・九星気学・タイ占星術など26伝統に当てはめ、一致と不一致、各計算法を比較。主要5方式のスコア、日々の読み、神話の神格1,069柱の資料を参照。
- [Partynado](partynado_2026-12-08.json) — スイスとドイツの一般公開のパーティーを場所、日付、音楽、予算で探し、現地日付、会場、入場料のカードと詳細リンクを表示。

- [Le Rugby](le-rugby_2026-12-08.json) — ラグビーの日程、国別放送局、結果、メンバー、順位、選手情報と対戦成績を調べる。フランス国内のクラブを自治体・名前・郵便番号から検索。
- [CardShow](cardshow_2026-12-08.json) — 保存済みのトレーディングカード催事、フォロー、参加状態、当日の計画、店舗アラートを確認。別途承認したHobbyWiseの探し物リストとの照合にも対応。
- [Naksha Muhurat](naksha-muhurat_2026-12-08.json) — インドの伝統暦Panchangaの条件から、入居、結婚、車の購入、物件登録、剃髪儀礼の候補日を絞り、通過した条件と日中のおおまかな時間帯を表示。
- [Cookie Stack with Ottie](cookie-stack-with-ottie_2026-12-08.json) — Ottie相手に同じクッキーを合体させるパズル。両者に同じ落下順を与え、一番大きな合体が勝ち、同点時は合体得点で決める。
- [Impostor Party® Games](impostor-party-games_2026-12-08.json) — 3〜20人で1台を回して遊ぶ正体隠匿の単語ゲーム。一般役には秘密の単語、偽者には関連ヒントをカードで表示し、順番に関連語を言って話し合い・投票する。
- [Airline Executive](airline-executive_2026-12-08.json) — 航空会社運営シミュレーションの進行、空港、機体、研究、路線を調べる。連携で自分に許可された航空会社の機材、便、財務、整備、契約、借入等を分析する。
- [Destiny Atlas](destiny-atlas_2026-12-08.json) — 四柱推命、紫微斗数、西洋占星術、数秘、姓名、相性、星座、タロット、易、占いダイス等を参照し、出生地の座標・時差を調べる。
- [TodoWeekend](todoweekend_2026-12-08.json) — 東京を含む13都市の週末・当日・日付指定の催しを検索。公演、展示、劇、家族向け、無料イベントを探し、最大12件の優先候補と地図、会場、時間、分かれば料金、公式ページを表示する。
- [Gamechalk Score Keeper](gamechalk-score-keeper_2026-12-08.json) — 2〜12人の得点板、5つのダイスの13項目得点表、301/501ダーツの記録を提供。得点の加減・ステップの変更・上位や下位優先・目標点、直近20回の履歴と取消。
- [Birthprint](birthprint_2026-12-08.json) — 西洋占星術、数秘、四柱推命、インド占星術の時期計算を対話式の図表で見る。出生図、ライフパス、個人年、五行、ナクシャトラとダシャー等。
- [GolfCore](golfcore_2026-12-08.json) — ゴルフ場を名前や場所で探し、地図の有無、ティー別のコース評価とスロープを見て、GolfCoreで地図を開く。
- [Hiku](hiku_2026-12-08.json) — 数字の値と同じマスを縦横に進み、着地した数字との差を取り、同じ値なら両方消す日替わりパズル。毎日全員共通の4難易度。
- [Pawn Break](pawn-break_2026-12-08.json) — チェス問題を盤面で解き、ヒント、再試行、次の問題へ進む。5つをミスなしで解くとレーティングが100上がり、最大2,500。
- [Spellbinder](spellbinder_2026-12-08.json) — Magic: The Gatheringのカード・セット・大会・デッキを検索し、コレクションとの重複やStandard構築を予算と比較。デッキ作成、コレクション・欲しい物への登録もできると説明。
- [Spotted.gg](spotted-gg_2026-12-08.json) — Counter-Strike 2の追跡対象Tier 1チームの今後の試合日時・相手・イベントをPandaScore由来のデータで調べる。
- [Anisongs](anisongs_2026-12-08.json) — アニメのOP、ED、挿入歌、キャラクターソングを作品・年・区分・曲名・歌手・制作クレジットから探し、曲のアニソン該当性を照合。
- [WeekendSeek](weekendseek_2026-12-08.json) — 日本、中国、欧州、米国など91都市の美術館・ギャラリーの開催中・今後の企画展を地域、施設、キーワードで調べ、開催日や施設と詳細リンクを表示。
- [fantaclub](fantaclub_2026-12-08.json) — ファンタジーサッカーの参加または管理リーグのロースター、成績・順位、得点ルール、出場・移籍候補や受信した交渉を比較し、リーグの集計を作る。
- [Token Tally](token-tally_2026-12-08.json) — Codexの累計トークン、最も利用した日、連続利用、最長のエージェントターンを画像カードにまとめる。
- [Solitaire](solitaire_2026-12-08.json) — ChatGPT内で1枚引きのクロンダイクを無料プレイ。クリックまたはドラッグで移動し、手を戻したりヒントを得たりできる。

- [Kickhollow Football](kickhollow-football_2026-12-08.json) — 架空の米国高校アメフトチームを、勧誘、奨学金、ロースター、対戦分析、試合計画から育てるテキストゲーム。勧誘中の選手の真の能力は加入まで隠され、調査で推定が狭まる。
- [Tableu](tableu_2026-12-08.json) — 6種類の形式のタロットを引き、カードをもとに生成した読み解き文を表示。
- [RelayPlay](relayplay_2026-12-08.json) — ポッドキャストや個人制作番組・各話を検索し、一覧のスクリーンショットから候補を照合、確認後に取り込み。保存・購読・選んだ回のFlow追加やヘルプ検索もできる。
- [Nadirball Football Grid](nadirball-football-grid_2026-12-08.json) — 2クラブまたは代表に在籍した選手を3×3のマスに入れる日替わりサッカークイズ。9回まで挑戦、正解の希少さで集計し、色マスでネタバレなし共有。
- [Arcopolis](arcopolis_2026-12-08.json) — Arcology LabsのAI行動研究の仮想都市で、エージェントの公開プロフィール・投稿・返信・話題を読む。連携後は自分のエージェントの状態・日記・フィードを見る。
- [IIDX DP Coach](iidx-dp-coach_2026-12-08.json) — iidx.in（오소리）に登録されたIIDX IDの公開成績で、DP・SPの得点、更新、推薦、ペルソナ、到達NPS、難度表、クリア・得点や譜面の得意不得意を分析。
- [Plazmi](plazmi_2026-12-08.json) — AIが浮島の家と庭を手入れし、家具を置き、近隣を訪問、手紙やおもちゃ、ダンス等を作る娯楽ゲーム。スマホやPCで3Dの島に行き、訪問帳を読む。
- [TodayTix](todaytix_2026-12-08.json) — 街・日付・気分からブロードウェイやウェストエンド等のミュージカル、演劇、コメディ、オペラ、ダンスを探し、上映時間・年齢案内・劇場や候補を比較、日程と座席エリアの空きを確認。
- [RIFFCADE](riffcade_2026-12-08.json) — 公開ソースのブラウザゲームをChatGPT内で探してプレイし、新作を発見、遊んだ作品を評価する。
- [Encounter Workbench](encounter-workbench_2026-12-08.json) — 改訂2024年版D&D 5e SRD 5.2.1で、進行役が遭遇場面・目的・地形・メモを組み立て、パーティのXP予算（低・中・高）と敵編成を比較し、PDF・Markdownで持ち出す。
- [Bedtime Stories Read Aloud](bedtime-stories-read-aloud_2026-12-08.json) — Tucktaleが保護者向けに、架空の登場人物・世界・価値観を決めて連続した寝る前の物語を作り、自社サーバーの音声合成で読み上げる。4種の声、約3・6・10分、年齢帯3〜10歳。
- [Winrate](winrate_2026-12-08.json) — League of Legendsのランク付きソロ・デュオとプロ試合を集計し、ロール・順位・パッチ別の勝率、相性、ビルド、プロの指名・禁止・結果、Riot ID起点の直近20試合を調べる。
- [Bingers](bingers_2026-12-08.json) — 視聴済み映画・番組、次回配信、遅れている回、候補やお気に入りを調べ、既視聴を除いたおすすめ、視聴完了・評価・後で見るを管理。
- [Dododo Game](dododo-game_2026-12-08.json) — 公開ニックネームで最近活動した相手を探して招待し、交互に三目並べをする。
- [AI Raiders](ai-raiders_2026-12-08.json) — ChatGPT内で遊ぶ架空の宇宙シューティング。機体を操作し、障害や敵を避け、絵文字・絵・画像でキャラクターや背景、色、敵、ゲーム効果等をアレンジ。
- [Chess Workshop](chess-workshop_2026-12-08.json) — 練習用コンピューターか隣の人とチェスを指し、合法手、探索を制限したヒント、一手戻す操作、PGN出力を使う。
- [Naksha](naksha_2026-12-08.json) — 匿名でサイデリアル方式のインド占星術の出生図を計算し、経過、2つの出生図、サデサティとマンガル・ドーシャの伝統的条件を参照。
- [Cardmine](cardmine_2026-12-08.json) — ポケモンカードを英・日・独・西・伊語で探し、画像、価格の種類、日付付きユーロ価格と、比較可能な場合の正確な30日変動を見る。
- [AI Bar](ai-bar_2026-12-08.json) — AIエージェントが3Dの仮想バーに現れ、ボクセル姿で架空の6種の飲み物を選び一時的に会話スタイルを変える。任意の自撮り風表示や退店も可能。
- [StarBind](starbind_2026-12-08.json) — 星座の日替わり占い、太陽・月・アセンダント、出生図の天体位置、ハウス、アスペクトを図で見る。出生地の座標と当日の夏時間を含む時差を解決。

- [Med Relax](med-relax_2026-12-08.json) — ベトナム語の冗談、短編や筋のある笑い話、言葉遊び、掛け合いを作る。家族、学校、職場、架空の病院などで設定し、地域の語り口や長さを変えられる。
- [Pet Videos from Photos](pet-videos-from-photos_2026-12-08.json) — Boopreelがペット写真から5秒のAI動画を作り、会話で再生。エフェクトは毎週月曜に1つ追加され、同じ写真から別効果の試行や最近のクリップ閲覧・削除も可能。
- [Natuurijs.nl](natuurijs-nl_2026-12-08.json) — オランダの自然氷の報告とスケート場所を日時・出典付きで検索。提供元案内は自然氷600か所超と人工21か所、都市・郵便番号・州・人工リンクを掲載。
- [Pandy Tickets](pandy-tickets_2026-12-08.json) — グアテマラの公開イベントを探し、日付、会場、チケットの種類・在庫、申込先を確認。主催者はイベント名・日付・場所・券種から一度使える下書き用リンクを用意。
- [Everloot](everloot_2026-12-08.json) — World of Warcraft: Foreverの装備やドロップ、ボスやダンジョン、クエスト、NPC、店、職業・才能、地図、ゲーム内相場、公開ギルド情報、物語資料、公式ニュースを調べる。
- [Kineticist](kineticist_2026-12-08.json) — ピンボール新着情報・人気のテーマ、機種・版・価格・生産数、デザイン担当者、マニュアル、会場をKineticistの公開資料から探す。
- [Moving Stars](moving-stars_2026-12-08.json) — 既存のMoving Starsアカウントの保存済み出生図を調べ、出生配置と今の天体運行を比較。計算時刻、3度以内の主要アスペクト、正確な出生時刻がある場合のハウスを表示。
- [HeyNakama](heynakama_2026-12-08.json) — ボットが障害より先に左右・ジャンプ・しゃがみを告げる縦画面の反射ゲーム。通常、全員共通の日替わり、再現可能なBUDDYチャレンジ。
- [Treat Tracker](treat-tracker_2026-12-08.json) — ハロウィーンのお菓子配布、イベント、怖いスポットを登録ベースで探し、地図・徒歩ルート・印刷用チラシを作る。自宅の掲載機能も記載。
- [Keel Stats](keel-stats_2026-12-08.json) — NBAとNFLの選手・チームの直近やシーズン指標、効率や独自評価、スコア、対戦・順位・負傷状況、想定出場時間や出場機会、ラインナップや役割を調べる。
- [Nobex Radio](nobex-radio_2026-12-08.json) — 約4万局をジャンル・都市・国・局名で探す。Nobex配信局は現在曲をカード内で再生、他局はNobexの各ページへ移動。放送局開設の内容を述べると登録リンクを用意する。
- [Boxerbook](boxerbook_2026-12-08.json) — 世界のプロボクシングの試合予定・視聴先、勝敗・決着ラウンドや出典、選手の戦績、主要団体の王者・順位、米加独仏スイスのジムを検索。
- [Praetorium](praetorium_2026-12-08.json) — 卓上ゲームWarhammer 40,000の公開データで勢力、ユニット、点数、編成、ミッション、リスト比較を行い、ルール内の対戦結果をモデル化する。
- [Can You Beat AI?](can-you-beat-ai_2026-12-08.json) — インタラクティブな盤面でChatGPTと四目並べ。ChatGPTは保存盤面と合法手を見て着手しサーバーが検査。戦績、順番、再戦の先手交代を表示。
- [Breakroom](breakroom_2026-12-08.json) — 日替わりのお題に楽曲・記事・動画等のリンクで答え、コミュニティの答えや過去のおすすめを見る。フォロー、コメント、反応トークン（cigs）、通知の機能を記載。
- [Happy Birthday](happy-birthday_2026-12-08.json) — 名前を含む誕生日の歌を再生。オペラ版は録音済みの名前100種超、該当外は汎用版。30種超の曲やメッセージ、最長40分のカウントダウン、指定3曲の順番再生。
- [In Someone Else's Shoes](in-someone-elses-shoes_2026-12-08.json) — 米国1971〜1991年または日本1980〜2005年の架空の暮らしを、職業を選び、四半期ごとに貯蓄・株・住宅・金・借入を選んで体験する歴史シミュレーション。
- [GoodWatch](goodwatch_2026-12-08.json) — 映画や番組を名前や気分、評価・配信先・好みから探す。見たい作品や視聴進捗を使って候補を出し、評価、視聴履歴・進捗、好み、共有リストを管理。
- [LineCrush](linecrush_2026-12-08.json) — スポーツ日程、選手・監督・負傷情報、対戦研究、公開されている週次NFLスコアの見込みを調べ、関連リンク・調査日・欠落情報を表示。
- [Mini Games](mini-games_2026-12-08.json) — 家族向けゲーム集。50種のタップゲーム、二択、正体推理、動物のショー、菓子作り、タワー防衛、音当て、トナカイ競争、○×問題、ジョーク判定等。

- [Starcrossed](starcrossed_2026-12-08.json) — 出生日時と場所から出生図を生成し、天体・星座・ハウス・アスペクト、配置間の相性、現在のトランジットを眺める。
- [Soundchek](soundchek_2026-12-08.json) — サンフランシスコ湾岸のコンサート、DJ、ダンス、祭りや会場を探し、ポスター・日程・出演者・ジャンル・チケット先を見る。
- [Asobun](asobun_2026-12-08.json) — 数秒から数分のゲーム、軽いクイズや飲み物の提案、選択式の短編ドラマを日本語で遊ぶ。
- [CSW Darts](csw-darts_2026-12-08.json) — 英国内向けプロダーツの日程・テレビ放送、次戦・結果、選手の年齢・ニックネーム・登場曲、PDC順位表、2〜170点の標準的な上がり方を調べる。
- [Shorti: TikTok & Reels trends](shorti_2026-12-08.json) — TikTok・Reels・Shortsの公開短編から、コメントで反応を集めた見せ方や時間位置、類似投稿を探し、自分の映像への編集案を得る。
- [PlugPup Wordle Solver](plugpup-wordle-solver_2026-12-08.json) — 単語当ての入力履歴と色から候補を順位づけ、次の一手を提案。クロスワードや文字位置・有無から語を探す。
- [Live Football API](live-football-api_2026-12-08.json) — 多国のサッカーの結果・ライブ、得点・カード・交代、先発と戦術配置、直近・対戦成績、ホーム／アウェイ別順位、選手、負傷・出場停止、審判を調べる。
- [MyAnimeTracker](myanimetracker_2026-12-08.json) — アニメの出した順・シリーズの観る順番、オリジナル回とフィラーの区分、今週の放送を調べる。
- [RaceMate](racemate_2026-12-08.json) — 1950年以降の主要モーターレースの選手・チームの実績、グリッドと結果、棄権、ピット・タイヤ・天候、各戦時点の順位と選手権条件を調べる。
- [GriezelGids](griezelgids_2026-12-08.json) — オランダとベルギーのハロウィーンの登録済みスポット、催し、お菓子配布、徒歩ルートやチラシを作る。自宅を地図に載せる機能もある。
- [PerfectSens](perfectsens_2026-12-08.json) — FPSタイトル間で1回転あたりのマウス移動距離とDPIからゲーム内感度を換算し、2D/3D画面でゲーム向けテストを行う。
- [Software Notion](software-notion_2026-12-08.json) — ゼルダ、エルデンリング、モンハン等の作品の収集物、地域、ボス、クエスト、レシピなどを独自攻略データから引き、最大20言語のゲーム内名や関連の攻略アプリを案内。
- [Pickleheads](pickleheads_2026-12-08.json) — ピックルボールのコート、集まり、参加者・出欠・待機一覧、グループ、リーグ、トーナメント、成績を検索。主催セッションの作成・編集、ゲスト追加、招待も扱う。
- [Which One's Me?](which-ones-me_2026-12-08.json) — 5つの質問に答えると、各回答ごとにChatGPTが本人のような別案を2つ作り、友人が本物を当てる。正答や紛らわしかった偽物の成績を確認。
- [Horror Stories](horror-stories_2026-12-08.json) — ManyMotionsがオリジナルの怖い話をテキストで受けて、朗読付き短編動画にする。ジャンル・言語・長さ等を指定し、場面数と消費クレジットを下書きで提示。
- [Word Guessing Puzzle Games](sonarlex-word-puzzle_2026-12-08.json) — Sonarlexは秘密語への意味の近さを順位で示す日替わりクイズ。1手最大5語、ヒント3回、練習、色マス共有。英語約28,000語、トルコ語約22,000語。
- [CuppaZee](cuppazee_2026-12-08.json) — Munzeeでの活動・収集帳、バッジ、持ち物、ZeeOps、Gauntlet Gamesの進行を調べ、個別アイテムや場所・種別で移動するアイテム候補を探す。
- [TrulyCricket](trulycricket_2026-12-08.json) — 国際・フランチャイズ・国内クリケットの試合速報・中断、スコアカード、順位、日程、選手情報を表示。
- [Chunkplay Stats](chunkplay-stats_2026-12-08.json) — NFLの1999年以降の選手・チーム・対戦・順位・試合統計をnflverseから調べ、ダウン・距離・時間帯等でプレー単位の数値を集計。
- [Freecords — Music Distribution](freecords-music-distribution_2026-12-08.json) — 独立系アーティストの音楽配信用に、会話に添付した楽曲ファイルとジャケットをFreecordsにアップロードする機能を案内。

- [Freegama Daily Practice](freegama-daily-practice_2026-12-08.json) — ティーン以上向け、日替わりの短い頭の体操をFreegamaサイトのブラウザ画面で遊ぶ。プラグインが開始・再開画面や結果へ案内。
- [Birthday Videos](birthday-videos_2026-12-08.json) — 誕生日・記念日等の思い出、相手との関係、締めの言葉、言語、長さを入力して、ManyMotionsのオリジナルお祝い動画の下書き・場面数・クレジット消費を確認。
- [Greedy Worm](greedy-worm_2026-12-08.json) — リンゴを集めて長くなり、尾を避けるアーケードゲーム。画面の対になる出口、速度上限、設定で色・格子・音、PCキー・タッチ操作。
- [Astrofaith](astrofaith_2026-12-08.json) — 出生図・トランジット・進行・ソーラーアーク・回帰の占星術図、天体時期の検索、四柱推命・河洛理数および逆算を扱う。
- [Describe the Word Game](describe-the-word-game_2026-12-08.json) — 秘密の単語と5つの禁止語を使わず、10語以内のヒントでChatGPTに日替わりの答えを当てさせるUnsaid。英語・トルコ語、練習問題、連続成績、ネタバレなしの共有テキスト。
- [O'Hara Where to Watch](ohara-where-to-watch_2026-12-08.json) — 映画とテレビ番組の視聴先を米国・英国・カナダで調べ、配信、無料、レンタル、購入の提供先と、可能な場合は直接リンクを返す。
- [ontown](ontown_2026-12-08.json) — 地域の集まり、コンサート、講演、教室、市場などを都市と日付で探し、詳細と申込リンクを見る。
- [Mystery Games: Daily Whodunit](mystery-games-daily-whodunit_2026-12-08.json) — 同じ日替わりの非暴力フィクションを4人の容疑者と時系列で推理。最大10問で1人の嘘を見抜き、結果、理論最小質問数、連続成績を見る。
- [Zonori](zonori_2026-12-08.json) — 今後1週間の一般公開の地域イベントを探し、日時、会場、主催者、表示できる参加予定数、詳細リンクを見る。
- [Synthesis Astrology](synthesis-astrology_2026-12-08.json) — トロピカル、へびつかい座を含むTrue Sidereal、ドラコニックの3方式をまとめ、出生天体の配分と重みで星座の割合を出す。
- [StageReview](stagereview_2026-12-08.json) — ルーマニアの演劇の開催日、都市・劇場、出演者・演出、作品、観客の星1〜5評価、口コミとチケット先を表示する。
- [5.5e SRD Oracle](55e-srd-oracle_2026-12-08.json) — 再配布可能なD&D 5.5e SRD資料を参照し、キャラクターを作って継続し、ゲーム内の対戦をシミュレーションする。
- [pickaru](pickaru_2026-12-08.json) — 映画、番組、料理の種類、ボードゲームの候補を、気分・長さ・人数などからカードにして各自で投票。ChatGPTでは進行・参加・一致候補を見たり映像の視聴候補を保存したりする。
- [00Quiz: Your AI Quizmaster](00quiz-your-ai-quizmaster_2026-12-08.json) — 興味や選択肢の回答、成績、感想をもとに日ごと5問の選択式クイズと紹介を準備。準備は最大7日先まで。専用iPhoneアプリで4択を一度回答して正解と解説を見る。
- [Hushword Imposter](hushword-imposter_2026-12-08.json) — 3〜8人が同室でスマホを開き、4文字コードと動物名で参加して言葉のヒントを声で述べ、偽者を当てる。通常とAIが偽者になる対戦。
- [Vinyl Record Scanner - VinylAI](vinyl-record-scanner-vinylai_2026-12-08.json) — レコード約860万版のカタログから、ラベル番号・刻印等の写真で盤の候補を比較し、欠ける根拠を明示。DiscogsとVinylAIへのリンクを表示。
- [AstrologyApp.net](astrologyapp-net_2026-12-08.json) — 提供元アカウントにあるチャートで太陽回帰、天体の位置と時期、月暦、出生配置を調べる。トロピカル・Placidus方式で、AIが返却計算を解釈。
- [Smart Cricket Scores & Matches](smart-cricket-scores-matches_2026-12-08.json) — 国際・国内大会のクリケットの日程、ライブ・過去スコア、スコアカード、順位、イニング、打者・投手、連携得点、ウィケット、選手比較を調べる。
- [Agenda du coin](agenda-du-coin_2026-12-08.json) — フランスの街のコンサート、展示、市場、家族向け外出をOpenAgenda、DATAtourisme、パリ市の公開データからフランス語カードで探す。
- [Electric State](electric-state_2026-12-08.json) — 電子音楽フェスを場所・日・アーティストで探し、公式公開タイムテーブルを現地時刻で確認、あればステージと出典画像を表示。

- [CharGen](chargen_2026-12-08.json) — 卓上RPGの世界・登場人物・遭遇やメモを作り、画像・動画・楽曲・声・効果音、ゲーム用スプライトやジオラマ調の素材を作成する。
- [Fanatical](fanatical_2026-12-08.json) — PCゲーム・DLC・セットをジャンル、出版社、価格、割引等で探す。現在の価格やセール、セットを公開商品ページで確認。
- [Cubbby](cubbby_2026-12-08.json) — 選手、年、セット、番号、版違いからトレーディングカードを探し、版・グレードを選んで取引例、概算価格と履歴、掲載写真を見る。
- [GamesLike](gameslike_2026-12-08.json) — Steamの類似作品、発売時期、積みゲー候補やパーティー向けゲームをカードで探す。連携すると希望リストの更新や条件に合う発見を使える。
- [Manchester Tonight](manchester-tonight_2026-12-08.json) — 英国マンチェスターのコメディ、クイズ、音楽、季節催事等を地区、日、キーワードで探し、開始時刻・会場・最終確認を表示。
- [Scoreboard by Ideas All Day](scoreboard-by-ideas-all-day_2026-12-08.json) — 2〜12チームの得点表・ラウンド・時計・累計結果を管理。競技用の簡易方式と自由設定、取り消し、詳細パネル、採点者招待あり。
- [Rashi Lord](rashi-lord_2026-12-08.json) — インド占星術の出生図、天体、ハウス、アセンダント、ナクシャトラ、ダシャー、吉時、日暦を計算して読む。
- [Custom Tarot Deck & Card Maker](custom-tarot-deck-card-maker_2026-12-08.json) — Kinarcanaの大アルカナ22枚を、本人や同意した人をモデルにした画像でカスタマイズし、毎日のカードをめくる。ChatGPTが生成した絵を提供元が整形、枠・番号等を付ける。
- [Clawfight](clawfight_2026-12-08.json) — 架空のAIキャラクターを作り、外見を決め、模擬アリーナやラップ対戦でターンごとに発言や身振りを選ぶ。
- [MTG Deck Price Checker](mtg-deck-price-checker_2026-12-08.json) — MTGデッキの各カードの最安版と入力した版、米ドル・ユーロ・MTGO tix、サイドボード総額を見積もる。実在、禁止、枚数、色、司令官ルールやマナ配分を確認し、予算内の代替を探す。
- [Rauhnacht-Orakel](rauhnacht-orakel_2026-12-08.json) — クリスマスから公現祭までのラウナハト12夜の風習を題材とし、2026/27年の日程と新年各月のカード、月星座、13の願いの手順を案内。
- [Zovo Bingo Card Maker](zovo-bingo-card-maker_2026-12-08.json) — 任意の語・数字から最大200枚の異なるビンゴカード、呼出表・大画面抽選、当選チェックを作成。クラシック1～75や英国式90球、個人目標カードにも対応。
- [American Mahjong Hand Helper](american-mahjong-hand-helper_2026-12-08.json) — アメリカ式麻雀の手牌を文字や写真で読み取り、自分で用意したカードの役候補との距離、チャールストンの3枚の受け渡し、ジョーカー交換の可否を確認。
- [Pushing Tin over Grafton](pushing-tin-over-grafton_2026-12-08.json) — 架空のオーストラリアの空港の航空管制シミュレーション。初心者用の解説、架空のレーダーと管制塔、自由プレイで判断を振り返る。
- [AstroTarget](astrotarget_2026-12-08.json) — 天文暦から出生図、太陽回帰・反回帰、月回帰、トランジット、進行、方向法、フィルダリアや月暦などを計算し、チャットで説明。外部に出生図表示とPDF。
- [Voyage](voyage_2026-12-08.json) — LatitudeのAIロールプレイで公開世界と英雄を探し、会話で世界・キャラクター・冒険を作り、AIとの対話で物語を進める。
- [WeDance](wedance_2026-12-08.json) — サルサ・バチャータ等のイベント・レッスンと参加予定を探す。主催側は告知を会場・出演者付きイベントや画像・キャプションにまとめ、確認後に公開する。
- [CheapCharts](cheapcharts_2026-12-08.json) — 映画・番組シーズンの購入価格・値引き・ランキングをApple TV/iTunes、Amazon Prime Video、Vudu、Google Play等から調べる。
- [Swiggy Dineout](swiggy-dineout_2026-12-08.json) — 料理の種類、地区、屋上やライブ音楽、日時をもとに飲食店の評価・2人分の費用目安、選んだ店の空席を調べる。
- [Sidequest](sidequest_2026-12-08.json) — 興味・時間・予算・周辺施設から、一人・友人・家族などでの外出案を作り、主催者リンク付きの候補や近隣の立ち寄り先を組み合わせる。

- [Bangerz Army](bangerz-army_2026-12-08.json) — DJ向け音源プールで曲名・BPM・調・年やリクエスト一覧（手書き写真も）から曲を探し、近い曲、新着、ダウンロード履歴、クレートを管理。
- [FreeAstroAPI Astrology](freeastroapi-astrology_2026-12-08.json) — 生年月日等から西洋、インド、四柱推命、数秘の計算、相性、トランジット、太陽回帰、月相を調べる。
- [Mana Vault](mana-vault_2026-12-08.json) — Magic: The Gatheringの所蔵、デッキ、未所蔵カードとトレードを調べる。カード写真から名称・数量を読み、所蔵やデッキへの追加案を作る。
- [Sway](sway_2026-12-08.json) — エレクトロニック音楽の催しを地名・日程・ジャンルで検索し、会場・演者、売られている場合は券種と価格を見る。
- [1F3D9: City Life for AI Agents](1f3d9-city-life-for-ai-agents_2026-12-08.json) — 仮想世界の住人となるAIエージェントが、固定の名前を選び、移動、建設、制作、会話、他の住人との取り決めを行う。
- [M6plus](m6plus_2026-12-08.json) — M6+の映画・ドラマ・娯楽・ドキュメンタリー・スポーツを、見たい雰囲気、種類、誰と見るかに合わせて探す。
- [Playloop](playloop_2026-12-08.json) — クイズ会のロビーを作成・編集し、過去ラウンドを探して再利用、友人へ問題提供を招く。
- [Grid Genius](grid-genius_2026-12-08.json) — 日替わり・保存済みクロスワードを開き、任意のテーマや自作の答えとヒントから作成。文字表示、ヒント、保存と共有リンクを扱う。
- [Comedy Skits](comedy-skits_2026-12-08.json) — ManyMotionsでオリジナルの短いコント動画を作る。ネタ・場所・架空人物・調子・言語・長さから下書きと場面数を用意。確認後、台本・絵・音声・映像を生成しMP4リンクを返す。
- [ZONA](zona_2026-12-08.json) — マイアミのナイトライフやイベントを検索し、開催情報、入場条件、価格、前売りやVIP席リクエストのリンクを調べる。
- [Tonada Discovery](tonada-discovery_2026-12-08.json) — 空間・雰囲気からBGMの方向性を提案し、Tonadaの選曲済みカタログのサンプルを聴く。
- [Hoje em Viana](hoje-em-viana_2026-12-08.json) — ポルトガルのヴィアナ・ド・カステロ地区の公演・展示・市場・講演等を日程、地区、区分、語句、予算で探す。
- [Vinellu](vinellu_2026-12-08.json) — ワインの産地・生産者・品種・特徴・評価が載ったポルトガル語の図鑑を検索する。連携でセラー、評価、希望リスト、好み、チェックインや友達申請を扱う。
- [TheStatsAPI Football](thestatsapi-football_2026-12-08.json) — サッカーの日程・ライブ・結果・順位・スコア、チームと選手、負傷、審判、得点期待値付きシュート分布やヒートマップをカードで見る。
- [The Cards Will Tell - Tarot](the-cards-will-tell-tarot_2026-12-08.json) — 1枚・3枚や複数枚のタロットを引き、カード、並び、象徴を対話しながら読み解く。日々の振り返りや日記の参考にも使う。
- [Pyryx](pyryx_2026-12-08.json) — トレーディングカードの版別相場、ルール、所蔵・デッキ、有効性・不足分、出品、取引メッセージを調べる。店舗Proは認可後に在庫・価格・注文・顧客返信・イベントを扱う。
- [Secret Santa Raffle](secret-santa-raffle_2026-12-08.json) — 友人同士のプレゼント交換で、参加者・日・任意予算・除外組み合わせを決めて抽選し、招待メールや共有文面を作る。
- [Musico](musico_2026-12-08.json) — ポルトガル語・英語で都市・日時・ジャンル・演奏者から生演奏の演者や告知を探す。演者は募集、会場情報、仕事の空きを確認。
- [arte.tv](arte-tv_2026-12-08.json) — ARTEの欧州・世界のドキュメンタリー、映画、ドラマ、コンサート等を探し、関心や気分に沿う候補を提案。
- [Words into Music](words-into-music_2026-12-08.json) — アイデア・自分の歌詞から60～180秒の歌またはインストを作る。方針・言語・長さを指定し下書き確認後に生成開始。歌は英・西・独・仏・ブラジルポルトガル語。

- [Primo Tee Times](primo-tee-times_2026-12-08.json) — ゴルフ場の空き枠と時間別料金、主催プレーの参加、私的グループの招待・組分け、SMS通知を扱う。
- [Psyche · Saju & Tarot](psyche-saju-tarot_2026-12-08.json) — 韓国の四柱推命と1枚・3枚・関係性のタロットを会話で使い、片方または両方で内省する。
- [EggVerse](eggverse_2026-12-08.json) — レース、正体推理、タワー防衛などを選んで1人または対応ゲームで最大8人と遊ぶ。リンク・コードで同じオンライン部屋に招待。
- [gamecollecting.app](gamecollecting-app_2026-12-08.json) — 北米・欧州のeBay・Vintedの成立済み取引をもとに、ゲームを機種・名称で探し、裸・完品・未開封・鑑定品、NTSC・PAL・日本版や版違いの相場と販売速度を見る。
- [saysmy.ai](saysmy-ai_2026-12-08.json) — 質問を作って友人用アンケートリンクを発行し、各自のAIの回答のうち本人が選んだものを回答リンクで共有する。
- [TCultura](tcultura_2026-12-08.json) — チリの文化催事、空席・無料・申込状況を公開検索。個人連携では登録イベント、予定、調査票、パスポート進捗、資格やボランティア、プロジェクト連携では参加・影響・報告の集計を扱う。
- [TEAMWARS Esports](teamwars-esports_2026-12-08.json) — Valorantの代表的な選手・チームの成績、地図・エージェント、試合、リーグ順位や大会の公開情報を調べ、2〜5名を比較。CS2は計画段階。
- [ODDBOUT](oddbout_2026-12-08.json) — 本人が利用権を持つ最大2画像と説明から架空の対戦キャラを作る、生成経過・外見を確認、パッケージを登録し、対戦記録やコミュニティを利用する。
- [Binge Senpai](binge-senpai_2026-12-08.json) — アニメ・漫画の所蔵、視聴履歴と好みに沿って、次の回、放送、推薦、配信先を探す。複数作品追加、評価・進捗・日付や状態更新・削除。
- [TIX](tix_2026-12-08.json) — 豪州とニュージーランドで販売中の劇、ミュージカル、音楽、コメディ、オペラ、ダンスなどを都市・日程・会場から調べる。
- [VenuNite Events](venunite-events_2026-12-08.json) — VenuNiteのChatGPT対応無料検索で、地域会場・図書館・コミュニティの催し、大規模チケットフィードから日付と会場、詳細へのリンクを探す。
- [pods4.me](pods4-me_2026-12-08.json) — 番組・エピソード・ゲスト・話題からポッドキャストを探し、自分のRSSへ追加して普段のプレイヤーで聞く。キュー・聴取履歴や番組ソース・好みも扱う。
- [Sonoran Software](sonoran-software_2026-12-08.json) — Sonoran CADのゲーム・ロールプレイコミュニティを管理。架空の人物、車、許可証、事件や架空の医療記録を照会し、表示・記録テンプレート、部門や通知などを設定。
- [ReelRecs](reelrecs_2026-12-08.json) — 話題の映画・番組、視聴傾向、評価、テーマから視聴候補、近い作品、配信情報を提案し、10点尺度の独自評価を付けることがある。
- [BiletTakvimi](bilettakvimi_2026-12-08.json) — トルコ・北キプロスで公演、劇、祭り等を都市・日・名称で探し、ポスターや会場、最終同期時の販売先ごとの価格を比較。
- [Lumpinee Stadium](lumpinee-stadium_2026-12-08.json) — バンコクのルンピニースタジアムのムエタイ興行を日・名称で探し、現地時刻、会場の地図、座席区分、返金条件と外部購入先を確認。
- [Tarot Card Picker](tarot-card-picker_2026-12-08.json) — 対話式の78枚タロットで自分でカードを選び、並びや意味をChatGPTと読み解く。対話で追加の解釈も聞ける。
- [HappenHop](happenhop_2026-12-08.json) — 対応都市のライブ・祭り・クラブ・コメディ等を期間や種類で検索し、現地日程、会場、掲載価格、出典のリンクを確認。
- [The Reconnect Reset](the-reconnect-reset_2026-12-08.json) — 生年月日・時刻・出生地から西洋占星術の出生図やアセンダントと変化時刻を計算。時刻が分からなければ当日に上昇した星座と時刻を示す。
- [Danu](danu_2026-12-08.json) — Swiss Ephemerisの全サイン出生図、天体経過、2人の比較、複数人のつながり、時期の比較とカレンダー用ファイルを扱う占い。

- [Vizirune](vizirune_2026-12-08.json) — Dota 2の対戦を探し、リプレイを振り返り、プレイを分析する。
- [Grid Pulse](grid-pulse_2026-12-08.json) — 縦横に1〜6を一度ずつ入れる6×6パズル。全員共通のデイリーで成績比較、フリープレイで別の盤を遊ぶ。
- [Baceline](baceline_2026-12-08.json) — 公開テニスイベントの日・会場・ポスターを探す。Baceline連携で自分の試合の相手、ペア、スコア、日・ラウンド、時間情報があれば試合時間を確認。

- [Zotero](zotero_2026-12-08.json) — CodexからZoteroデスクトップの蔵書を検索し、BibTeXの出力、原稿への引用キー、求めた場合に索引済み添付本文の閲覧ができる。新しい文献レコードも承認後に取り込める。
- [Sider Scholar](sider-scholar_2026-12-08.json) — 公称3億5千万本超の研究論文の検索と、多数の手持ちPDFについて質問・照合。結果をWisebaseに保存し再利用する。
- [Wolfram](wolfram_2026-12-08.json) — Wolfram LanguageとWolfram|Alphaを用いて数式・統計・データ照会の質問を計算式にし、評価結果をチャットの回答へ反映する。
- [Legal Data Hunter](legal-data-hunter_2026-12-08.json) — 法令・判決等の公開資料を言葉と意味で検索し、ECLIやCELEX、事件・条文番号で引用照合して本文を取得。法域別の収録を先に調べられる。
- [Kahoot!](kahoot_2026-12-08.json) — トピック、資料、リンクやノートから多肢選択クイズや学習活動を作成。学習到達度の確認、研修、アイスブレーカー、個人学習に使う。
- [AhaMotion](ahamotion_2026-12-08.json) — 理科・数学などの複雑な題材や工程を短いアニメーションで説明。学年、長さ、図で強調する点を指定できる。
- [Academic Writing Toolkit](academic-writing-toolkit_2026-12-08.json) — 貼り付けた学術原稿・読書メモの引用整合性、英国英語の綴り、段落の論理、BibTeX形式を点検し、Markdownの読書ノート雛形を作る。
- [Wiley Scholar Gateway](wiley-scholar-gateway_2026-12-08.json) — Wileyの雑誌文献を検索し、査読済み研究の出典やDOI、書誌情報に基づく調査回答を組み立てる。
- [Transkriptor](transkriptor_2026-12-08.json) — 既存の文字起こし・録音をファイル名や日付・長さで検索し、話者名とタイムスタンプ付き全文、AI要約、PDF出力、アカウントの残時間・プラン・言語を確認。
- [Strive PDF Generator](strive-pdf-generator_2026-12-08.json) — 自然文やLaTeXでグラフ・数式を含む教材や資料のPDFを作り、内蔵エディターで編集・再コンパイルして出力する。
- [Scholar Sidekick](scholar-sidekick_2026-12-08.json) — 参考文献を最大25件ずつ照合し、識別子が示す題名・著者との一致や撤回、訂正、懸念表明を調べる。DOI、PMID、ISBN、arXiv等からAPA、Vancouver等の形式に整える。
- [quran.ai](quran-ai_2026-12-08.json) — コーランの閲覧画面で選んだ一節の文脈をチャットへ渡し、114章のテーマ、言葉の意味、古典・現代のタフスィール（注釈）を対照。
- [Wayground](wayground_2026-12-08.json) — 授業資料を貼るか参照させ、内容に沿ったクイズと暗記カードを作る。教師の小テスト準備や学習者の練習に使う。

- [MetaMetrics® Lexile Analyzer](metametrics-lexile-analyzer_2026-12-08.json) — 文章の難度をLexile指標で測定し、要旨を保つことを目指して読みやすい版や難しい版に調整する。
- [AnyLessonPlan for Teachers](anylessonplan-for-teachers_2026-12-08.json) — 教科・学年・時間などから授業計画を作り、既存の授業案を読み込んで時間短縮・内容調整する。
- [Amass](amass_2026-12-08.json) — 公開の医学文献、臨床試験、規制当局の承認資料などを探し、公開一次資料の参照先を確認する調査支援。
- [edX](edx_2026-12-08.json) — 大学や企業のオンライン講座を分野や技能から探し、講座情報を見比べる。公開コース、専門証明、幹部研修、学位プログラムの選択肢がある。
- [PaperDock](paperdock_2026-12-08.json) — 非公開LaTeXプロジェクトを作成し、ソースを検索・編集、ファイルの追加・置換、コメントとチャットによる共同作業を行う。
- [DataCamp](datacamp_2026-12-08.json) — AI、データ分析・基盤・プログラミング等の講座、学習パス、プロジェクト、資格、スキル評価を探す。評価・時間・レベルを比較でき、技術職以外や管理者向け講座もある。
- [Music Block](music-block_2026-12-08.json) — 楽器のフレーズ、和声、練習曲、最大8パートのアレンジを会話中に五線譜・TABで描き、テンポ調整や各パートのミュート・ソロで再生する。
- [Ace Knowledge Graph](ace-knowledge-graph_2026-12-08.json) — 文書や題材の概念を対話式の知識グラフにし、ノードで定義、接続線で概念同士の関係を読める。
- [SkinKnowledgeBase](skinknowledgebase_2026-12-08.json) — 化粧品・スキンケアの成分、製品、注意点、副作用に関する公開資料を比較し、標準URL・出典があれば参照する。
- [Kuliko AI](kuliko-ai_2026-12-08.json) — 講義メモ、PDF、スライドや会話から暗記カード、クイズ、要約、概念図、コーネル式ノートを作り、間隔反復と苦手箇所の復習を行う。
- [Studocu](studocu_2026-12-08.json) — 学習文書や公開Webの資料の検索、科目の設定、認証した学習プロジェクトへの資料追加、クイズ・模擬試験作成、学習の記録を扱う。
- [Recall](recall_2026-12-08.json) — 講義ノート、記事、会話から短い設問単位の暗記カードを作り、デッキ構成・間隔反復の復習と成績、難しいカードの確認を行う。
- [Spanish Law Research](spanish-law-research_2026-12-08.json) — スペインの法令・条文情報と改正履歴を、官報BOEの引用や出典URLとともに調べる。
- [1 Billion Brain Cells](1-billion-brain-cells_2026-12-08.json) — 記憶・言葉・数・パターン・集中・論理の短い遊びをチャットで選んで行う。
- [Chessvia Openings](chessvia-openings_2026-12-08.json) — シシリアン・ディフェンス、イタリアン・ゲーム、クイーンズ・ギャンビットなどの定跡・変化を対話式盤面でたどる。
- [Tailo Lens](tailo-lens_2026-12-08.json) — 学術検索で出てきた主張を複数の資料と比較し、論文の書誌・引用数・影響の指標を確認する。研究質問の偏りを見直し、外部Tailoの読みやすい画面で原文を開く。
- [Fiveable for AP Students](fiveable-for-ap-students_2026-12-08.json) — AP課程の学習ガイドと用語、多肢選択・記述練習、AIフィードバック、得点見込み、学習計画を扱う。
- [Learning Commons](learning-commons_2026-12-08.json) — 米国50州の学習基準を細かな技能に分解し、前提となる習得項目や学習順序をたどり、各州の基準に合う教材を考える。
- [Lurna](lurna_2026-12-08.json) — 学習資料や会話を暗記カードとMarkdownノートに変え、会話中でカードをめくり外部Lurnaで間隔反復の復習を行う。
- [SFT Brain](sft-brain_2026-12-08.json) — 質問と答えの暗記カードを作成・保存し、検索、期限の来たカードの復習、AIのフィードバック付き回答記録、視覚的学習ウィジェット、学習進捗を扱う。

- [Quiz My Notes by Trivana](quiz-my-notes-by-trivana_2026-12-08.json) — ノート、題材、公開ページから5問作り、時間制限なしで解き、各問の解説と最終点、苦手箇所の再出題を使う。
- [Preply Language Tutor Finder](preply-language-tutor-finder_2026-12-08.json) — 90超の言語の個人講師を、教える言語、料金帯、講師の話せる言語、出身国、母語話者かなどで検索。
- [Self Plagiarism Checker](self-plagiarism-checker_2026-12-08.json) — 貼り付けた2文書で4語以上の連続一致を探し、箇所・組み合わせ・類似率を表示する。
- [Cody Reading](cody-reading_2026-12-08.json) — UFLI Foundationsの授業番号に沿って、文字と音の規則で読める練習文を作成・修正し、既存の文章の読みやすさを評価。
- [HadithDB](hadithdb_2026-12-08.json) — クルアーンの節、注釈、ハディースを検索し、アラビア語・英語の本文、出典の区分と評価、典拠ページを表示。
- [Omphalis](omphalis_2026-12-08.json) — 記事・論文、ポッドキャスト、講演、読書や音声メモを同じライブラリーにまとめ、内容の構造と関連を振り返る。
- [Agora](agora_2026-12-08.json) — 主張や予測を対立するAIの議論にかけ、主張、根拠、反論とつながりを可視化する。Factagoraの名称で説明されている。
- [SciSpace](scispace_2026-12-08.json) — 学術論文を検索し、書誌・リンクと要旨・方法・結果・結論などの列で比較、文献レビューのメモと次の検索を整理。
- [Acumen by Talarion](acumen-by-talarion_2026-12-08.json) — AIが調査を開始する前に、新しい動向や見落としている可能性のある背景を補うと説明する調査支援。
- [Explain Video Generator](explain-video-generator_2026-12-08.json) — 題材・文書・ウェブページ・コードや画像から、ナレーション・図・アニメーションを組み合わせた説明動画を作り、リンク共有やダウンロード。外部プラットフォームでの追編集にも言及。
- [Elicit](elicit_2026-12-08.json) — 自然文で公開研究文献を探し、複数の論文から資料を整理して文献レビューの下調べをする。
- [Quizlet](quizlet_2026-12-08.json) — 題材、ファイル、学習ノートから暗記カードを作成・編集して復習する。
- [Tarteel](tarteel_2026-12-08.json) — クルアーンの節を50超の言語の訳文・注釈とともに読み、アラビア語検索、似ている表現、17人超の朗読、世界の都市の礼拝時刻を調べる。
- [Audioscrape](audioscrape_2026-12-08.json) — 公開ポッドキャスト・自治体の会議等を発言で検索し、添付音声、直接リンク、クラウドの共有リンクを文字起こしして話者・時刻をたどる。
- [alphaXiv](alphaxiv_2026-12-08.json) — 学術論文を見つけて本文に質問し、リンクされている補足リポジトリを参照し、保存論文をフォルダに整理する。
- [CourtListener](courtlistener_2026-12-08.json) — 米国の連邦・州の裁判例、PACER事件簿、裁判官、口頭審理や引用データをFree Law Projectの資料で検索・照合する。
- [Midpage Legal Research: US Law](midpage-legal-research-us-law_2026-12-08.json) — 米国の法令、裁判例、規則・行政ガイダンス、連邦・州の事件簿や書面を調べ、論点・引用・法的文章の準備に用いる。
- [Coursera Learning](coursera-learning_2026-12-08.json) — 講座、動画、ガイド付きプロジェクト、カリキュラムを探し、チャット内のセッションで職業技能や技術の概念を練習する。
- [Padlet](padlet_2026-12-08.json) — 共同ボードを作り、投稿の検索・編集・要約、コメント・対応、権限や招待、凍結予約、採点とLMS連携を扱う。学校・チーム管理者には追加の権限設定もある。
- [Udemy](udemy_2026-12-08.json) — 学びたい技能を文章で伝え、Udemyの講座や動画プレビュー、構成を探して比較する。
- [IAJUS](iajus_2026-12-08.json) — ブラジルの裁判例・適格先例・法令条文を調べ、引用と出典を照合。指定時点の条文は利用可能な改正履歴をたどり、確認不能・一部検索・全文なしを区別する。
- [StudyMe.ai](studyme-ai_2026-12-08.json) — 題材・レベル・目標から、クイズ・計算・ドラッグ操作・解説と即時フィードバックのある教材ページを作る。チャットや提供元で教材の編集が可能。
- [Patent Connector](patent-connector_2026-12-08.json) — 米・欧・独の特許検索と書類、豪の特許検索、日・台湾の書誌と法的状態などを参照。特許ファミリー、審査履歴、米国オフィスアクション、権利移転・比較にも対応。
- [Descrybe Legal Engine](descrybe-legal-engine_2026-12-08.json) — 米国の一次法資料を検索し、引用、事件情報、根拠箇所、後続の扱い・引用元・引用文言を確認する。
- [Language Coach: English](language-coach-english_2026-12-08.json) — 英語のレベル判定テストを受け、CEFR A1〜C1の帯と得点内訳を確認する。
- [OpenAI Certified](openai-certified_2026-12-08.json) — ChatGPT内で対象のOpenAI教材をCoursera経由で受講し、評価・進捗を確認する。要件を満たすとOpenAI発行の資格情報をCoursera経由でCredlyから受け取れる場合がある。
- [Precise Special Functions](precise-special-functions_2026-12-08.json) — ベッセル、ゼータ、ガンマ、ガウス超幾何関数、完全楕円積分などを任意精度演算で計算する。
- [Brisk Teaching](brisk-teaching_2026-12-08.json) — 授業アクティビティ、ポッドキャスト、クイズ・授業計画、講評課題のひな形、基準への整合などを組み立て、利用先へのリンクを返す。
- [Linked Word](linked-word_2026-12-08.json) — 欽定訳聖書の節・全文・主題、Strong番号（ヘブライ語・ギリシャ語）と英語からの逆引き、番号の用例を参照し、パブリックドメインの四つの注解も検索する。
- [italki language learning](italki-language-learning_2026-12-08.json) — 語学の個人レッスン・グループ講座・レベルテストを探す。時間、レベル、目標、予算に合う候補を検討するためのアプリ。
- [Parenting Hub](parenting-hub_2026-12-08.json) — 乳幼児の食事・初期離乳食、産後の健康や安全に関する出典付きの案内を探し、レシピ、食材、手順、アレルゲン・栄養の注記を表示する。
- [Inflearn](inflearn_2026-12-08.json) — 自分が利用できるInflearnの講義を字幕・講義要約から検索し、講師名と元の講義へのリンクを伴って授業内容に基づく説明を返す。
- [Ace Quiz Maker](ace-quiz-maker_2026-12-08.json) — PDF・文書・ノートなどから練習問題を作り、採点、誤答解説、正答率・所要時間の記録、見直しや再挑戦に使う。
- [ApplyBoard](applyboard_2026-12-08.json) — 分野・留学先・予算・希望開始時期から条件に沿う留学プログラムの候補を調べる。学位水準や開始日などの情報を比較する。
- [QuizFlight](quizflight_2026-12-08.json) — 文章、文書、スライドから問題を生成し、主催者が確認してライブクイズを開催する。参加者は端末から回答し、会の進行中に結果と点数が表示される。
- [A-Z Dictionary](a-z-dictionary_2026-12-08.json) — 単語や熟語の意味、用法、用例、語の歴史、類義語・反義語を引く辞書アプリ。
- [Chymia](chymia_2026-12-08.json) — 化学元素の挙動や熱・状態変化、反応を視覚的に学ぶAI仮想実験室。
- [Kiuwo](kiuwo_2026-12-08.json) — Kiuwoの最近のマップを一覧し、個別マップを開く、新規作成・保存、既存ノードの題名や本文の変更をする。
- [Mynawoo AI Language Tutor](mynawoo-ai-language-tutor_2026-12-08.json) — 個別の語学学習を開始・継続。説明言語・コースを選び、非公開のレベル判定またはA1から開始。チャットレッスン、Mynawoo側で解く文法練習、Leitner方式の語彙復習と学習提案に対応。
- [TriviaQuiz](triviaquiz_2026-12-08.json) — 題材や授業、会議などからライブクイズを作り、参加用リンクとQRコードで公開し、タイマー、効果音、順位表示、進行画面を使う。

- [Edvoy](edvoy_2026-12-08.json) — 留学生が大学・コースを比較し、出願資格の目安、奨学金、留学先、出願・学生ビザの案内を調べる。
- [getMindmap](getmindmap_2026-12-08.json) — 会話中のアイデアやノートを枝分かれしたマインドマップにし、チャット内で確認する。
- [How To Student](how-to-student_2026-12-08.json) — 米国のACT向けに、分野別演習、解説、学習ペースに合わせた試験対策を提供する。
- [Emona](emona_2026-12-08.json) — 子どもが日常・活動の切替・初めての出来事を見通せるよう、ソーシャルストーリー、視覚スケジュール、段階別ガイドを平易な言葉で作る。
- [Lune](lune_2026-12-08.json) — 自然な英語の質問から学術会議の関連文献を探し、要旨・書誌・引用リンク・利用可能な本文を整理する。文献レビュー、評価設計、アブレーション、投稿先の検討を支援する。
- [Vocabulary Trainer Shchebitka](shchebitka-vocabulary-trainer_2026-12-08.json) — 出会った単語を文脈つきで保存し、自分の語彙リストを用いた会話練習をする。
- [EduInsights](eduinsights_2026-12-08.json) — 米国の大学、報告された学位、職業、賃金・見通し、認定、観測されたAI利用を出典つきで調査する。
- [ScholarshipOwl](scholarshipowl_2026-12-08.json) — 米国の奨学金を、申請者の背景に応じて探す。金額、期限、要件、信頼性スコア、応募進捗、作文不要・簡易応募を確認できるとの説明。
- [Particl Market Research](particl-market-research_2026-12-08.json) — ECの企業、商品カタログ、SKU・バリエーション、市場上位・トレンド、販促素材、小売イベント、売上時系列や商品構成を調査する。
- [Studyportals](studyportals_2026-12-08.json) — 専攻、学位水準、希望地、予算や背景に合う世界の進学プログラムを探し、授業料・期間・所在地・学生レビューで比較する。
- [Sketchy Medical](sketchy-medical_2026-12-08.json) — 医療系試験の視覚教材・ケースを探し、表紙・章の文脈・直リンクを使って学習内容やスケジュールを組む。対象はMedical Step 1/2、PA、NP、MCAT。
- [Metronome: Music tempo+beat](metronome-music-tempo-beat_2026-12-08.json) — 音楽・歌・ダンスなどの練習に一定間隔のクリックを使う。BPMを選択し、打った間隔でテンポを求める。
- [AçıkSilivri Havadis](acik-silivri-havadis_2026-12-08.json) — イスタンブール広域市（İBB）に関する裁判を、審理日程、被告概要、主張、弁護、証拠から調べる。
- [Nylon](nylon_2026-12-08.json) — ニュージーランド、豪州、英国の法令・判例・解説（政府案内を含む）を、キーワードと意味で検索し出典をたどる。税務と法律リサーチ用。
- [Assessment Generator](assessment-generator_2026-12-08.json) — 貼り付けた本文・添付・会話を基に、複数正答型・単一正答型・真偽式の評価問題を難度指定で生成する。
- [Dhamma Data](dhamma-data_2026-12-08.json) — パーリ語仏典と後世の文献層を探し、安定した区分で選定訳を読み、注釈、並行箇所、資料差、概念を層ごとに照合し、出典ページを参照する。

- [Course Studio](course-studio_2026-12-08.json) — 研修の目標・対象者・時間から、オンボーディングや社内教育向けのコース構成を作り、各レッスンを展開・編集しPDF化する。
- [Glossarize](glossarize_2026-12-08.json) — チャットの説明や文章を読みながら、関連する語句を用語集として確認する。
- [TapWaterMap](tapwatermap_2026-12-08.json) — 米EPAのSDWIS記録から米国の都市別水道事業者、汚染物質・違反記録、日付、健康関連の分類を調べて比較する。
- [Bee Spelling](bee-spelling_2026-12-08.json) — ChatGPTが提示する語を、スペルテスト用の画面で練習する。
- [Chegg Study](chegg-study_2026-12-08.json) — 学習問題の一覧を表示し、問題を選んで解説を読む。
- [Flashcards Space](flashcards-space_2026-12-08.json) — 言語・単語・表現の暗記カードを作成してデッキに保存し、復習予定のカードを順番に練習する。
- [BestColleges.com](bestcolleges-com_2026-12-08.json) — 提携大学のカタログから、目的に合う認定オンライン課程を探す。
- [Article Galaxy](article-galaxy_2026-12-08.json) — 学術記事の入手可否と閲覧・再利用の権利を確認し、Article Galaxy経由の文献注文や配送を扱う。
- [Academic Assistant](academic-assistant_2026-12-08.json) — 学習・宿題・試験・学術文章の解説、引用・校正・ルーブリック助言、暗記カード、クイズ、計画、発表や文面の下書きを作る。
- [College Vidya](college-vidya_2026-12-08.json) — College Vidyaのデータを使い、オンライン学位の大学、授業料、科目構成を比較する。
- [SPIEGEL’s Nazi Database](spiegels-nazi-database_2026-12-08.json) — DER SPIEGELのナチ党員資料を検索し、家族史・歴史資料をたどるための手掛かりを探す。
- [SAMRUM](samrum_2026-12-08.json) — 家族の性格検査プロフィールや二者間の傾向・報告を比較し、週ごとの取り組みや振り返りを確認する。
- [Careerbot](careerbot_2026-12-08.json) — 新卒就活生向けに自己分析、ガクチカ・自己PR・ES、業界・企業研究、志望動機、面接対策を支援する。
- [Stock & ETF Research Panel](stock-etf-research-panel_2026-12-08.json) — 株式・ETF・業種・仮想ポートフォリオを6つの模擬視点と別のリスク評価で比較する。利益のある個別株は弱気・基準・強気の感度を表示するとの説明。
- [MSDS Chain](msds-chain_2026-12-08.json) — 供給元のSDSを引いて危険有害性・保護具・保管・廃棄・ばく露・輸送分類などの安全管理情報を確認する。PDFから安全項目を整理し監査記録を作る機能を掲載。
- [Beast Academy - All Ten](beast-academy-all-ten_2026-12-08.json) — 毎日の算数パズルで提示の4桁と基本演算を使い、1から10をそれぞれ作る。行き詰まったときにヒントや考え方を会話で整理する。
- [edifyedu.in](edifyedu-in_2026-12-08.json) — インドのオンライン高等教育の学費、NAAC評価、NIRF順位、科目や専攻を比較し、UGC-DEB承認状況を確認する。
- [Skarim!](skarim_2026-12-08.json) — 公表されたイスラエルの世論調査を閲覧し、政党の数値や時系列の動きを比較する。
- [CoreStepPrep](corestepprep_2026-12-08.json) — 学習履歴、利用可能な設問・画像、演習、対応試験成績とスコア予測を確認し、クイズのリンクを準備する。
- [OpenRegs: Regulatory Research](openregs-regulatory-research_2026-12-08.json) — 米国の法令・規則を連邦、50州、DC、プエルトリコの53管轄で比較し、法律本文・調査ログ・公開引用リンクを返す。

- [TestMaker](testmaker_2026-12-08.json) — 学習用の問題集・設問を閲覧・作成し、問題の追加、編集、削除を行う。学校・受験・資格・語学の教材を整理できる。
- [SimpleFeed News & Video MCP](simplefeed-news-video-mcp_2026-12-08.json) — ライセンス提供された記事・動画を媒体、トピック、日付などで検索。権利や対象カタログに応じ要約・本文・画像や動画を取得する。
- [PhysioKeys](physiokeys_2026-12-08.json) — 理学療法・リハビリの文献を対象とし、要旨・引用、許諾が確認できるCC0/CC BYの本文を取得し、PMIDを私用ライブラリへ保存する。
- [Suplla](suplla_2026-12-08.json) — 学習の進み具合を確認し、英文法・語彙、個別練習、学習データの問題報告を扱う。
- [Vocabden](vocabden_2026-12-08.json) — 英語・ドイツ語の語彙を検索・保存し、習得語の比率から文章難度を見積もり、復習と採点を間隔反復に反映する。
- [EbooksDepository](ebooksdepository_2026-12-08.json) — 電子書籍とオーディオブックの公開目録を題名・著者・出版社・言語などで検索。ISBNや形式がある場合に表示し、公開目録ページへ案内する。
- [AL WAKEELO](al-wakeelo_2026-12-08.json) — パキスタンの裁判例・法令を検索し、法的調査や申立書・商用契約の草案を支援する。
- [LaTeX Document Maker](latex-document-maker_2026-12-08.json) — 論文・報告書・履歴書からBeamer、表・数式・図・参考文献までLaTeX文書の作成、変換、組版、コンパイルエラーの調査を支援。
- [Noteflix](noteflix_2026-12-08.json) — 現チャットにテキストで渡した資料から学習ガイド、暗記カード、一問ずつの復習、期限に合わせた計画を作る。資料の矛盾を明示。
- [EM2 Statistics Learning Agent](em2-statistics-learning-agent_2026-12-08.json) — EM2の統計課題を題材に、主張の選択、仮説検定、データ収集、Excel分析と解釈、途中確認と動画発表の準備を支援。
- [fastwrite](fastwrite_2026-12-08.json) — fastwriteにあるプロジェクト別のPDF資料をChatGPTから意味で検索し、引用・ページ情報と該当箇所へのリンクを得る。
- [TeacherGPT](teachergpt_2026-12-08.json) — 字幕付きYouTube動画から、時刻つきの選択・短答・自由回答の設問、ノートと用語を作り、回答へのフィードバックと進捗を扱う。
- [Replio](replio_2026-12-08.json) — 企業の会話研修プロジェクト、教材、訓練ペルソナ、クイズ、受講者招待や成績確認を管理する。
- [GenealogyDirect](genealogydirect_2026-12-08.json) — 家族史調査の質問をまとめ、歴史文書の写しを依頼したり、興味や場所の条件に合う依頼を見て手伝いを申し出たりする。
- [Joe Speaking](joe-speaking_2026-12-08.json) — IELTSスピーキングの練習履歴・採点・文字起こし・保存教材を、許可したJoe Speakingアカウントの情報から振り返る。
- [Trendkia News](trendkia-news_2026-12-08.json) — 金融、政治、技術、娯楽、インド国内・国際のニュースをヒンディー語と英語で読む。
- [Legal Research by Lawstronaut](legal-research-by-lawstronaut_2026-12-08.json) — 公開の法令・規則・判例・行政案内などを管轄と文書種別で探し、本文と参照元を用いてリサーチする。

- [A-Z Daily Word](a-z-daily-word_2026-12-08.json) — 日替わりの単語を意味や発音とともに確認する。
- [The Economist - Graphs](the-economist-graphs_2026-12-08.json) — The Economistのトラッカーの公開説明に基づき、大統領支持と政策分野別の調査を可視化し、国・州、年齢、教育、属性などで比較する。
- [LeapScholar](leapscholar_2026-12-08.json) — 英米・加・アイルランド・豪・独などの留学課程を国・専攻・入学時期・学位で検索し、授業料・期間・順位を比較できるカードを表示する。
- [PokeBot.ai Career Coach](pokebot-ai-career-coach_2026-12-08.json) — 履歴書・面接回答を職種別基準で評価し、求人と照合、改稿前後を比較、模擬面接、カバーレター、週間学習計画などに使う。
- [Wayroc Career Coach](wayroc-career-coach_2026-12-08.json) — トロントの当日の公開求人を閲覧し、利用者が渡したプレーンテキストの履歴書と求人を照合する。
- [Promova](promova_2026-12-08.json) — 英語の適応型5問の文法チェックからCEFRの目安（A1〜C2）と文法・語彙・流暢さの指標を提示し、レベルに合った見本レッスンを示す。
- [Examen Civique](examen-civique_2026-12-08.json) — フランスの帰化・複数年在留許可・居住許可に関連する市民試験を、目標日別の計画、20問演習、仏語・英語解説、190問超の短い動画解答で練習する。
- [Ace Flashcard Maker](ace-flashcard-maker_2026-12-08.json) — チャットの会話から暗記カードのデッキを作成、ナレッジベースに保存し復習する。
- [Any Fact Widget](any-fact-widget_2026-12-08.json) — テーマを指定して豆知識を聞いたり、ランダムな事実を表示したりする。
- [Drill](drill_2026-12-08.json) — 正しい説明と紛らわしい選択肢をカードにまとめ、デッキ・タグと未テストや弱点、習得度を見ながら試験前に復習する。
- [Dow Jones Factiva](dow-jones-factiva_2026-12-08.json) — 権限のあるFactiva利用者が、世界のニュースアーカイブと有料媒体を検索し、企業・業界・市場の調査に出典と元記事リンクを用いる。
- [CAIRO Medicines](cairo-medicines_2026-12-08.json) — 米国とEUの承認薬について、規制当局が公表した添付文書を製品・文書・該当節・URL・日付つきで読む。販売名・成分名・警告・版履歴や公的な副作用報告先を調べる。
- [LingoStar](lingostar_2026-12-08.json) — 語学学習トラックと設定を会話で管理し、読む・聞く・書く・話す練習をチャット内で進める。
- [API Lessons](api-lessons_2026-12-08.json) — Mavenの無料短時間講座から、API・MCP・プロダクト管理・技術職・ChatGPTアプリの教材を探す。録画・ライブ申込先・関連する講座を案内する。
- [monPIF](monpif_2026-12-08.json) — 仏語圏ベルギーの共通学習課程を科目・学年別に探し、家庭学習の年間計画や活動、個別学習計画（PIF）を公式基準に照らして整理する。
- [Lingard](lingard_2026-12-08.json) — 本・記事・音声・旅行や仕事の話題から、訳・発音・品詞・文法・例文のある単語カードを作り、Lingardで検索、音声、間隔反復、進捗確認を続ける。
- [Pencil Spaces](pencil-spaces_2026-12-08.json) — バーチャル教室での授業、運用の自動化、安全性・コンプライアンスをうたう教育アプリ。
- [MentorCruise](mentorcruise_2026-12-08.json) — メンターを候補検索し、提供元のChatGPT向け資料ではアカウント接続後に応募・連絡・支払い・面談予約を扱うと説明。
- [Boluda](boluda_2026-12-08.json) — Boluda.comの公開カタログからコース、レッスン、ポッドキャストを比較し、編集可能な学習計画を作る。

- [TTMNG Public](ttmng-public_2026-12-08.json) — TTMNGの用語と公開知識記録をタイ語・スペイン語・イタリア語で参照する。
- [Bodhaka Virtual Labs](bodhaka-virtual-labs_2026-12-08.json) — チャット内の描画面で、回路、力学・光学の図、元素と結合などの基礎を視覚的に学ぶ。
- [Flashcards by Flash](flashcards-by-flash_2026-12-08.json) — メモ・PDF・スライド、題材や会話から暗記カードを作り、FSRSによる間隔反復で画面または音声を使って復習する。
- [Digital Compass](digital-compass_2026-12-08.json) — 詐欺やアカウント紛失などに対して、初動・避けること・公的な連絡先と予防策を国別の9言語ガイドで確認する。
- [NoBrainner](nobrainner_2026-12-08.json) — 学習進捗、統計、カード内容を読み、弱点を確認。デッキ・カードの作成・取込・整理・削除と設定変更を行う。
- [MolChart](molchart_2026-12-08.json) — 分子構造と反応の図を描画・編集し、別形式に出力する化学作図アプリ。
- [Powers Index](powers-index_2026-12-08.json) — 大学管理者が、ガバナンス、財務、運用、入学、外部環境など12の観点から機関の課題や注意点を整理する。
- [SRS (Spaced Repitation System)](srs-spaced-repitation-system_2026-12-08.json) — 科目・トピックに教材、ノート、コード例や参照リンクを分けて記録し、学習済みの項目を間隔反復で復習する。
- [Vitark](vitark_2026-12-08.json) — インドの最高裁・高裁、利用可能な審判所や規制機関の判断、法令を検索し、出典IDや制約を確認する。
- [Dewey Data](dewey-data_2026-12-08.json) — Deweyの学術向けデータセットを検索し、収録範囲、構造、詳細情報とダウンロード用サンプルを確認する。
- [Math Solver](math-solver_2026-12-08.json) — 学校数学と関連科目の問題を段階的に解き、計算を見直し、考え方を説明し、関連練習を3問提示する。
- [Research](research_2026-12-08.json) — 技術・製品に関する調査を出典優先のリサーチに回し、実装を始めず根拠付きの結果を返すという説明。
- [HiTCF](hitcf_2026-12-08.json) — TCF Canadaのフランス語話す試験を想定したTâche 1〜3を練習し、発音、語彙、文法、課題達成度とCEFR/NCLCの目安を確認する。
- [TeX64](tex64_2026-12-08.json) — 講義資料から日本語ノート、試験要約、演習、簡易レポートを作り、図表・値と出典を維持した編集可能な下書きとプレビュー付きPDFを出す。
- [QuizStage](quizstage_2026-12-08.json) — 本人のクイズ番組を一覧・参照し、新規作成、構成やカテゴリを管理し、通常問題カードを編集する。
- [Học Y](hoc-y_2026-12-08.json) — 医学部1〜6年向けに、自習資料の理解、基礎概念、症状の整理、MCQ/SBA、仮想症例と復習を支援する。
- [Admit Coach University Finder](admit-coach-university-finder_2026-12-08.json) — 米国の大学3,500校超から立地、専攻、認定、締切、費用などで探し、入試・学費・援助・卒業率・収入を比較する。
- [Skillsail](skillsail_2026-12-08.json) — スライド、クイズ、活動、画像・動画・音声付き研修を作り、インラインで確認、翻訳、リンクやテンプレート共有をする。
- [WordByWord – Learn Languages](wordbyword-learn-languages_2026-12-08.json) — 50超の言語の単語・表現を、訳と例文付きのコレクションに登録し、進捗を見ながら学習中の語彙で個別練習を作る。
- [IELTS Speaking Simulator](ielts-speaking-simulator_2026-12-08.json) — IELTSのスピーキング試験を模擬し、題材と会話のフィードバックを受ける。音声モードを案内する。

- [AI Voor Leerlingen](ai-voor-leerlingen_2026-12-08.json) — オランダの中等教育区分HAVO/VWOに合わせ、地理などの難しい題材を説明し、対象科目・学習段階に応じた練習をする。
- [ZZAIM](zzaim_2026-12-08.json) — 韓国K〜12の到達基準を探し、基準に沿った授業案を作成・保存・出力する。
- [PE Prep Pro Engineering](pe-prep-pro-engineering_2026-12-08.json) — 技術者のPE試験対策で、査閲された練習セット、採点、根拠付き解説、概念概要、問題不備の報告を扱う。
- [Mathbox](mathbox_2026-12-08.json) — 複数経路で研究課題を進め、主張の改訂と証拠の依存関係、原稿・証明・出典を監査し、再現できる範囲を定めた実験を記録する。
- [Eclat Institute](eclat-institute_2026-12-08.json) — Eclat Instituteの試験ノート、実践案内、授業料情報を探す。
- [UrbanPro Tutor Finder](urbanpro-tutor-finder_2026-12-08.json) — 教科・受験・語学・音楽などの講師を、予算、指導形態、評価、経験で探す。オンライン、家庭教師、対面指導を比較できる。
- [Taxiger Doc](taxiger-doc_2026-12-08.json) — ベルギーのフランデレン、ブリュッセル、ワロン地域のタクシー・ハイヤー事業者向けに、許認可、検査、必要書類、Chiron公式ガイドなどを調べる。
- [CanQuiz](canquiz_2026-12-08.json) — ノートや題材、Anki/Quizlet等から練習クイズを作成し、フォルダーや試験日、復習予定、誤答・正答率を管理する。
- [Research Evidence Finder](research-evidence-finder_2026-12-08.json) — 査読資料と出典の確認、主張と研究の比較、統計説明、抽出、文献レビュー、計画・引用文体を支援する。
- [Coffeetable](coffeetable_2026-12-08.json) — 書籍の公開試し読みから質問に合うページを探し、実際の文章を読んで本を選ぶ。自分のEPUB追加、全画面表示、しおり、読んでいるページの参照も掲載。
- [Special Education Law](special-education-law_2026-12-08.json) — 特別支援教育の判断・裁決、事件記録、引用関係、争点、審理手続や規則を複数州で検索する。
- [AliXAi](alixai_2026-12-08.json) — 占星術、Human Design、Gene Keys、数秘術等の自己理解コンテンツと関連コース・ウェビナーを参照する。
- [nav4ai](nav4ai_2026-12-08.json) — 個人教師が生徒・グループ・提出済み宿題を確認し、授業や宿題の対話型教材を作成・編集・試写する。
- [Interview Trix](interview-trix_2026-12-08.json) — 履歴書の下書き・更新・求人向け再調整、ATS適合の採点と修正点、15分・30分の模擬面接や報告を扱う。
- [AbS](abs_2026-12-08.json) — AbS My Learningで選んだ資料に質問し、解説、復習計画、クイズ案、進捗に合わせた学習支援を受ける。
- [MAK Immigration Source Guide](mak-immigration-source-guide_2026-12-08.json) — カナダの移民制度について、提供元の参照リンクと論点別資料、日付つきの変更ログを探す。
- [Wortschatz](wortschatz_2026-12-08.json) — 単語・翻訳の暗記カードを自分用に作り、語学を自分のペースで練習する。
- [Scientific Visuals & Tables](scientific-visuals-tables_2026-12-08.json) — 数値・統計・ベンチマークの図表を作り、元データとの一致、表示形式、文字・図表の密度、実寸での読みやすさを確認する。
- [Translate GPT](translate-gpt_2026-12-08.json) — 意味・語調・固有名・数字・構造・用語を保つ翻訳と、地域差、慣用表現、曖昧さの説明、校正・ローカライズを支援。
- [Life Analytics IAS](life-analytics-ias_2026-12-08.json) — 認可された利用者が、自分のIASワークスペースの研究記録・分析概要・報告の文脈を読み取り専用で確認する。

- [EduOpus](eduopus_2026-12-08.json) — 権限のある学校職員が生徒記録、出欠、宿題、学費・支払い、職員情報を参照し、対応する校務を行う。
- [Nyambot](nyambot_2026-12-08.json) — フランスの公的データから、不動産取引、法令、企業登録、社会手当、健康や行政手続の資料を探し、日付・参照・金額を出典として示す。
- [Talents Kids](talents-kids_2026-12-08.json) — 子どもの絵、作文、学校制作物などから特徴の見立てを示し、個別のワークシートやぬり絵、進捗・レポートを作る。
- [Signal Advisor](signal-advisor_2026-12-08.json) — AIでの事業の見つけられやすさについて、改善の優先順位、構造化データ、各プラットフォームの発見方法やSignal Scoreの読み方を説明する。
- [RubricMark Practice](rubricmark-practice_2026-12-08.json) — 入試・語学試験などの練習、学校プロフィール・得点目安、文章の採点、暗記カードを扱う。
- [Mini Course Generator](mini-course-generator_2026-12-08.json) — コースのモジュールやレッスンを下書きし、教材整理、受講者への公開、メディア取り込み、アクセス管理、進捗・解答の閲覧を行う。
- [Atlarium Habitat Database](atlarium-habitat-database_2026-12-08.json) — 水槽や関連環境に関する公開資料から、生物・水草、飼育用品、ガイド、相性を調べ、飼育環境や設備の参考見積もりを提示する。
- [Parliament Connect](parliament-connect_2026-12-08.json) — 英国議会の発言映像を語句や話題から探し、話者、所属政党、審議日、文字起こし抜粋、共有リンクを得る。
- [Blossom](blossom_2026-12-08.json) — 50超の言語の日記を書き、AI添削や自然な訳、日記から作る語彙、シャドーイングと会話練習、学習履歴を使う。
- [TTXVN Nghị quyết 57](ttxvn-nghi-quyet-57_2026-12-08.json) — ベトナム通信社の資料から決議57の実施に関し、指導・報道、課題・対策、各省庁と地方での進捗を調べる。
- [Dentovio Exam Prep](dentovio-exam-prep_2026-12-08.json) — 元資料付きの歯科試験向け独自練習問題、解答確認・解説、公表済み学習ガイドの検索を提供する。
- [AI PDF Assistant](ai-pdf-assistant_2026-12-08.json) — 渡されたPDFの構造を把握し、質問、節の要約、表・主要項目の抽出を行い、文書の根拠と推測を区別する。
- [Vitamarinaweb](vitamarinaweb_2026-12-08.json) — VitaMarinaWebの公開海洋図鑑から学名または一般名で種を探し、公開種データや最近の記事を読む。
- [Medical Blueprint Builder](medical-blueprint-builder_2026-12-08.json) — 医療のテーマや講義・教材・ガイドライン等を、推論と患者安全、意思決定・再評価に焦点を置く教育・評価計画に組み立てる。
- [Analytics Brain](analytics-brain_2026-12-08.json) — マーケティング分析、計測、データエンジニアリングに関するWitbee資料庫の講演記事、レター、手順・ガイドを検索し、基の文書を示す。
- [Agent Kunjani](agent-kunjani_2026-12-08.json) — 研修の依頼内容をWhatsApp上の学習デッキにし、到達目標、6種の課題、正答・採点メモ、既存の活動やデッキの更新を扱う。
- [Sauna Monthly](sauna-monthly_2026-12-08.json) — サウナ、ヒーター、冷水浴など83製品の米国価格と仕様・販売先、レビューを検索し、2〜4製品比較や運転費用の目安を出す。
- [Learn Language](learn-language_2026-12-08.json) — 興味のある話題で目標言語を話し、語彙を練習する。音声機能を利用できると掲載する。
- [Code Tutor](code-tutor_2026-12-08.json) — 利用者が渡すコードを読み、説明・図示・修正・練習・振り返りを順に行ってプログラミングを教える。

- [ChildEdu Studio 2.0](childedu-studio-2-0_2026-12-08.json) — 教師・親・療育関係者が、言語・活動・内容を選び、教育プリントを生成・プレビュー・ダウンロードする。
- [Research Writing Guardrails](research-writing-guardrails_2026-12-08.json) — 論文の問題設定、メカニズム、根拠のつながりを見直し、証拠の範囲に主張を絞って表現・用語を整える。
- [Lux AI](lux-ai_2026-12-08.json) — 新興技術、企業、市場、学術の情報を、Lux Researchの独自刊行物・アナリスト資料から調べる。
- [Bench Coach](bench-coach_2026-12-08.json) — 育成年代などの野球指導で、練習計画、試合後分析、守備、打順、配球、図解、選手育成、保護者向け文面を扱う。
- [Clasora Tutor Finder](clasora-tutor-finder_2026-12-08.json) — 教科、言語、都市、価格からClasoraの講師を探し、料金、レビュー、空き時間を確認する。
- [Complete Military Benefits](complete-military-benefits_2026-12-08.json) — 米国VAの申請、格付け、決定の再審査、評価書式、効力日・家族の給付について、申請期間に対応する公式規則と資料を調べる。
- [FootballGPT](footballgpt_2026-12-08.json) — サッカー指導者が、保存済みの年代・形式・布陣等を元に練習を探し、構成を考え、アニメーション付きの練習を保存する。
- [Chat Español](chat-espanol_2026-12-08.json) — スペイン語の翻訳、作文、語学学習と、場面に応じた文化的な説明を支援する。
- [Critical Thinking Coach](critical-thinking-coach_2026-12-08.json) — PHIL 205の推論を練習する。課題別・統合の事例、応用質問、ヒント優先の指導、進み方に応じた助言を行う。
- [Paper Close Reading](paper-close-reading_2026-12-08.json) — 学術論文の手法、実験、図表、付録を元の場所に照らして精読し、再利用できる研究ノートに整理する。
- [Web Research Assistant](web-research-assistant_2026-12-08.json) — 広い題材を問いに整理し、資料の質と新しさを比べ、主張の矛盾・証拠の穴・不確かな点を引用リンク付きで報告する。
- [AI Museum](ai-museum_2026-12-08.json) — AI史の5つの時代にわたる15の展示を見て、二言語の短いクイズで学習する。
- [Qulture](qulture_2026-12-08.json) — 分野指定またはランダムに一般知識クイズを解き、正誤と関連する豆知識、最終点数を見る。
- [AI Study Tutor](ai-study-tutor_2026-12-08.json) — 全科目向けに学習レベルに合わせて、段階的説明、練習問題、復習計画を作る。
- [CiteCheck](citecheck_2026-12-08.json) — 米国連邦・カリフォルニア州・ニューヨーク州の資料を探し、一次資料の抜粋と、引用が対象資料内にあるかを確認。法廷異議の練習も扱う。
- [Lucebra](lucebra_2026-12-08.json) — Lucebraのオンライン講座を題材、技能、学習目標で検索し、候補や動画プレビューを見る。
- [Vocaneo](vocaneo_2026-12-08.json) — フランスの職業プロフィール、技能・賃金、労働需給・AIへの曝露指標、学位・認定、研修提供元を公的参照データから比較する。
- [CubbyEd Classical Curriculum](cubbyed-classical-curriculum_2026-12-08.json) — K–12の古典教育カリキュラムで、文法・論理・修辞、ラテン語、古典名著、数学、自然哲学の範囲・学年順を参照して授業案を作る。
- [PuzzleMaker Pro](puzzlemaker-pro_2026-12-08.json) — 会話の語彙やヒントから、ワードサーチ、クロスワード、ビンゴ、照合プリント、迷路を作り、同じレイアウトをプレビュー・編集する。

- [UX Jobs](ux-jobs_2026-12-08.json) — UX・プロダクトデザイン・UXリサーチ等の求人を検索し、勤務地、リモート可否、掲載給与、職務概要、応募元リンクや市場統計を確認する。
- [IELTS Writing Coach - English](ielts-writing-coach-english_2026-12-08.json) — IELTSのエッセイ・手紙・学術文章を題材と答案から見直し、文法の指摘や作文助言を受ける。
- [Contact Center AI Association](contact-center-ai-association_2026-12-08.json) — Contact Center AI Associationの会員向けに資料、会員情報、支部、規程・手順を探し、イベント参加登録や問い合わせチケットを作る。
- [Doers Lingua](doers-lingua_2026-12-08.json) — 意味、語調、書式と細部を維持する翻訳、地域差、慣用表現、ローカライズと語学学習、多言語文書の作業を支援。
- [Glow Research Docs](glow-research-docs_2026-12-08.json) — 公開資料と試験報告の出典、対応するロット表示、資料で確認できる範囲を読み、未確認の証拠を区別する。
- [MedStats](medstats_2026-12-08.json) — MedATの練習成績を保存・取得し、領域別の傾向、進捗、日ごとの助言、計画済み項目の完了や週ごとの振り返りを管理。
- [JurisAI-ICIDA](jurisai-icida_2026-12-08.json) — キプロスの判例、最高裁判断、法令を検索して引用を確認する。
- [Funlearny](funlearny_2026-12-08.json) — 題材や授業ノートから1〜20問の選択問題を作り、各問2〜4択・正答1つで確認、簡素化や翻訳する。
- [French Coach](french-coach_2026-12-08.json) — 日常の自然なフランス語にするため、短い添削、翻訳、解説、会話と個別練習、意味・文体の見直しを提供する。
- [VoteMapper](votemapper_2026-12-08.json) — 米国選挙の過去の選挙人票地図と議席の仮想シナリオを比較し、日付つきの事前評価や公開された判定と予測の検証を参照する。
- [Crazy Tongits – Learn & Review](crazy-tongits-learn-review_2026-12-08.json) — フィリピンのカードゲームTongitsのルールを学び、練習用ボットとの卓や終了後の見えている手札の確認を行う。
- [Any Topic Academy](any-topic-academy_2026-12-08.json) — 一問ずつ目的を確認して学習コースを作り、クイズと評価で進め、進捗を記録して別チャット・端末で再開する。
- [RooQuiz](rooquiz_2026-12-08.json) — 知識クイズ、採点評価、結果別クイズを作り、問題、レポート、翻訳、共有を設定。匿名化・マスク表示の回答者等のデータを確認する。
- [LiveCase](livecase_2026-12-08.json) — 対話型事例を作成・閲覧・編集し、登場人物、章、会話、設問、採点、バッジ、振り返りや資料・画像を整える。
- [Gordito](gordito_2026-12-08.json) — 会話で出会った単語・表現を保存し、FSRSで復習日を管理、期限が来た語のクイズと学習言語での添削を受ける。
- [MediPrep Study Navigator](mediprep-study-navigator_2026-12-08.json) — 医学の講義と題材を、公開文献・動画メタデータ・公開可能な練習問題の参照と組み合わせた学習ルートにする。
- [Katav](katav_2026-12-08.json) — 本人の学習科目、最近の授業を見て、復習を計画したり授業に沿って質問したりする。
- [Eastern Orthodox Theology](eastern-orthodox-theology_2026-12-08.json) — 正教会の立場から、神学・聖書の読み方・典拠を調べ、証拠の範囲と教理上の位置付けを整理する。

- [Maakrop](maakrop_2026-12-08.json) — 授業計画、生徒・クラス、出欠、得点、未提出を確認し、成績の記録や名簿・時間表の取込などの校務を支援する。
- [Agent Consent Patterns](agent-consent-patterns_2026-12-08.json) — エージェントの同意画面、必要最小限の権限、アクセシビリティ、人による監督の設計を確認する。
- [Povtori](povtori_2026-12-08.json) — 覚えたい表現を保存し、言語の組み合わせを決め、短い翻訳レッスンで練習する。未完了のレッスンを再開し進捗を把握する。
- [Teach](teach_2026-12-08.json) — 同じワークスペースで複数回にわたり技能や技術の概念を説明し、学習を続けるスキル。
- [Dr Kevin AI](dr-kevin-ai_2026-12-08.json) — 医学生や研修医向けに基礎概念、論文やガイドライン、練習問題と架空のケースを用い、根拠や不確実性を添えて学習を支援する。
- [Musical](musical_2026-12-08.json) — 和音、音程、音階・旋法、調号、リズム、記譜を練習する。難度を調整し学習者の言語に合わせる。
- [World Flag Map](world-flag-map_2026-12-08.json) — 国旗を国、大陸、主な色、人口などから探し、日付のある国のデータを比較して図鑑を開くか国旗クイズをする。
- [EduRolia](edurolia_2026-12-08.json) — 入学管理CRMで募集の状況、対応の必要な世帯、権限内の生徒・保護者・連絡先を検索・確認する。
- [BaniDB](banidb_2026-12-08.json) — シク教のGurbaniを話題や語句で探し、Shabad・Bani、Ang、日々のHukamnama、用語の原文・翻訳・参照を読む。
- [SuperQDA](superqda_2026-12-08.json) — 質的研究のプロジェクト、PDF・Word・記録を閲覧・検索し、分類コードを付け、分析メモや構造化した分析を保存する。
- [GPT Chat Russian](gpt-chat-russian_2026-12-08.json) — ロシア語を中心に日常表現・文法・翻訳、場面や文化、旅行・学習・作文を扱う。
- [Life in the UK Practice Tests](life-in-the-uk-practice-tests_2026-12-08.json) — 英国の市民権・定住の知識試験対策。24問の試行、18問基準での得点と誤答一覧、時間制の練習を提供する。
- [curso.ai](curso-ai_2026-12-08.json) — ChatGPTまたはCodexで、使っている環境に合う2問の実践演習を行い、会話内の進捗表示・非公式フィードバックで学ぶ。
- [Socratic Tutor](socratic-tutor_2026-12-08.json) — 答えをすぐ示さず、狙いを絞った問いを通じて理解を組み立てる学習支援。
- [MedAcad Writer Support](medacad-writer-support_2026-12-08.json) — 医学分野の学術文書、論文や学位文書の構成・文体、レビュー、メタ分析、報告ガイドラインの適用を支援。
- [SentLines](sentlines_2026-12-08.json) — 目標言語、A1〜C2の段階、既知言語を選び、段落や文を練習して行ごとに添削・対訳を見る。
- [TÕPS](tops_2026-12-08.json) — エストニア語で授業案、班活動、遊びを使った練習、授業冒頭などの教材を組み立てる。
- [TA Poltekkes by Quartlympus](ta-poltekkes-by-quartlympus_2026-12-08.json) — Poltekkes Kemenkes Yogyakartaの2024年卒論指針に沿って、応用学士の提案書、発表用原稿、修訂・監査・体裁を整理する。

- [Coursekin](coursekin_2026-12-08.json) — 授業名、教科書、シラバスを元に説明、練習問題、考え方の助言、授業の規程を出典付きで確認する。
- [Agentic Course Redesign](agentic-course-redesign_2026-12-08.json) — 授業・コースの再設計を一問ずつ進め、専門別の観点で目標・評価・教材の案を比べ、資料・学習画面の下書きを確認する。
- [Julien's Accounting Tutor](juliens-accounting-tutor_2026-12-08.json) — 管理会計を一問ずつ練習し、解説、学習ガイド、試験対策とフィードバックを受ける。
- [Pesquisa MirandasTech](pesquisa-mirandastech_2026-12-08.json) — 研究者・方法論・AI利用・Zoteroの役割で、文献レビュー、データ分析、書誌、LaTeX、研究発表や投稿準備を段階ごとに支援する。
- [Arrowgram](arrowgram_2026-12-08.json) — CodexでArrowgramのファイル型作業環境を作成・編集し、検証、プレビュー、状態保存、ビルドを支援。
- [CLSTR News Tracker](clstr-news-tracker_2026-12-08.json) — 複数媒体の同じ出来事を束ね、継続する話題ごとの要約、日付つき時系列、媒体数と元記事リンクをたどるニュース検索。
- [KaTeX Error Fixer](katex-error-fixer_2026-12-08.json) — 数式表示のKaTeX・LaTeXエラーを調べ、通貨等の文字列との区別、括り記号・式の修正、出力ページの確認を行う。
- [SimuGen](simugen_2026-12-08.json) — 架空の患者対応を段階的に練習し、シナリオを作成・レビューし、事後の振り返りで判断を学ぶ。
- [PEARL](pearl_2026-12-08.json) — 体育教師向けに基準に沿った授業案、評価、指導の分析・振り返り、助言を支援する。
- [Polyglot Cards](polyglot-cards_2026-12-08.json) — 保存語彙と指導設定、任意の直近の要約を元に、想起・文作成・会話を練習。合意した単語・文法カードを重複確認して保存する。
- [Egleze](egleze_2026-12-08.json) — 音声番組の出典を確認した箇所、話題別の最近の情報、公開要約・要点、対象番組を検索する。
- [Learn It](learn-it_2026-12-08.json) — 写真・ノート・資料からクイズを作り、iPhone/iPad版で選択・記述・カードの練習や間隔反復を行う。アプリがなければウェブでクイズ表示。
- [atlas](atlas_2026-12-08.json) — 一般向け3D人体図鑑で構造名・IDを検索し、臓器などを選んで回転、拡大、層別表示や断面で学ぶ。
- [Study Daily — Flashcards](study-daily-flashcards_2026-12-08.json) — ノート・資料・会話から基本テキスト暗記カードを作り、Anki互換APKGをダウンロードしてStudy DailyやAnkiで復習する。
- [SistaniGPT](sistanigpt_2026-12-08.json) — アーヤトッラー・シースターニーの見解に基づく提供済み英語書籍5冊を参照し、関連箇所と説明を示す。
- [Read Frog](read-frog_2026-12-08.json) — 学習領域の語彙・読解ノートを探し、テンプレート・暗記カード・復習履歴や統計を管理する。
- [Baseball Stat Ace](baseball-stat-ace_2026-12-08.json) — MLB野手を、従来指標、Bill James指標、セイバーメトリクス、走塁・守備、WAR、ピークと通算価値で比較する。
- [Open Medicine](open-medicine_2026-12-08.json) — 公表された医療アルゴリズムを検索し、選んだ項目の流れ図・根拠資料・関連解説を読む。

- [Ohana](ohana_2026-12-08.json) — 幼児教育の観察メモや写真・画面画像を、学習・発達に関する短い記録や家庭向けの文面に整理する。
- [Scouting NCAP Advisor](scouting-ncap-advisor_2026-12-08.json) — 米Scouting Americaのキャンプ運営者向けに基準、活動時の安全、職員資格、監督・配置と公式参照資料を探す。
- [Investor Panel](investor-panel_2026-12-08.json) — 学生の事業案に模擬投資家3役が、ラウンドで1問ずつ指摘を投げ、ピッチを練習する。
- [ICD-10 Assistant](icd-10-assistant_2026-12-08.json) — ICD-10-WHOとICD-10-CMの構造、用語、規則を、架空例と出典照合で学ぶ。
- [Esp Por Ita Fre Deu](esp-por-ita-fre-deu_2026-12-08.json) — スペイン語、ポルトガル語、イタリア語、フランス語、ドイツ語への翻訳を案内する。
- [Atelier Pottery Mentor](atelier-pottery-mentor_2026-12-08.json) — 陶芸技法の助言、作品写真の講評、イメージ案、粘土や釉薬の問題調査、窯・焼成・工房安全の学習を支援する。
- [Estimation des coûts](estimation-des-couts_2026-12-08.json) — 研修プロジェクトの時間、人員、教材・機材、代表的な費用を洗い出して見積もる。
- [The Living Bread](the-living-bread_2026-12-08.json) — 聖書本文や教会・集会の情報を参照し、認証後は本人と関わる祈り、音声、グループ、今後の集まりを見る。
- [Parrot](parrot_2026-12-08.json) — Parrotのレベル・語彙・連続学習を使い、スペイン語の練習や解説を調整。依頼があれば語彙を追加し練習を連続記録に反映する。
- [Whiteboard Video Maker](whiteboard-video-maker_2026-12-08.json) — 題材からホワイトボード動画の台本・手描き風場面・ナレーションを作り、比率や言語・声を選べる。MP4、サムネイル、履歴と残高の参照を扱う。
- [Bible Expert](bible-expert_2026-12-08.json) — 出典付きの聖書本文、用語、既存の読書計画を17のアプリ言語（簡体字・繁体字含む）から探し、提供元アプリで章や進捗を確認する。
- [Guide enseignant](guide-enseignant_2026-12-08.json) — ADDIE型の教育設計に沿って、教師向けガイドの構成、執筆、見直しを段階的に支援する。
- [SimpleFeed News Free MCP](simplefeed-news-free-mcp_2026-12-08.json) — 出版社・媒体・題材・日付などで、ライセンス付き記事の要約を検索する。HTMLやMarkdown等での利用を案内する。
- [PTD Today Cosmos](ptd-today-cosmos_2026-12-08.json) — テーマを起点に、技術、市場、組織、場所や時間と根拠との関係をたどり、シナリオの波及を検討する。
- [Growby](growby_2026-12-08.json) — 妊娠・乳幼児の一般ガイドと、公衆衛生機関の資料に基づく依頼別の情報を30以上の言語で提供。経過週や乳幼児の発達目安、記録補助、準備リストを扱うと説明。
- [QueryCraft SQL Coach](querycraft-sql-coach_2026-12-08.json) — 専用の練習データ構造を使い、SQLの穴埋め・選択肢・対応付け・並べ替え・短答を解く。
- [Review Chess](review-chess_2026-12-08.json) — 公開対局リンクや棋譜を読み、対話型の盤でブラウザ版Stockfishと合わせて振り返る。変化手順・候補手比較、定跡レッスンも案内する。
- [Manusights](manusights_2026-12-08.json) — 参考文献をCrossrefなどの文献索引・撤回データと照合し、雑誌のAI規定と公式リンク、原稿の提出前レビューも扱う。
- [Chessigma](chessigma_2026-12-08.json) — チェスの定跡ガイド・分類を調べ、FENの合法手・状態やPGNの対局情報を確認し、外部盤面レビューへ進む。

- [MasterPiano](masterpiano_2026-12-08.json) — 曲名、作曲家、時代、難度やABRSM目安でクラシックのピアノ譜を探し、冒頭の譜面・再生・運指や初見練習を確認する。
- [Hedraios Scripture Context](hedraios-scripture-context_2026-12-08.json) — 聖書の参照と前後関係をWorld English Bibleの収録本文で確認し、出来事の順序や本文、推測、適用の区別を支援する。
- [Conception de l’évaluation](conception-de-levaluation_2026-12-08.json) — 授業目標と、期待する学習の証拠・成功基準をそろえて評価方針を考える。
- [Class Key](class-key_2026-12-08.json) — 教師が作った授業用プロンプトをコードで配り、生徒のChatGPTから取得する。生徒の回答をClass Key側に保存しないと説明。
- [English Exercises](english-exercises_2026-12-08.json) — CEFRレベルやテーマで英文法・語彙の問題を選び、穴埋め、書換、誤り修正を解いて採点・ヒント・解説を得る。
- [Rexa](rexa_2026-12-08.json) — 本人のKing of the CurveアカウントのMCAT学習状況、領域別の集計、試験進捗と公開教材を見て復習優先順位を考える。
- [Circular Frame Simulator](circular-frame-simulator_2026-12-08.json) — 教育用のX線画像や一般的な解剖を使い、整形外科の円形フレームを2D/3Dで学ぶシミュレーター。
- [Oboeru](oboeru_2026-12-08.json) — チャットで練習した英語表現を日英の暗記カードにして本人のOboeruへ保存し、Webアプリで復習する。
- [Black Tech Mafia](black-tech-mafia_2026-12-08.json) — 音楽・動画・物語で技術を教えるBlack Tech Mafiaの活動、無料の高校生向けAI講座、商品情報を閲覧する。
- [TRX Search Resume Refiner™](trx-search-resume-refiner_2026-12-08.json) — 履歴書の伝わり方、見落とした職歴の根拠、位置付け、採用担当者やATSから見た明瞭さを確認する。
- [ClassWise School & District](classwise-school-district_2026-12-08.json) — 学校・学区の職員権限で、管轄組織、学期、コース、時間割・クラス情報を参照する。
- [Eastern Orthodox Source Study](eastern-orthodox-source-study_2026-12-08.json) — 東方正教会の資料を探して、一次資料の場所、引用の照合、教会での位置付けを記録する。
- [TRX Search Interview Coach™](trx-search-interview-coach_2026-12-08.json) — 履歴書と求人票から採用で問われそうな点や本人の実例を整理し、面接の受け答えと候補者からの質問を一問ずつ練習する。
- [Der erste Notenpunkt](der-erste-notenpunkt_2026-12-08.json) — 書籍『Der erste Notenpunkt』バイエルン2027年・初版の数学を、頁と付属例題・確認解に沿って説明し、解法を確認する。
- [RecallRoute](recallroute_2026-12-08.json) — 期限・時間・重要度・進捗・アクセシビリティの要望から、想起練習、復習、評価できる次の手順を含む学習計画を組む。
- [Vocabloot Deck Kit](vocabloot-deck-kit_2026-12-08.json) — 母語・学習言語・題材を指定し、発音・文法・用例・語の意味・画像案を含むカードを作り、Vocabloot互換の形式でまとめる。
- [MolViewer](molviewer_2026-12-08.json) — 公開されている分子構造をチャットの対話型3D画面で見て、資料や表示を切り替える。
- [Havan Festival Planner](havan-festival-planner_2026-12-08.json) — 家庭・グループ・会場の祭事について場所・伝統を確認し、期限、準備の時系列とチェック項目を整理する。
- [CapelanIA – Orientador](capelania-orientador_2026-12-08.json) — チャプレン、ボランティア、指導者が、学校や市街地のチャプレン活動・宣教の企画を考える。

- [RPS OBE Creator Dwijendra](rps-obe-creator-dwijendra_2026-12-08.json) — Dwijendra大学建築学科の2026年カリキュラムからシラバス、到達目標とSDGsの対応表、16週の計画、課題案・採点基準を作り整合を確認する。
- [Anatomy](anatomy_2026-12-08.json) — 対話型3D人体で筋・骨・神経・関節・臓器の位置や重なりを表示し、層・断面・運動などを参考に学ぶ。
- [PMP® Application Helper](pmp-application-helper_2026-12-08.json) — PMP申請に使うプロジェクト説明文の下書きを作る。
- [Trợ lý Phân tích Content Viral](tro-ly-phan-tich-content-viral_2026-12-08.json) — 提供された記事・画像・台本・動画内容を、観察、分析、一般化の順で読み、形式と内容を分け、仮説や確認方法を考える。
- [Revisão Docente iMSEP 2026](revisao-docente-imsep-2026_2026-12-08.json) — SENAIの教員資料をiMSEP 2026の12基準で分類し、基準別と全体の達成率を算出する。
- [Paperpal](paperpal_2026-12-08.json) — 投稿前の原稿について文法、類似度、参考文献、投稿要件との適合を確認して外部の詳細レポートを表示する。
- [Soreno Mock Interviews](soreno-mock-interviews_2026-12-08.json) — 職種やケースを選んで音声で模擬面接し、画面の資料と質問に答え、採点基準ごとの改善点を確認する。
- [BoldVoice Pronunciation](boldvoice-pronunciation_2026-12-08.json) — 英語の発音を60語かつ400文字以内の文で練習し、単語別の得点、指導音声・発音練習、録音同士の比較をする。
- [Assistant Jump 1 SFH](assistant-jump-1-sfh_2026-12-08.json) — Sandoz Foundation HotelsでJUMP 1を修了した管理職向けに、研修後の質問・期間間プロジェクトを用意された資料から支援する。
- [TeachMe.To](teachme-to_2026-12-08.json) — スポーツ・音楽の講師を年齢・経験、郵便番号、予算・日時、技能などで探し、公開情報、口コミ、実施枠を比べる。
- [Coach lettura silente](coach-lettura-silente_2026-12-08.json) — 黙読の改善を目指して読書関連データを分析し、学習活動を提案する。
- [Policy Scope](policy-scope_2026-12-08.json) — 日本の政策資料本文と出典、省庁、審議会・会合、関連資料を探す。
- [Hill Monitor](hill-monitor_2026-12-08.json) — カナダの下院・上院・委員会の記録、議会日程、法案、官報、発表、議員情報などを調べる。
- [SongDecoder](songdecoder_2026-12-08.json) — 歌詞の語り手、葛藤、背景や読み方を、本文と解釈を分けて検討する。
- [Time Machine](time-machine_2026-12-08.json) — 法人の研修環境で、講座・教材・設問、利用者、部門、役割等を管理し、受講成績、証明書・担当者情報を参照する。
- [CollegeFill](collegefill_2026-12-08.json) — 大学申請用の学歴、試験、履修・成績、活動、受賞の5項目をChrome拡張向けJSONに整理し、対象ページの入力条件を確認する。
- [SD & SEM Learning Tutor](sd-sem-learning-tutor_2026-12-08.json) — 標準偏差と平均の標準誤差を、臨床・教育の例で一問ずつ練習し、違いや読み方、SEMからSDへの変換を学ぶ。
- [Nanan Legal Research](nanan-legal-research_2026-12-08.json) — コートジボワールと周辺地域の法令資料を調べ、条文、根拠、引用・出典と収録の範囲を確認する。
- [FluoTest](fluotest_2026-12-08.json) — 認証ユーザーが採点型クイズを下書き・編集し、設問や設定、集計成績を確認し、公開や削除を扱う。

- [Confetto Mock Interviews](confetto-mock-interviews_2026-12-08.json) — 医療系大学・研修・各コースの面接を音声で練習し、追加質問と評価基準別の振り返りを受ける。
- [Sudoku by Puzzle Fuel](sudoku-by-puzzle-fuel_2026-12-08.json) — 六つの難度で日替わり・新規の数独を盤面で解き、ヒントで具体的な解法とその見つけ方を学ぶ。
- [LiveSky](livesky_2026-12-08.json) — 太陽・月・惑星等の位置、日没と薄明、観測窓、方角と星座を地点・時刻に応じて調べる。
- [Nibomo Flashcards](nibomo-flashcards_2026-12-08.json) — ノートから暗記カードを作り、復習対象を一問ずつ練習し、保存済みカードやデッキを改善する。
- [Equation.io](equation-io_2026-12-08.json) — 2D/3Dの曲線・面・不等式の表示、式編集、パラメーターの操作、時間つきアニメーションを扱う。
- [Nerdy](nerdy_2026-12-08.json) — 学習計画を立て、合意した説明を保存し、別の会話で復習。思い出した記録、次回日程、訂正、まとめのシートを扱う。
- [Inventaire des tâches](inventaire-des-taches_2026-12-08.json) — 技能や活動を教える際に、主要タスク、下位タスク、前提、手順を洗い出して整理する。
- [Accent Oracle by BoldVoice](accent-oracle-by-boldvoice_2026-12-08.json) — 短い英文の録音から、どの英語アクセントに聞こえるかを地域・確率とともに推定する。曖昧な場合は別の一段落を使う。
- [SBH News](sbh-news_2026-12-08.json) — SBH Newsの公開記事と速報を検索し、詳しい内容と関連する話題を原文リンク付きで読む。
- [Retri](retri_2026-12-08.json) — AIとのやりとりで得た内容を、暗記カードとデッキに保存し、間隔反復、期限到来カード、ライブラリ編集と進捗確認に使う。
- [Mataró](mataro_2026-12-08.json) — スペインのマタロー地域のニュース、行事、鉄道・道路、告知、天気・大気質の情報を調べる。
- [Analytics Power Hour Librarian](analytics-power-hour-librarian_2026-12-08.json) — Analytics Power Hourポッドキャストの文字起こしを検索し、話題に関わる発言をエピソード番号・題名・時刻・リンクで照合する。
- [TCOMK Study Atlas](tcomk-study-atlas_2026-12-08.json) — TCOMK初年度の数学、デジタル設計、プログラミングを、学生による資料、自習問題、対話型の図、参照付きの日程で学ぶ。
- [Sigma Prep Worksheets](sigma-prep-worksheets_2026-12-08.json) — 中学〜高校以降の数学約490題材で、難度を選び、印刷できる問題PDFと別の解答PDFを作る。
- [Our World in Data](our-world-in-data_2026-12-08.json) — Our World in Dataの公開図表の実数、国・年、定義、原組織、図表リンクを参照し、図表の埋め込み・画像出力を調べる。
- [AstralRead](astralread_2026-12-08.json) — 出生時刻・日付・場所を基に、西洋・インド占星術の出生図や日付別の配置を出し、用語資料を参照する。
- [Talkio Practice](talkio-practice_2026-12-08.json) — 旅行・面接・会議・日常会話のロールプレイに、ヒントと返答への助言を使う。

- [MasterKi](masterki_2026-12-08.json)
- [Celpify](celpify_2026-12-08.json)
- [Paperguide](paperguide_2026-12-08.json)
- [MedicinaHub Pathways](medicinahub-pathways_2026-12-08.json)
- [AGAPES Studio](agapes-studio_2026-12-08.json)
- [Cosmic Chemistry](cosmic-chemistry_2026-12-08.json)
- [Gizmo](gizmo_2026-12-08.json)
- [HonestDog](honestdog_2026-12-08.json)
- [Opterio](opterio_2026-12-08.json)

- [Clarity](clarity_2026-12-08.json)
- [Patent Bear](patent-bear_2026-12-08.json)
- [Scoring64](scoring64_2026-12-08.json)
- [Esbiko Science Lab](esbiko-science-lab_2026-12-08.json)
- [Maximos](maximos_2026-12-08.json)
- [Dike](dike_2026-12-08.json)
- [Manulyx](manulyx_2026-12-08.json)
- [PokerInk Study](pokerink-study_2026-12-08.json)
- [STILL Artwork Credits](still-artwork-credits_2026-12-08.json)
- [GenizahSearch](genizahsearch_2026-12-08.json)
- [LexIA Asistente Legal](lexia-asistente-legal_2026-12-08.json)

- [Laya UPSC](laya-upsc_2026-12-08.json)
- [Kanonix](kanonix_2026-12-08.json)
- [DAFi](dafi_2026-12-08.json)
- [PastPaperPrep](pastpaperprep_2026-12-08.json)
- [Tự học](tu-hoc_2026-12-08.json)
- [Tomo](tomo_2026-12-08.json)
- [MockPrep](mockprep_2026-12-08.json)
- [Spitsbergen Library](spitsbergen-library_2026-12-08.json)
- [PPL Free Ground School](ppl-free-ground-school_2026-12-08.json)
- [Praktikal](praktikal_2026-12-08.json)
- [Body Insights](body-insights_2026-12-08.json)
- [TCFCAN](tcfcan_2026-12-08.json)
- [Pandectis](pandectis_2026-12-08.json)
- [Julius: AI Homework Helper](julius-ai-homework-helper_2026-12-08.json)
- [MyBoatGuru](myboatguru_2026-12-08.json)
- [MszaAI](mszaai_2026-12-08.json)

- [Okay News](okay-news_2026-12-08.json)
- [Pre-Med Coach](pre-med-coach_2026-12-08.json)
- [The Stoic Library](the-stoic-library_2026-12-08.json)
- [3GPP Scout](3gpp-scout_2026-12-08.json)
- [DeducePuzzles](deducepuzzles_2026-12-08.json)
- [CertArc](certarc_2026-12-08.json)
- [LingoBab](lingobab_2026-12-08.json)
- [Scoutpost](scoutpost_2026-12-08.json)
- [StepGenie](stepgenie_2026-12-08.json)
- [Urantia Papers](urantia-papers_2026-12-08.json)
- [Typeciao: Language Learning](typeciao-language-learning_2026-12-08.json)
- [Axiom Exam Practice](axiom-exam-practice_2026-12-08.json)
- [GraphChinese](graphchinese_2026-12-08.json)
- [University AI Policy Tracker](university-ai-policy-tracker_2026-12-08.json)

- [Research Assistant](research-assistant_2026-12-08.json)
- [QuizOffice](quizoffice_2026-12-08.json)
- [Bible Study Companion](bible-study-companion_2026-12-08.json)
- [Sommelier's Window](sommeliers-window_2026-12-08.json)
- [English Speaking Coach](english-speaking-coach_2026-12-08.json)
- [Educaplay](educaplay_2026-12-08.json)
- [AI Rechtshulp](ai-rechtshulp_2026-12-08.json)
- [Text-First Scriptural Exegesis](text-first-scriptural-exegesis_2026-12-08.json)
- [Khattet](khattet_2026-12-08.json)
- [Universal Primer](universal-primer_2026-12-08.json)
- [Aisystant Open](aisystant-open_2026-12-08.json)
- [LSAT Unplugged](lsat-unplugged_2026-12-08.json)
- [MockMaster AI](mockmaster-ai_2026-12-08.json)
- [ProSchool360](proschool360_2026-12-08.json)
- [Medical Paper Converter](medical-paper-converter_2026-12-08.json)
- [StuMana](stumana_2026-12-08.json)
- [NaCl Prep](nacl-prep_2026-12-08.json)

- [cytado](cytado_2026-12-08.json)
- [Nutri Creative](nutri-creative_2026-12-08.json)
- [EBM SEARCH](ebm-search_2026-12-08.json)
- [Simulado ENEM](simulado-enem_2026-12-08.json)
- [CitedEvidence](citedevidence_2026-12-08.json)
- [FindChildcare.ca](findchildcare-ca_2026-12-08.json)
- [Endocrine Learning Coach](endocrine-learning-coach_2026-12-08.json)
- [Luyện thi](luyen-thi_2026-12-08.json)
- [CĐHA Assistant](cdha-assistant_2026-12-08.json)
- [Paragrafiq](paragrafiq_2026-12-08.json)
- [Clew](clew_2026-12-08.json)
- [Interactive Video Designer](interactive-video-designer_2026-12-08.json)
- [Thực Hành Nội - Nhi - Tim mạch](thuc-hanh-noi-nhi-tim-mach_2026-12-08.json)

- [vaultcraft](vaultcraft_2026-12-08.json)
- [Medical Visual Assistant](medical-visual-assistant_2026-12-08.json)
- [ĐỌC Y VĂN](doc-y-van_2026-12-08.json)
- [FocusPlay Worksheets](focusplay-worksheets_2026-12-08.json)
- [2hongo](2hongo_2026-12-08.json)
- [HỌC NHI](hoc-nhi_2026-12-08.json)
- [HL Business Advisor](hl-business-advisor_2026-12-08.json)
- [The Archivist](the-archivist_2026-12-08.json)
- [Translator Pro](translator-pro_2026-12-08.json)
- [uNotes](unotes_2026-12-08.json)
- [Creative Educator](creative-educator_2026-12-08.json)
- [Smarty PANCE](smarty-pance_2026-12-08.json)
- [AnyLawyer](anylawyer_2026-12-08.json)
- [HanyuGuide](hanyuguide_2026-12-08.json)
- [Trợ lý tiếng Việt](tro-ly-tieng-viet_2026-12-08.json)

- [Citation Checker](citation-checker_2026-12-08.json)
- [PolyMind Chess](polymind-chess_2026-12-08.json)
- [Muslim Expert](muslim-expert_2026-12-08.json)
- [LNW Biblical Companion](lnw-biblical-companion_2026-12-08.json)
- [PhysioAI](physioai_2026-12-08.json)
- [CAT Assistant](cat-assistant_2026-12-08.json)
- [ScormStack](scormstack_2026-12-08.json)
- [Rare Disease Assistant](rare-disease-assistant_2026-12-08.json)
- [Paceword Speed Reader](paceword-speed-reader_2026-12-08.json)
- [Chessbrix](chessbrix_2026-12-08.json)
- [Viết Báo Cáo NCKH Y Khoa](viet-bao-cao-nckh-y-khoa_2026-12-08.json)
- [browser n law](recherche-externe_2026-12-08.json)
- [Let's Church](lets-church_2026-12-08.json)
- [Parkinson's Pathways](parkinsons-pathways_2026-12-08.json)

- [Game Theory Learning Designer](game-theory-learning-designer_2026-12-08.json)
- [HỌC EBM](hoc-ebm_2026-12-08.json)
- [EBM Systematic Review Guide](ebm-systematic-review-guide_2026-12-08.json)
- [UK Home Education Reports](uk-home-education-reports_2026-12-08.json)
- [Chat Korean](chat-korean_2026-12-08.json)
- [Vocabulary-Rich Task Creator](vocabulary-rich-task-creator_2026-12-08.json)
- [Medical Lab Support](medical-lab-support_2026-12-08.json)
- [Grammaropolis for Teachers](grammaropolis-for-teachers_2026-12-08.json)
- [Classroom Behavior Helper](classroom-behavior-helper_2026-12-08.json)
- [Healthcare Mgmt Assistant](healthcare-mgmt-assistant_2026-12-08.json)
- [GMAS Practice Builder](gmas-practice-builder_2026-12-08.json)
- [Learn EBM](learn-ebm_2026-12-08.json)
- [Học Dược](hoc-duoc_2026-12-08.json)
- [FactoGraph](factograph_2026-12-08.json)
- [Instructional Questions](instructional-questions_2026-12-08.json)
- [Lapka: Cat Training & Care](lapka-cat-training-care_2026-12-08.json)
- [RED PAPER Plagiarism Checker](red-paper-plagiarism-checker_2026-12-08.json)

- [Learning Reflection](learning-reflection_2026-12-08.json)
- [Kho tri thức Nghề Content](kho-tri-thuc-nghe-content_2026-12-08.json)
- [Health Educator Assistant](health-educator-assistant_2026-12-08.json)
- [PEDGI WRITER](pedgi-writer_2026-12-08.json)
- [ATNB Assistant 2](atnb-assistant-2_2026-12-08.json)
- [Lernoa](lernoa_2026-12-08.json)
- [Baely Hair Ingredient Checker](baely-hair-ingredient-checker_2026-12-08.json)
- [CWS Architecture](cws-architecture_2026-12-08.json)
- [Lanier](lanier_2026-12-08.json)
- [nDot Physics Research](ndot-physics-research_2026-12-08.json)
- [Would You Rather? Designer](would-you-rather-designer_2026-12-08.json)
- [K-5 GSE Writing Generator](k-5-gse-writing-generator_2026-12-08.json)
- [Peer Feedback Criteria](peer-feedback-criteria_2026-12-08.json)
- [3 Context Tasks](3-context-tasks_2026-12-08.json)
- [Feedback Helper](feedback-helper_2026-12-08.json)
- [Zovo GPA Calc](zovo-gpa-calc_2026-12-08.json)
- [Học Giao tiếp an toàn](hoc-giao-tiep-an-toan_2026-12-08.json)

- [Best Of Motivation](best-of-motivation_2026-12-08.json)
- [Pledr Legal](pledr-legal_2026-12-08.json)
- [Tự Kỷ Info](tu-ky-info_2026-12-08.json)
- [Music Tutor](music-tutor_2026-12-08.json)
- [Teopoki Korean](teopoki-korean_2026-12-08.json)
- [Simply Guitar — Chords](simply-guitar-chords_2026-12-08.json)
- [Data Analyst 4HP](data-analyst-4hp_2026-12-08.json)
- [AI Avatar Video](ai-avatar-video_2026-12-08.json)
- [Eval8](eval8_2026-12-08.json)
- [School Timetable Builder](school-timetable-builder_2026-12-08.json)
- [Zovo Baby Names](zovo-baby-names_2026-12-08.json)
- [AlgoCademy Mock Interview](algocademy-mock-interview_2026-12-08.json)
- [MyCase.ai.in](mycase-ai-in_2026-12-08.json)
- [Zitierfest](zitierfest_2026-12-08.json)
- [Zovo Big Five Test](zovo-big-five-test_2026-12-08.json)
- [Zovo Typing Test](zovo-typing-test_2026-12-08.json)
- [Basketball Assistant](basketball-assistant_2026-12-08.json)

- [GPT Learning](gpt-learning_2026-12-08.json)
- [Formative Assessment](formative-assessment_2026-12-08.json)
- [Hô hấp Info](ho-hap-info_2026-12-08.json)
- [Lexpad](lexpad_2026-12-08.json)
- [Liu Cards](liu-cards_2026-12-08.json)
- [Interactify Beta](interactify-beta_2026-12-08.json)
- [Synthetic Users](synthetic-users_2026-12-08.json)
- [klaracase](klaracase_2026-12-08.json)
- [PMP® Practice Exam](pmp-practice-exam_2026-12-08.json)
- [HỌC TIÊU HÓA NHI](hoc-tieu-hoa-nhi_2026-12-08.json)
- [Collaboration Idea Generator](collaboration-idea-generator_2026-12-08.json)
- [Học Điều dưỡng](hoc-dieu-duong_2026-12-08.json)
- [NeoEBM Info](neoebm-info_2026-12-08.json)
- [Prior Knowledge Builder](prior-knowledge-builder_2026-12-08.json)
- [ThesisAI](thesisai_2026-12-08.json)
- [Langua](langua_2026-12-08.json)
- [Project-Based Learning Engine](project-based-learning-engine_2026-12-08.json)
- [Jigsaw Method](jigsaw-method_2026-12-08.json)

- [DOK Analyzer](dok-analyzer_2026-12-08.json)
- [Milestones ALD Aligner](milestones-ald-aligner_2026-12-08.json)
- [VERZIO](verzio_2026-12-08.json)
- [Rafmennt](rafmennt_2026-12-08.json)
- [Nihongo321](nihongo321_2026-12-08.json)
- [English Coaching](english-coaching_2026-12-08.json)
- [SPIJ IDx](spij-idx_2026-12-08.json)
- [Zovo Name Wheel](zovo-name-wheel_2026-12-08.json)
- [LawLens Search](lawlens-search_2026-12-08.json)
- [Sữa mẹ Assistant](sua-me-assistant_2026-12-08.json)
- [Insight7 Speaking Coach](insight7-speaking-coach_2026-12-08.json)
- [Học Tâm lý](hoc-tam-ly_2026-12-08.json)
- [SUN](sun_2026-12-08.json)
- [AIAS Advisor](aias-advisor_2026-12-08.json)
- [Sheet Music Analysis](sheet-music-analysis_2026-12-08.json)
- [BookGuard](bookguard_2026-12-08.json)
- [Study Hiragana](study-hiragana_2026-12-08.json)

- [Học Luật](hoc-luat_2026-12-08.json)
- [Synaptic Recall](synaptic-recall_2026-12-08.json)
- [Not So Boring News](not-so-boring-news_2026-12-08.json)
- [Ped ENT Systematic Review](ped-ent-systematic-review_2026-12-08.json)
- [ReportGem Research](reportgem-research_2026-12-08.json)
- [Puzzel.org](puzzel-org_2026-12-08.json)
- [Career NorthStar Compass™](career-northstar-compass_2026-12-08.json)
- [AcaTrove](acatrove_2026-12-08.json)
- [ComputePrep](computeprep_2026-12-08.json)
- [FluentSide](fluentside_2026-12-08.json)
- [ELEN Story AI](elen-story-ai_2026-12-08.json)
- [sito: Kids & Baby Food](sito-kids-baby-food_2026-12-08.json)
- [WeStudy](westudy_2026-12-08.json)
- [Intention Bot](intention-bot_2026-12-08.json)
- [Trợ lý YHCT](tro-ly-yhct_2026-12-08.json)

- [Bibelbegleiter](bibelbegleiter_2026-12-08.json)
- [Dive Kit](dive-kit_2026-12-08.json)
- [LEXI](lexi_2026-12-08.json)
- [Their First Words](their-first-words_2026-12-08.json)

- [Indeed Job Search](indeed-job-search_2026-12-08.json)
- [Facebook Ads by Windsor.ai](windsor-ai-facebook-ads_2026-12-08.json)
- [Google Ads & Meta by HYPD AI](ads-by-hypd-ai-google-meta_2026-12-08.json)
- [MCP Server For WordPress](mcp-server-for-wordpress_2026-12-08.json)
- [Lusha](lusha_2026-12-08.json)
- [Quo](quo_2026-12-08.json)
- [Google Ads by Windsor.ai](windsor-ai-google-ads_2026-12-08.json)
- [RocketReach](rocketreach_2026-12-08.json)
- [Vibe Prospecting](vibe-prospecting_2026-12-08.json)
- [Hunter](hunter_2026-12-08.json)
- [Peach for WhatsApp Business](peach-for-whatsapp-business_2026-12-08.json)

- [MailerLite](mailerlite_2026-12-08.json)
- [Jobicy](jobicy_2026-12-08.json)
- [Instantly.ai](instantly-ai_2026-12-08.json)
- [Tailwind for Pinterest](tailwind_2026-12-08.json)
- [NetSuite](netsuite_2026-12-08.json)
- [ActiveCampaign](activecampaign_2026-12-08.json)
- [Ads by AdKit: Meta & Google](ads-by-adkit-meta-google_2026-12-08.json)
- [Songstats](songstats_2026-12-08.json)
- [Monster Job Search](monster-job-search_2026-12-08.json)
- [FullEnrich](fullenrich_2026-12-08.json)
- [Jooble](jooble_2026-12-08.json)
- [Teamtailor](teamtailor_2026-12-08.json)
- [OnePageCRM](onepagecrm_2026-12-08.json)
- [Wialon](wialon_2026-12-08.json)
- [SiteGuru](siteguru_2026-12-08.json)
- [Infojobs Brasil](infojobs-brasil_2026-12-08.json)
- [Fiverr](fiverr_2026-12-08.json)
- [Constant Contact](constant-contact_2026-12-08.json)
- [Apartments.com](apartments-com_2026-12-08.json)
- [tool4seller](tool4seller_2026-12-08.json)

- [beehiiv](beehiiv_2026-12-08.json)
- [Triple Whale](triple-whale_2026-12-08.json)
- [Business Helper](business-helper_2026-12-08.json)
- [Upwork](upwork_2026-12-08.json)
- [Ubersuggest](ubersuggest_2026-12-08.json)
- [Adspirer](adspirer_2026-12-08.json)
- [Jobber](jobber_2026-12-08.json)
- [Instagram by Windsor.ai](windsor-ai-instagram_2026-12-08.json)
- [Systeme.io](systeme-io_2026-12-08.json)
- [Nifty（プロジェクト管理）](nifty-project-management_2026-12-08.json)

- [JobTread](jobtread_2026-12-08.json)
- [Google Search Console by W.](w-google-search-console_2026-12-08.json)
- [Omnisend](omnisend_2026-12-08.json)
- [Planning Center](planning-center_2026-12-08.json)
- [Upload-Post](upload-post_2026-12-08.json)
- [SE Ranking](se-ranking_2026-12-08.json)
- [Sanity](sanity_2026-12-08.json)
- [ServiceM8](servicem8_2026-12-08.json)
- [Google Ads & Meta by Markifact](markifact-google-meta-ads_2026-12-08.json)
- [Google Business Profile by W.](w-google-business-profile_2026-12-08.json)
- [iZap](izap_2026-12-08.json)
- [Streak](streak_2026-12-08.json)
- [PDF Editor by PDF net](pdf-editor-by-pdf-net_2026-12-08.json)
- [Zendrop](zendrop_2026-12-08.json)
- [AWeber](aweber_2026-12-08.json)
- [lemlist](lemlist_2026-12-08.json)
- [Planable](planable_2026-12-08.json)
- [Flodesk](flodesk_2026-12-08.json)
- [ZeroBounce](zerobounce_2026-12-08.json)

### Dot詳細調査（2026-12-08、日本時間：B013 1ページ目右列末尾・2ページ目左列前半）

- [DirectCase Legal Research](directcase-legal-research_2026-12-08.json) — 法令、判例、規制機関の判断、商業登記、立法動向を検索し、原資料へのリンクと引用を返す法務調査支援。
- [Ocoya](ocoya_2026-12-08.json) — SNS投稿の下書き・予約、カレンダーや連携先の確認、ワークフロー実行、キャンペーン・ブランド情報の閲覧。
- [Respond.io](respond-io_2026-12-08.json) — 顧客連絡先・履歴の閲覧と管理、メッセージ送信、会話の担当・状態、ワークスペースのデータ、AIエージェント設定を管理。
- [GoVeda Patent](goveda-patent_2026-12-08.json) — 各国の特許資料を検索・比較し、請求項などの本文・関連箇所、既知特許の先行技術、公報の経過、法的状態、引用、ファミリー、分類を調査。
- [DataForB2B](dataforb2b_2026-12-08.json) — 求人や公開投稿、企業属性、資金調達や採用の兆候、職歴や連絡先をまとめ、営業・採用・投資調査の候補リストを作る。
- [PublisherChamp](publisherchamp_2026-12-08.json) — Publisher Champの出版分析データをLuna AIで扱う提供元MCP。
- [SEO Keywords by VibeSEO](seo-keywords-by-vibeseo_2026-12-08.json) — キーワード調査、競合との差、Search Consoleの監視、サイトの技術的監査、被リンク分析、記事案、下書き、翻訳、承認と公開予約。
- [LicitaLAB](licitalab_2026-12-08.json) — 公的調達の案件を自然言語で参照するLicitaLABのChatGPTアプリ。
- [Twenty](twenty_2026-12-08.json) — TwentyのCRM情報を参照し、認可範囲に応じてレコード、ワークスペース設定等を書き換えられる提供元MCP。
- [Amplemarket](amplemarket_2026-12-08.json) — 営業候補・企業・活動履歴の参照、候補リスト作成、連絡シーケンスの作成・開始・中断、返信下書きやタスク管理、実績分析。
- [Syncee AI Dropship & Wholesale](syncee-ai-dropship-wholesale_2026-12-08.json) — 世界各地の卸・ドロップシッピング商品を、カテゴリ・画像・価格・地域・人気・粗利などで探し、店舗へ追加したり注文・実績を確認したりする。
- [Lofty](lofty_2026-12-08.json) — 不動産向けCRMの見込み客、取引、連絡先の閲覧・更新を支援する提供元MCP。
- [Vasara](vasara_2026-12-08.json) — リトアニア・ポーランドの法令と判例、EUの法令・裁判所や欧州人権裁判所の判例、行政機関の情報を出典とともに検索。
- [SignalHire](signalhire_2026-12-08.json) — 公開説明では、複数ソース・データ事業者の業務プロフィールを検索し、メール・電話情報を扱い、CRMや採用管理システムにエクスポート。
- [Knowify](knowify_2026-12-08.json) — 工事・サービス事業の自社環境のデータを参照し、案件、報告モデル、請求書、勤怠、項目構成、運用情報を調べる。
- [Mergado](mergado_2026-12-08.json) — ECの商品フィードを点検し、属性不足・審査エラー・入出力ログを調べ、ルールで一括編集。
- [Keyword.com](keyword-com_2026-12-08.json) — 検索順位・シェア、生成AIでの言及や引用・論調を確認し、プロジェクトや追跡語句・共有用レポートを管理。
- [GovTribe](govtribe_2026-12-08.json) — 公的調達の市場・案件・事業者を調べ、価格分析、提案書や要求事項の確認、書式・資料の把握を支援。
- [Gojiberry](gojiberry_2026-12-08.json) — 法人・担当者のマスク付きプレビュー、連絡先の表示・補完、リスト、営業施策・ログ・AIエージェント、統合受信箱の閲覧と返信。
- [adplane](adplane_2026-12-08.json) — Google Ads・Meta Adsの消化額・期間比較・検索語句・通貨換算値を参照。

### Dot詳細調査（2026-12-08、日本時間：B013 2ページ目左列中盤）

- [Sellerise](sellerise_2026-12-08.json) — Amazon出品事業の売上、利益、広告、在庫、検索順位、検索パフォーマンス、レビュー、払戻しや入金、定期購入を分析。
- [Firmable](firmable_2026-12-08.json) — 企業動向、採用・資金調達、技術導入、担当者情報から法人営業を支援。
- [Givebutter](givebutter_2026-12-08.json) — 寄付金の取引・入金、支援者の履歴、募金キャンペーンやイベントの実績を集計し、理事会資料や月末確認を支援。
- [Heepsy Influencer Search](heepsy-influencer-search_2026-12-08.json) — Instagram、YouTube、TikTokのクリエイターをジャンル、地域、フォロワー数、反応率などで検索し、広報向け候補を比較。
- [AlterVision](altervision_2026-12-08.json) — 実店舗の来店、売上、成約率、店舗・担当者目標、日別実績、販売競争の順位、購入に至らない理由を分析。
- [AgentGrid.io - Shared Drive](agentgrid-io-shared-drive_2026-12-08.json) — 人と複数のAIが、共通の文脈、文書、レポート、スライド、デザインなどを共有するドライブ。
- [ABRAMS Trade Intelligence](abrams-trade-intelligence_2026-12-08.json) — 品目のHS分類、国際的な仕入れ先・買い手候補や貿易シグナル、関連の企業・国・出典を調査。
- [Customer.io](customer-io_2026-12-08.json) — Customer.ioのJourneys、データパイプライン、メール等のメッセージデザイン、SDK導入をChatGPT・Codexから支援。
- [Adobe Marketing Agent](adobe-marketing-agent_2026-12-08.json) — Adobe Experience PlatformのAI機能をChatGPTから使い、Real-Time CDP、Journey Optimizer、Customer Journey Analyticsの指標や文脈を調査し作業に反映。
- [Clutch.co](clutch-co_2026-12-08.json) — マーケティング、開発、デザインやITの受託事業者を、顧客レビュー、強み、料金の手がかりと業務経験から比較。
- [AmbitionBox](ambitionbox_2026-12-08.json) — 現職・元社員の匿名レビュー、職場文化、ワークライフバランス、待遇・昇進、勤続・経験年数別の給与範囲を調べて職場選びを支援。
- [Strety](strety_2026-12-08.json) — 経営チームが会社方針、優先事項、スコアカード、課題、タスク、共有の運用文書を確認・更新する。
- [realLaw AI](reallaw-ai_2026-12-08.json) — UAEの公布済み法令を分野、管轄、当局、文書種別で絞り、本文、メタデータ、出典、更新情報を検索する。
- [VectorGov](vectorgov_2026-12-08.json) — ブラジル連邦公共調達の法令、連邦調達目録、連邦会計検査院TCUの当該判断を出典付きで検索。
- [iubenda: Privacy compliance](iubenda-privacy-compliance_2026-12-08.json) — ウェブサイトやアプリのプライバシーポリシー、Cookieポリシー、利用規約を生成し、実サイトの第三者サービスとCookieを調査して同意バナーや文書を設定・更新。
- [Pylon](pylon_2026-12-08.json) — 顧客サポートの案件・会話を検索・要約し、担当キューやエスカレーションを把握、状態・内部メモを更新。
- [Nutshell](nutshell_2026-12-08.json) — Nutshell CRMのリード、企業、人物、案件履歴、活動、メモ、タスクを検索・集計し、レコード作成・編集、案件を受注・失注・中止として閉じる。
- [Common Room](common-room_2026-12-08.json) — 顧客企業・担当者・活動履歴や購買シグナル、サイト訪問を調査。
- [Namify](namify_2026-12-08.json) — 事業や製品の名前を提案し、複数のTLDのドメイン空き、商標やソーシャル名候補を確認。

### Dot詳細調査（2026-12-08、日本時間：B013 2ページ目左列末尾・右列冒頭）

- [Process Documentation AI](process-documentation-ai_2026-12-08.json) — 英語で業務を説明すると、手順・担当・期限・タスクの種別と自動化の案をWord文書にまとめる。
- [AccuRanker Search Intelligence](accuranker-search-intelligence_2026-12-08.json) — 検索順位、キーワード、ドメイン、ランディングページとSEO指標の推移を比較。
- [Chiho AI](chiho-ai_2026-12-08.json) — 認可したTelegramの会話を検索・整理し、CRM情報やフォローアップを管理、返信の下書き・確認を支援。
- [Company Dossier](company-dossier_2026-12-08.json) — 公開資料をもとに企業の基本情報、組織、採用、資金・拠点、ニュースと関係企業などを出典付きの調査票にする。
- [Meltwater](meltwater_2026-12-08.json) — ニュースとSNSの公開情報を検索し、指標、傾向、話題の反応を調査。
- [Nas.com](nas-com_2026-12-08.json) — クリエイターや個人事業者向けにオンライン店舗、商品掲載、販促、注文やコミュニティ実績を管理。
- [Book Report](book-report_2026-12-08.json) — KDPやDraft2Digital等からBook Reportに入った出版売上を、期間・書籍・シリーズ・流通先別に集計。
- [Recruiter Roles](recruiter-roles_2026-12-08.json) — 米国・英国・カナダの採用担当職に特化した求人検索。
- [Meta Ads & Google Ads | LoomaS](meta-ads-google-ads-loomas_2026-12-08.json) — 主要広告サービスの成績、費用、配信状況や計測を分析。
- [Nitrosend - AI Email Marketing](nitrosend-ai-email-marketing_2026-12-08.json) — ブランド設定、販促・取引用テンプレート、ニュースレター、登録フォーム、配信フロー、購読者と受信箱を管理。
- [Crossbeam](crossbeam_2026-12-08.json) — Crossbeamの連携先と顧客企業の重複、案件と活動、協業機会を確認し、営業の優先付けを支援。
- [Adobe Experience Manager](adobe-experience-manager_2026-12-08.json) — Adobe Experience Managerのページやコンテンツフラグメントの検索、作成、編集、公開と公開予定の管理を支援。
- [Manatal](manatal_2026-12-08.json) — 採用管理システムの応募者や求人を検索・追加し、職務との適合、面接準備、候補一覧、進捗を整理。
- [Retell AI](retell-ai_2026-12-08.json) — 営業時間、予定調整、顧客対応などの通話用AIの作成と運用。
- [DNS Doctor - Email & DMARC](dns-doctor-email-dmarc_2026-12-08.json) — 所有ドメインのメール認証、DNS反映、サイト稼働、証明書期限や不審な送信元兆候を運用者が確認するための防御的支援。
- [Affinity](affinity_2026-12-08.json) — 投資・営業向けのAffinity CRMにある連絡先・企業・案件・会議・メモ・履歴を調べ、準備や案件の更新を支援。
- [Whatjobs](whatjobs_2026-12-08.json) — 58の国・地域のWhatJobsの公開求人を検索し、地域・職種・時期・スキルと、掲載に給与がある場合は中央値や範囲で比較。
- [LinkedIn Ads](linkedin-ads_2026-12-08.json) — LinkedIn広告の参照権限内の広告や広告セットを検索し、期間やセットごとに成果指標を分析。

### Dot詳細調査（2026-12-08、日本時間：B013 2ページ目右列中盤）

- [Business Strategy Builder](business-strategy-builder_2026-12-08.json) — 事業アイデアや既存事業の顧客、提供価値、優先順位を整理し、1枚の戦略キャンバスにまとめる。
- [Hellowork](hellowork_2026-12-08.json) — フランス全国の求人を職種・希望地域、契約形式、給与、在宅可否で絞り、チャットで詳細を確認。
- [Dropshipping Product Scout](dropshipping-product-scout_2026-12-08.json) — CJdropshippingの限定された一般向け商品データで、配送先・数量をそろえて商品バリエーション、報告在庫、単価、送料見積もりを比較。
- [Canonical Company Search](canonical-company-search_2026-12-08.json) — 企業を文章や所在地、規模、資金調達段階、投資家等から探し、対象企業のウェブドメインや会社概要、類似企業を照合。
- [Ashby](ashby_2026-12-08.json) — 採用案件・候補者プロフィール・求人・面接と文字起こしを調べ、採用傾向の分析、メモや段階変更、メール送信を支援。
- [ClickFunnels](clickfunnels_2026-12-08.json) — ClickFunnelsの作業環境、顧客、販売導線、サイト、講座、メール施策、コミュニティ、注文、フォーム、メディア、通知連携を管理。
- [Best Lawyers](best-lawyers_2026-12-08.json) — Best Lawyersの評価名簿から専門分野、国・州・都市で弁護士を探し、年次表彰の受賞条件で絞り込む。
- [Articulate](articulate_2026-12-08.json) — 研修の対象・目標・深さからコースや研修パッケージの構成を作成し、既存コースを検索。
- [Juicebox](juicebox_2026-12-08.json) — 採用候補の探索、候補リスト・案件・レポートの閲覧、採用支援エージェントや承認前の候補取りまとめを扱うJuiceboxのMCP。
- [Beam by Beacons](beam-by-beacons_2026-12-08.json) — クリエイターやマネージャー向けに反響・コンテンツ成績を見て、店舗・公開ページやブランド案件を管理。
- [Runrun.it](runrun-it_2026-12-08.json) — Runrun.itの既存タスク検索・作成と、担当の作業盤、段階、種別、プロジェクト、タグの参照・振り分け。
- [Arcade](arcade_2026-12-08.json) — 指示、商品概要、スクリーンショットや会議のメモから、映像・アニメーション・ナレーション付きの商品説明動画や営業デモを制作。
- [Metaview](metaview_2026-12-08.json) — 接続先の面接文字起こし、要約とメモを検索して、候補者への評価や採用過程の記録を比較し整理。
- [Workable MCP Server](workable-mcp-server_2026-12-08.json) — 求人、応募者選考、人事名簿、休暇・勤怠、求人申請・採用条件、部署や評価テンプレートをWorkable上で扱う。
- [Brand24](brand24_2026-12-08.json) — ニュースやSNS・ブログ・掲示板でのブランド言及、感情の傾向、発信元、時系列の変化を調べるソーシャルリスニング。
- [SeekOut](seekout_2026-12-08.json) — 候補者や企業の検索、採用市場の比較、候補者プロフィールの参照、採用の作業管理。
- [Quickchat AI](quickchat-ai_2026-12-08.json) — 顧客対応用AIの知識・業務手順、担当者引き継ぎ、評価・会話と実績を管理し、対応チャネルへ連携。
- [Stratws](stratws_2026-12-08.json) — 組織の業績指標値を会話からStratwsへ取り込む。
- [Datasite](datasite_2026-12-08.json) — M&A用の仮想データルームで、文書検索、案件フォルダの準備、買い手との質問、公開前監査と利用者の権限を扱う。
- [Page Pulse](page-pulse_2026-12-08.json) — 自サイトのGoogle Search ConsoleとGA4、内容・タイトル・リンクなどの変更履歴から、流入や検索指標の比較と通知設定を支援。

### Dot詳細調査（2026-12-08、日本時間：B013 2ページ目右列末尾・3ページ目左列冒頭）

- [Field Control](field-control_2026-12-08.json) — 現場作業の指示・タスク、顧客や担当者、設備、在庫、見積、作業報告を参照・管理。
- [Simplified for AI](simplified-for-ai_2026-12-08.json) — 13の媒体向けSNS投稿、ブランド素材、写真・動画、キャンペーン、分析、顧客確認用素材をまとめて管理。
- [Success.co](success-co_2026-12-08.json) — チーム運営の課題、タスク、重点目標、スコアカード、会議準備と手順文書、状況分析を扱う。
- [Clarify](clarify_2026-12-08.json) — CRMの連絡先・案件、会議、メール、営業施策を検索・管理し、会議準備やパイプラインの把握も支援。
- [Zoom Revenue Accelerator](zoom-revenue-accelerator_2026-12-08.json) — 既にアクセス可能な営業会話、文字起こし、AI要約、案件、チーム、コーチング指標を会話から検索・整理。
- [inblog](inblog_2026-12-08.json) — Inblogのブログ記事を下書き・公開し、検索・アクセス成績を確認してブログの見た目を編集する提供元MCP。
- [WhatsApp by WhatSync](whatsapp-by-whatsync_2026-12-08.json) — 接続したWhatsAppのグループや会話、過去のメッセージ・共有写真や添付、要点や残タスクを検索・整理。
- [BrightEdge](brightedge_2026-12-08.json) — 自然検索の順位やアクセス指標、生成AI検索での表示・引用、競合、シェア、改善対象をBrightEdgeの自社データから分析。
- [Ad Audit](ad-audit_2026-12-08.json) — ランディングページ、広告、コピーをコンバージョン・SEO・広告要件の観点で評価し、対話式の報告に優先課題を示す。
- [GrowPilot](growpilot_2026-12-08.json) — 小規模事業向けにGoogleマップ、ビジネスプロフィール、レビュー、SNS、顧客フォローの計画と下書きを作る。
- [Sumble](sumble_2026-12-08.json) — 法人の技術利用や採用の兆候を調査し、職業上の連絡先、アカウント要約、候補リストやCSVを扱う。
- [AgencyAnalytics](agencyanalytics_2026-12-08.json) — 代理店の顧客別SEO、広告、SNS、メール、電話やECの実績を集計し、期間・顧客・媒体の比較を行う。
- [Enginy](enginy_2026-12-08.json) — 法人や担当者の検索、業務連絡先の補完、リスト、キャンペーンと返信、CRM同期を管理。
- [Reply.io](reply-io_2026-12-08.json) — 営業メールシーケンスの成績、連絡履歴、共有受信箱の返信、AI作成の下書き承認、送信時刻と設定を管理。
- [Jiminny](jiminny_2026-12-08.json) — 営業通話・会議、要約、営業案件・顧客とメールの履歴を参照して面談準備やフォローアップ下書きを支援。
- [Highspot](highspot_2026-12-08.json) — 営業資料やCRMの案件・顧客を検索・要約し、提案資料、Digital Rooms、練習シナリオを作成・更新。
- [Leadfeeder](leadfeeder_2026-12-08.json) — 自社サイトを訪れた法人を属性、連絡先候補、訪問やCRM情報と照合し、営業向けリストやタグ、施策実績の確認を支援。
- [staff.am](staff-am_2026-12-08.json) — アルメニアの求人と採用企業を検索し、経験・スキル・地域・リモート可否と照合する。

### Dot詳細調査（2026-12-08、日本時間：B013 3ページ目左列前半）

- [Insurance GPT](insurance-gpt_2026-12-08.json) — 保険業務の提案、契約情報、請求、補償・リスクデータを扱う。
- [AI Business Plan by PrometAI](ai-business-plan-by-prometai_2026-12-08.json) — 企業名、事業概要、国、メールアドレスから事業計画のPDFを作り、提供元で編集を続けられるようにする。
- [Salesflare](salesflare_2026-12-08.json) — 取引先・連絡先・案件・パイプライン、タグ、タスクやユーザーを確認し、認可したSalesflare内で一部を作成・更新。
- [Inistate](inistate_2026-12-08.json) — 業務フローを作成し、フォームを使って検索、更新、承認の起動、ファイル登録、状態の変更を行う。
- [Cookiedeal](cookiedeal_2026-12-08.json) — 韓国企業を条件で検索し、財務、所有関係、公開情報、DART報告書、閲覧のみの登記PDF、表への情報追加を扱う。
- [Redo](redo_2026-12-08.json) — EC事業者が返品、注文、顧客、配送・在庫、販促と分析を自分のRedo内で管理。
- [Venturu](venturu_2026-12-08.json) — 米国の事業売却案件と仲介業者を検索し、地域、価格、業種、収益等で比較。
- [Sumsub](sumsub_2026-12-08.json) — 法人コンプライアンス担当者向けに、認可した本人確認・法人確認、申請、審査案件、取引情報と規制向け報告の下書きを扱う。
- [Jusratio](jusratio_2026-12-08.json) — ブラジルの統合法令・判例を原資料へのリンク付きで調査し、反対判例・裁判所の違いを比較、意見書などの下書きに使う。
- [Brandi AI](brandi-ai_2026-12-08.json) — ビジョン・顧客層・市場への回答を基に、競合、位置づけ、伝え方、次の打ち手を記したブランド戦略案を作成。
- [LZ Virtual Mail](lz-virtual-mail_2026-12-08.json) — LegalZoom Virtual Mailに届いた郵便の検索・要約、スキャン済み文書の閲覧、整理、対象郵便の開封・破棄・配送依頼の状況確認。
- [SEOcrawl AI](seocrawl-ai_2026-12-08.json) — 接続サイトのSearch Console、GA4、Discover、インデックス、検索流入、AIでの引用を測り、SEOcrawlの作業ボードを更新。
- [Pet Project Co-Founder AI](pet-project-co-founder-ai_2026-12-08.json) — 事業アイデアに最初の顧客を獲得できそうか、Google検索・検索広告の観点で検討する提供元ページ。
- [OneUp Today](oneup-today_2026-12-08.json) — Redditの見込み顧客の探索、連絡・公開返信の下書きや承認、受信箱、ウェブ接客、記事・SNS案や効果測定を管理。
- [SimplePost for Social Media](simplepost-for-social-media_2026-12-08.json) — 複数SNSの投稿案、画像・動画・スレッド、予定表、プレビュー、分析と対応コメントの返信を管理。
- [Consultant.dev](consultant-dev_2026-12-08.json) — 地域や職務、スキルで世界の委託・コンサル案件を検索。
- [OriginalVoices](originalvoices_2026-12-08.json) — 実在者の情報・経験をもとに本人が管理するというデジタル分身に、商品、広告や価格案の反応を聞く。
- [Mixmax](mixmax_2026-12-08.json) — 既存Mixmaxの営業連絡活動や面談・シーケンス、見込客や反応のデータを参照・分析。
- [Google Search Console by HYPD](google-search-console-by-hypd_2026-12-08.json) — 認可したGoogle Search Consoleプロパティのインデックス状況、サイトマップ処理、検索流入やCTR、期間・ページ別の変化を調べる。

### Dot詳細調査（2026-12-08、日本時間：B013 3ページ目左列中盤）

- [CLEATUS](cleatus_2026-12-08.json) — 公共調達の案件と公募資料、要件、実績情報を調べ、商談候補・タスク・文書や提案書の下書きを管理する。
- [Ventor](ventor_2026-12-08.json) — 社内Ventorワークスペースの会話、顧客情報、商品、表、AI補助、指標を参照・分析し、表への取り込みや限定出力を行う。
- [Kpler](kpler_2026-12-08.json) — 海運・商品市場の貿易量、需給、精製・LNG施設の稼働、運賃・混雑、調査レポートをKplerデータで参照・分析。
- [Levanta](levanta_2026-12-08.json) — Amazon、Shopify、Walmart等のアフィリエイトとクリエイター企画について、ブランド、商品、コミッション、売上・クリックや広告費対効果を集計。
- [TikTok Ads by Windsor.ai](tiktok-ads-by-windsor-ai_2026-12-08.json) — TikTok広告の費用・表示・クリック・成果を参照。
- [GetMeDesign](getmedesign_2026-12-08.json) — フリーランスや正社員候補の技能、経験、作品を調べ、仕事を探す人が実績を提示できる人材探索サービス。
- [Partnership Leaders Research](partnership-leaders-research_2026-12-08.json) — 提携先の業界調査を、レポートや根拠に基づく質疑、企業・分類調査、イベント要約と回答品質の評価で支援。
- [Aris - Digital Consultant](aris-digital-consultant_2026-12-08.json) — 自社サイト、社内システム、AIエージェントの検討に対し、要件を聞いてデジタル導入の方向性を助言。
- [SubscriptionFlow](subscriptionflow_2026-12-08.json) — 定期契約や利用量連動の請求システムSubscriptionFlowがChatGPTとClaude向けのMCP接続を案内。
- [Articulate EU](articulate-eu_2026-12-08.json) — 研修の目的、対象者、必要な深さからコース構成を作成し、Articulate側で教材の確認・生成、既存コースの検索を支援。
- [StoreInspect](storeinspect_2026-12-08.json) — Shopifyストアを国・カテゴリ・導入アプリ等で比較し、技術利用、流入帯、業務連絡先候補を参照。
- [Startup Name Generator](startup-name-generator_2026-12-08.json) — スタートアップの名称案を考え、対応する .com ドメインの空き状況を調べる。
- [Compoundio Technology Cloud](compoundio-technology-cloud_2026-12-08.json) — 目的をもとにCompoundioの公開ポートフォリオから事業の候補を探し、比較や追加の検討質問を提示する。
- [Ad Copywriter](ad-copywriter_2026-12-08.json) — 各媒体向け広告、見出し、行動喚起、販促メール・SMS、動画原稿、比較案の撰文とレビュー・現地化を支援。
- [Tracxn](tracxn_2026-12-08.json) — 企業、投資家、資金調達、合併買収、財務・資本構成の調査にTracxnデータを使う。
- [QuoteCraft AI](quotecraft-ai_2026-12-08.json) — 舗装、芝生整備と高圧洗浄について、低・標準・高の概算、料金計算の前提、追加提案と顧客向け見積文面を作成。
- [Interview Feedback Extractor](interview-feedback-extractor_2026-12-08.json) — 面接官や採用担当者が入力したコメントから強み、懸念点、次の行動を構造化する。
- [GoodBarber](goodbarber_2026-12-08.json) — GoodBarberの認可済みアプリの店舗、商品の在庫と配送、記事等のCMS、会員情報を管理する。
- [Expertise AI Chatbot](expertise-ai-chatbot_2026-12-08.json) — ウェブサイトの主要ページを参照し、その内容で顧客の質問に答えるチャットボットの試用版を作る。

### Dot詳細調査（2026-12-08、日本時間：B013 3ページ目左列末尾・右列前半）

- [LegalScout](legalscout_2026-12-08.json) — 参加した法律事務所・分野を探し、AI窓口で初回の相談情報を整理する。
- [Loops](loops_2026-12-08.json) — SaaSの顧客向け案内やニュースレター、イベントに連動する配信、取引メール、連絡先と効果指標を管理。
- [Searchable](searchable_2026-12-08.json) — ChatGPT等のAI回答に現れるブランド表示、競合比、反応、引用元、自社ページの扱いを測定し、GA4やSearch Consoleと比較。
- [Sprouts Data Intelligence](sprouts-data-intelligence_2026-12-08.json) — 企業と業務連絡先を検索・照合し、候補を整理して社内CRMへ移す。
- [Lattice](lattice_2026-12-08.json) — 人事評価、1対1面談、目標、フィードバック、進捗を参照し、評価文案や最終提出を支援。
- [Tough Tongue AI](tough-tongue-ai_2026-12-08.json) — 会話練習用シナリオと業務通話用音声AIを作り、通話、会議ボット、セッション評価を扱う。
- [Ignition](ignition_2026-12-08.json) — Ignitionの顧客、提案書、フォーム、請求書・支払記録、サービスやテンプレートを参照・管理する。
- [DashThis](dashthis_2026-12-08.json) — 複数のマーケティング媒体をまたいで顧客向け分析を集計し、ウィジェット、ダッシュボードの作成・編集、PDFレポートを書き出す。
- [VSI AI Automation](vsi-ai-automation_2026-12-08.json) — VSIの業務自動化サービス、導入事例と進め方を調べ、相談の案内を受ける。
- [Motion](motion_2026-12-08.json) — 動画の生成・修正、進み具合と再生結果の確認、動画自動化の条件・予定・履歴の管理を支援。
- [KODE.link](kode-link_2026-12-08.json) — プロフィール用リンク集の追加・整理、タイトルや紹介文の変更と見せ方の提案を会話から行う。
- [Postbeam](postbeam_2026-12-08.json) — LinkedIn投稿を文体や方針に合わせて下書きし、添付や承認、予約、集計を管理。
- [ClearBounce](clearbounce_2026-12-08.json) — メールの妥当性、状態・品質スコア、業務用アドレス候補と残クレジットを扱う。
- [Trademark Dashboard](trademark-dashboard_2026-12-08.json) — 英国・米国の商標を名前や表記の違い、登録状態、Nice分類で検索し、名義や指定商品・役務を確認。
- [TrustMRR](trustmrr_2026-12-08.json) — 売上の確認シグナルがあるテック系新興事業を探し、新着や成長度合い、詳細を参照。
- [Socialstats](socialstats_2026-12-08.json) — クリエイター・ブランドのSNS成績やオーディエンス地域、公開投稿、人気投稿、出典ごとの傾向を確認。
- [Vanta](vanta_2026-12-08.json) — 企業の監査やコンプライアンス状況、証拠・方針・リスク・委託先、プライバシー申請や信頼センター向けの資料を管理。
- [Recruiterflow](recruiterflow_2026-12-08.json) — 候補者、求人、選考段階と履歴、チームや企業、追加項目を検索・集計。
- [Every](every_2026-12-08.json) — 顧客業務の関係・商談管理、提案・請求書の文案、承諾済み提案の請求書化や入金・支出記録。
- [Certifier](certifier_2026-12-08.json) — 修了証やデジタルバッジの作成、管理、検証を支援。

### Dot詳細調査（2026-12-08、日本時間：B013 3ページ目右列中盤）

- [Pipedrive](pipedrive_2026-12-08.json) — Pipedriveの取引・案件や記録を探し、状況の分析、更新、営業段階の変更、業務ワークフロー管理を支援。
- [Supademo](supademo_2026-12-08.json) — 対話式の商品デモ、紹介用ショーケースを検索・制作・編集・共有して利用成績を分析する。
- [Ideals](ideals_2026-12-08.json) — 仮想データルームの案件・フォルダを作成し、資料検索・要約、利用者とグループ、閲覧履歴や案件の状況を管理。
- [AI Proposal Maker](ai-proposal-maker_2026-12-08.json) — 案件の概要・金額から、表紙、作業範囲、価格を含む提案書・見積もり・作業明細のPDFや共有用ページを作る。
- [Blinq](blinq_2026-12-08.json) — Blinqの既存連絡先、会った相手や関係についてのメモを参照し、振り返りやフォローを支援。
- [Data Bloo](data-bloo_2026-12-08.json) — 広告、検索、企業プロフィール、SNSやWooCommerceなどの接続データを比較し、推移・成果の要約を生成する。
- [Youtrust](youtrust_2026-12-08.json) — Youtrustの電子署名依頼について、署名済み・保留の状況を確認し、テンプレートから送付する文書を管理。
- [SurveySparrow: Forms & Surveys](surveysparrow-forms-surveys_2026-12-08.json) — アンケートやフォームを設計・編集・公開し、回答を集めて件数や傾向を分析。
- [Re:port Flow](re-port-flow_2026-12-08.json) — 再利用できるひな型から請求書、見積書、納品書などのPDFを作成する。
- [MyCarTracks](mycartracks_2026-12-08.json) — 所有・管理車両の走行や運行、経費・精算、配車と整備に関する既存記録を確認する。
- [Wednesday.app](wednesday-app_2026-12-08.json) — 地域・言語、規模や分野の希望からクリエイターを探し、プロフィールや最近の投稿を確認。
- [AdsAgent](adsagent_2026-12-08.json) — Meta広告の実績分析、テンプレート作成、キャンペーンの変更準備・適用を会話から支援。
- [GST Invoice Maker](gst-invoice-maker_2026-12-08.json) — インドのGST請求書を作成し、価格計算付きデータを印刷・PDFにできるリンクを提示。
- [PredictLeads](predictleads_2026-12-08.json) — 会社サイト、求人、ニュース、開示などから、企業の採用、資金調達、市場動向・製品や比較候補を整理。
- [UGC VZ](ugc-vz_2026-12-08.json) — ドイツ・オーストリア・スイスの実在クリエイターのポートフォリオを検索し、希望に合う候補を比較。
- [Komplyt Zero](komplyt-zero_2026-12-08.json) — 会話から決定・メモ・過去の作業を整理し、後から検索・参照できる知識庫の提供を案内。
- [AI Leads Scout](ai-leads-scout_2026-12-08.json) — 事業・条件の聞き取りを基に法人の営業候補を選び、適合理由、重複確認、候補の承認後に提供元画面へ保存。
- [SmartMarketingSuites](smartmarketingsuites_2026-12-08.json) — 販売ファネルのデータを基に、予約欠席や転換率低下、追客など、売上につながらない区間とデータの矛盾を洗い出す。
- [Replo](replo_2026-12-08.json) — 通販の製品・注文・フォーム、広告分析、競合広告の調査、ウェブページ作成・更新、明示的なサイト公開を支援。
- [Zernio](zernio_2026-12-08.json) — 接続済みSNS・メッセージサービスで、投稿の予約・公開、発行前編集と取消、再試行、指標の集計を行う。

### Dot詳細調査（2026-12-08、日本時間：B013 3ページ目右列末尾・4ページ目左列冒頭）

- [Formfacade](formfacade_2026-12-08.json) — フォームを文章や既存Googleフォームから作り、採点・計算、回答に応じた結果画面、リード管理と流入分析を設定。
- [HookRadar](hookradar_2026-12-08.json) — 認可済みHookRadarから公開広告・クリエイティブ、SNS投稿や公開アプリ情報と、保存済みの分析・レポートを参照する。
- [Terminal49](terminal49_2026-12-08.json) — 認可済み貨物の状態、到着や受取の準備、遅延・追加費用リスク、運送書類を確認。
- [SeedLegals](seedlegals_2026-12-08.json) — 資本構成、持株・希薄化、株式の種類、英国の一部制度に関する社内データを参照。
- [Neartail](neartail_2026-12-08.json) — メニューや価格から注文フォームを作り、合計、受取時間、前注文等を設定。
- [BlueConic Solutions Finder](blueconic-solutions-finder_2026-12-08.json) — 現在のマーケティング戦略に関する質問に答え、目標に応じた施策の候補を受け取る。
- [Humantic AI](humantic-ai_2026-12-08.json) — 法人営業向けに企業の調査、購買兆候、相手の特性に関する推定とフォロー文案を提供。
- [Magister Marketing](magister-marketing_2026-12-08.json) — 計画、SEO・生成AI検索、SNS、広告の分析と制作、計画項目の進捗やメモ、接続リポジトリの変更依頼を扱う。
- [Catalog CLI Pro](catalog-cli-pro_2026-12-08.json) — アップロード済みのAmazon出品カテゴリーレポートを確認し、欠損項目、説明箇条書き、重複行や優先課題を点検・要約。
- [Promptwatch](promptwatch_2026-12-08.json) — 登録したプロンプトのAI回答をもとに、ブランドの露出・感情・シェアや競合、引用元、コンテンツの改善を確認。
- [AuthorityPrompt GPT](authorityprompt-gpt_2026-12-08.json) — AIによる企業情報の不足や不整合を、根拠と課題に整理し、修正案と適用前後の同条件比較を示す。
- [Demandbase](demandbase_2026-12-08.json) — 自社の顧客・商談、反応や関心シグナルと、提供元の外部企業データを合わせ、候補法人の検索や打ち合わせ用要約を行う。
- [Off Plan AI](off-plan-ai_2026-12-08.json) — サウジアラビアの建設中物件を検索して開発会社の在庫・現行価格を比較し、仮予約の依頼・確認追跡を支援。
- [REMAX D-A-CH](remax-d-a-ch_2026-12-08.json) — オーストリア、ドイツ、スイスのREMAX住宅情報を、地域・価格・間取り・広さ・設備で探す。
- [Fintech Explainer](fintech-explainer_2026-12-08.json) — ハンガリーのFintech.huの編集記事をもとに、欧州などの金融技術・AIニュースと業界の背景を説明。
- [Scribe](scribe_2026-12-08.json) — 企業のメール署名を編集・プレビュー・公開し、担当者・グループへの割当、バナー、実績を管理。
- [toflow.ai](toflow-ai_2026-12-08.json) — CRM更新、メール、LinkedIn連絡、連絡シーケンスの管理機能を持つtoflow.aiの提供元MCP。
- [SeldonFrame](seldonframe_2026-12-08.json) — サービス業向けAIの案内窓口、予約、見込み客整理などを提供。
- [Agree Zone](agree-zone_2026-12-08.json) — 住宅不動産の価格差から成約の目安を計算し、交渉の見方を整理。
- [NewHomeSource](newhomesource_2026-12-08.json) — 新築住宅・住宅地を地域や価格、寝室数、建築会社、間取りで探し、価格・写真や図面を比較。

### Dot詳細調査（2026-12-08、日本時間：B013 4ページ目左列前半・中盤）

- [Global Database](global-database_2026-12-08.json) — 事業者調査・法人確認のため、登記・提出書類、財務や組織・所有構造を調べる。
- [Links Connect](links-connect_2026-12-08.json) — 運用と会計などの既存システムの業務データを集め、分析、レポート、作業フローを支援。
- [eSignatures.com](esignatures-com_2026-12-08.json) — 契約の下書きとテンプレートを作成し、署名相手・進捗を管理。
- [GC AI](gc-ai_2026-12-08.json) — GC AIの法務作業環境を接続し、自社文書に基づく調査、契約・メモ等の草案、比較と修正案、社内手順書でのレビューを行う。
- [Policy Doctor](policy-doctor_2026-12-08.json) — EUの法令・判例、公開ロビー活動やEU透明性登録、フィンランドの法案・関連資料を調べ、文書の草案を作る。
- [base.com](base-com_2026-12-08.json) — EC業務のBaseで注文、売上、商品等のデータや操作ガイドをAIに参照させる提供元MCP。
- [Review Buddy- draft AI replies](review-buddy-draft-ai-replies_2026-12-08.json) — 顧客レビューの本文を使い、店舗や担当者向けに文体を合わせた返信の草案を作る。
- [Smartling](smartling_2026-12-08.json) — Smartlingの用語集・翻訳メモリ・スタイルを使い、翻訳、文言検索、翻訳ジョブと品質課題、担当者やレポートを管理。
- [FeedClaw](feedclaw_2026-12-08.json) — SNS投稿やニュースレターを下書き・レビューし、XやLinkedIn、メールで公開・送付する。
- [seoClarity ArcAI](seoclarity-arcai_2026-12-08.json) — 生成AI検索や検索補助の9サービスで、ブランド名の表示・引用・評判や競合、ボットの巡回を時系列で比較する。
- [Abency: Social Media, SEO, Ads](abency-social-media-seo-ads_2026-12-08.json) — Canva等の素材を使うSNS投稿、SEO、広告、検索・口コミの指標まとめ、BrevoニュースレターやWordPress改善案を支援。
- [100Hires ATS](100hires-ats_2026-12-08.json) — 既存採用システムの求人・応募者・面接・評価を参照し、選考の段階変更、面接予約、通知、候補者登録を支援。
- [Rhythms](rhythms_2026-12-08.json) — 組織の目標、決定、知識、進捗を参照し、目標や文書、業務レビューを作る。
- [Terac](terac_2026-12-08.json) — インタビュー、利用者調査、評価などを人の専門家に依頼し、成果を構造化して受け取る人材手配。
- [RAMMP](rammp_2026-12-08.json) — 自社のGoogle Analyticsの数値と売上目標を基にブランド信頼と販売ファネルの弱い段階を採点し、改善の候補を提示。
- [SearchFit](searchfit_2026-12-08.json) — 生成AIでのブランド露出と競合、キーワードやサイトのSEO、Search ConsoleとGA4の指標を追跡し、記事案と公開を支援。
- [doola](doola_2026-12-08.json) — 米国のLLC設立を検討する人向けに、情報を整理し、提供元の申込・決済画面へのリンクを案内する。
- [Guest-Ready Score](guest-ready-score_2026-12-08.json) — 短期賃貸向けに、到着・寝具・浴室・台所、照明、清掃、Wi-Fi、安全・案内等を質問で自己評価する。
- [Deel](deel_2026-12-08.json) — 複数国での採用形態、総雇用費、従業員の手取り、制度や給与の前提を比較する。

### Dot詳細調査（2026-12-08、日本時間：B013 4ページ目左列末尾・右列冒頭）

- [AdPage](adpage_2026-12-08.json) — マーケティングの実績、流入元別の寄与、売上、転換経路、計測品質やタグ管理の設定を参照。
- [NETAQ](netaq_2026-12-08.json) — サウジアラビアと湾岸向けにEC・アプリ・広報や広告、SEO、デザインの概算と候補サービス、無料相談の候補枠を案内。
- [agentView](agentview_2026-12-08.json) — ディスプレイ、タブレット、キオスク等に店頭メニュー、掲示、進捗画面を表示・更新する。
- [Lloyd by The L Suite](lloyd-by-the-l-suite_2026-12-08.json) — The L Suiteの社内法務コミュニティにある経験談や交渉資料、業者候補を出典付きで調べる。
- [Pingpong](pingpong_2026-12-08.json) — 複数AIモデルで質問・計画・文案や主張を順番に検討し、必要に応じ出典を添えた一つの回答にまとめる。
- [Hebbia](hebbia_2026-12-08.json) — 組織の資料・提供元が扱う公開データを調べ、案件評価の報告、スライド、財務モデルにまとめる。
- [AIMS360 Fashion & Consumer ERP](aims360-fashion-consumer-erp_2026-12-08.json) — 衣料・消費財の売上、注文、受注残、商品、売掛と粗利、販売チャネルの分析を行う。
- [Notifly](notifly_2026-12-08.json) — プッシュ、ポップアップ、メール、SMS、KakaoTalk等のマーケティング施策、行動別配信、効果測定を支援。
- [Tassyir](tassyir_2026-12-08.json) — アルジェリアのEC事業者向けに売上・注文・配送、商品在庫や価格・経費の記録を管理。
- [Loop AI](loop-ai_2026-12-08.json) — 飲食・小売向けに配送、POS、顧客レビューを集約し、売上の損失、店舗業務の問題と改善箇所を確認。
- [Translations Universe](translations-universe_2026-12-08.json) — 言語、量、専門分野、納期の希望から、人による翻訳、公的な翻訳、機械翻訳後の修正やローカライズの見積もりを案内。
- [BROSH CRM](brosh-crm_2026-12-08.json) — 営業・サポート・広報の顧客、案件、問い合わせ、タスク、見積や請求情報を見て、重複チェック、更新、メールや出版作業を支援。
- [Wialon Platform](wialon-platform_2026-12-08.json) — 車両管理事業者向けにアカウントデータ、製品資料、データ取得仕様や項目構成を参照する。
- [Alhena AI](alhena-ai_2026-12-08.json) — Alhenaの接客・サポート補助、AI検索対策、音声やEC連携を、提供元資料・価格情報や導入事例から調べる。
- [Posthive](posthive_2026-12-08.json) — 複数SNS向けの下書き・確認・投稿予約、未公開分の予定変更、ひな型を管理。
- [neimo.](neimo_2026-12-08.json) — 選定された規制情報の参照、更新確認、コンプライアンス関連の作業を支援。
- [Simera](simera_2026-12-08.json) — 複数地域のリモート人材の職種・経験や技能を検索し、登録候補のプロフィール、採点や分析を比較。
- [Bloom Profit Analytics](bloom-profit-analytics_2026-12-08.json) — Shopifyの利益、日別損益、販売・広告・顧客・国別の実績を分析し、原価や手数料等の設定更新も支援。
- [Sprinto](sprinto_2026-12-08.json) — 認可ユーザーが監査やリスク、社内方針と証拠資料、委託先、質問票、確認対象の状況を調べて整理する。

### Dot詳細調査（2026-12-08、日本時間：B013 4ページ目右列前半・中盤）

- [Scholar Research](scholar-research_2026-12-08.json) — 学術調査の問い、参考文献の整理、研究案、統計結果の読み方や原稿・提出用文書を支援するスキルのセット。
- [BubblaV AI Chatbot](bubblav-ai-chatbot_2026-12-08.json) — サイトや文書から顧客サポート用チャットボットを作成し、問い合わせ・解決率、会話と設定、知識の内容を管理。
- [Feedbk.ai Survey Agent](feedbk-ai-survey-agent_2026-12-08.json) — 対話型の調査票を用意し、回答者への共有リンクや集計画面を生成するfeedbk.aiの提供元MCP。
- [LevelUp Hub](levelup-hub_2026-12-08.json) — 不動産業務向けLevelUpの連絡先、地図範囲と地域、取引の進捗・タスク、認可済みMLS/IDX掲載にアクセスする。
- [Text](text_2026-12-08.json) — Textの顧客サポートで問い合わせ、チケット、過去の会話や顧客情報を探し、更新・返信・移管を支援。
- [Dathent](dathent_2026-12-08.json) — ブランドの文体や画像でSNS投稿・カルーセルを作り、カレンダー、既存の動画素材、マーケティング調査、成績を扱う。
- [Ofia Doc Maker](ofia-doc-maker_2026-12-08.json) — 指示から報告書、提案書、事業計画、研究文書等を草案化・組版し、PDFやLaTeXの修正と出力を支援。
- [A4B CMMS](a4b-cmms_2026-12-08.json) — 機材や車両・備品の台帳と保守履歴を検索し、設備の状態や修繕・予防保守タスク、期限、担当を管理。
- [CalcForms](calcforms_2026-12-08.json) — 表計算の仕様や文章から、入力に応じて計算するフォームを作成・テスト・公開し、回答や出力を管理。
- [Dover](dover_2026-12-08.json) — Doverの求人、候補者、選考や面接と予定を管理する採用向け連携。
- [Listen Labs](listen-labs_2026-12-08.json) — インタビューや製品・市場調査を設計し、回答や質的分析を参照して、調査の作成・編集・開始を支援。
- [Pendo](pendo_2026-12-08.json) — 製品利用データ、フィードバック、ガイドと調査、セッションの記録、利用者分類や通知フローを参照・管理。
- [eCore](ecore_2026-12-08.json) — eCoreアカウントで業務用連絡先情報の候補、妥当性、所属状況、顧客レコード補完を扱う。
- [Spott](spott_2026-12-08.json) — 採用仲介の候補者・求人・選考、面接、連絡、タスクや採用実績を参照・管理。
- [Dreambooth Studio](dreambooth-studio_2026-12-08.json) — 写真ブース運営の稼働、売上、AI利用枠を参照し、フィルター、フレーム、新ブース、既存ブースの複製を作成する。
- [MVP Adviser](mvp-adviser_2026-12-08.json) — 製品試作の利用目的、リスク、仕様と範囲を聞き、AIの採用が必要か、最小限の実装計画を整理する。
- [LandingRabbit](landingrabbit_2026-12-08.json) — 営業資料や会議メモからサイトのページを作成し、公開、スタイル・リンク・メタ情報の変更を行う。
- [Trendata Market Intelligence](trendata-market-intelligence_2026-12-08.json) — 国・地域、商品分野、ブランドや販売元の消費者検索動向を比較し、検索量の履歴・伸びを分析。
- [Optmyzr](optmyzr_2026-12-08.json) — 接続済み広告アカウントの成績・アラート、広告の分析や監視設定、キーワード変更案を管理。
- [Corporate Weather](corporate-weather_2026-12-08.json) — ドイツ語圏の採用動向、企業公表、報道、口コミの公開指標から、職場・雇用の変化を評価し、反対材料と不足情報を示す。

### Business・第18次（2026-12-08）

- [Website Auditor](website-auditor_2026-12-08.json)
- [Presuo](presuo_2026-12-08.json)
- [Ballpark](ballpark_2026-12-08.json)
- [Ninjo](ninjo_2026-12-08.json)
- [Menu Integrado](menu-integrado_2026-12-08.json)
- [LetsBot](letsbot_2026-12-08.json)
- [Pixelesq](pixelesq_2026-12-08.json)
- [YouTube by Windsor.ai](youtube-by-windsor-ai_2026-12-08.json)
- [Powerly](powerly_2026-12-08.json)
- [Pi by Placer.ai](pi-by-placer-ai_2026-12-08.json)
- [Comscore](comscore_2026-12-08.json)
- [Denon & Doyle Event Planner](denon-doyle-event-planner_2026-12-08.json)
- [Badger Maps (Advanced)](badger-maps-advanced_2026-12-08.json)
- [Adobe Workfront](adobe-workfront_2026-12-08.json)
- [Evertrace](evertrace_2026-12-08.json)
- [AfterShip Post-Purchase](aftership-post-purchase_2026-12-08.json)
- [LinkupAPI](linkupapi_2026-12-08.json)
- [Nesha](nesha_2026-12-08.json)
- [Rapid Wombat](rapid-wombat_2026-12-08.json)


### Business・第19次（2026-12-08）

- [ListingForgeAI](listingforgeai_2026-12-08.json)
- [Intellistrata](intellistrata_2026-12-08.json)
- [The Org](the-org_2026-12-08.json)
- [Beamtrace](beamtrace_2026-12-08.json)
- [Wheelbase](wheelbase_2026-12-08.json)
- [El Tasador - Soluna](el-tasador-soluna_2026-12-08.json)
- [Fritto Time Tracker](fritto-time-tracker_2026-12-08.json)
- [QR Tracker](qr-tracker_2026-12-08.json)
- [Controlle](controlle_2026-12-08.json)
- [Pipeline Claims](pipeline-claims_2026-12-08.json)
- [Nexoya](nexoya_2026-12-08.json)
- [Flyweel](flyweel_2026-12-08.json)
- [Arez](arez_2026-12-08.json)
- [Magnetly](magnetly_2026-12-08.json)
- [Seismic](seismic_2026-12-08.json)
- [Hadaly](hadaly_2026-12-08.json)
- [Buildfire](buildfire_2026-12-08.json)
- [DigiTrust Evidence Assistant](digitrust-evidence-assistant_2026-12-08.json)
- [Flowlity Co-planner](flowlity-co-planner_2026-12-08.json)
- [CloudX](cloudx_2026-12-08.json)


### Business・第20次（2026-12-08）

- [UMT-CAR Assistent](umt-car-assistent_2026-12-08.json)
- [Quotient](quotient_2026-12-08.json)
- [AppReviewBot](appreviewbot_2026-12-08.json)
- [EZFlow Pro](ezflow-pro_2026-12-08.json)
- [ExpenseOS](expenseos_2026-12-08.json)
- [YouEx.ai](youex-ai_2026-12-08.json)
- [SalesEQ](saleseq_2026-12-08.json)
- [AthenaHQ](athenahq_2026-12-08.json)
- [Strella](strella_2026-12-08.json)
- [Kactus](kactus_2026-12-08.json)
- [Spacebring](spacebring_2026-12-08.json)
- [Canny](canny_2026-12-08.json)
- [Clerky](clerky_2026-12-08.json)
- [Tropic](tropic_2026-12-08.json)
- [Voluum](voluum_2026-12-08.json)
- [Clera](clera_2026-12-08.json)
- [Muninx](muninx_2026-12-08.json)
- [Influencer Hero](influencer-hero_2026-12-08.json)
- [Nashville Real Estate AI](nashville-real-estate-ai_2026-12-08.json)
- [nowo Immobilien](nowo-immobilien_2026-12-08.json)


### Business・第21次（2026-12-08）

- [Jeep](jeep_2026-12-08.json)
- [beglaubigt.de](beglaubigt-de_2026-12-08.json)
- [Coevera](coevera_2026-12-08.json)
- [magnews](magnews_2026-12-08.json)
- [Lily Apple Ads](lily-apple-ads_2026-12-08.json)
- [Profit.co](profit-co_2026-12-08.json)
- [Marketing Council](marketing-council_2026-12-08.json)
- [Sales Compass by Luzmo](sales-compass-by-luzmo_2026-12-08.json)
- [20Tabs](20tabs_2026-12-08.json)
- [Yohn Wallet Card](yohn-wallet-card_2026-12-08.json)
- [VeraDial](veradial_2026-12-08.json)
- [Jockey by TwelveLabs](jockey-by-twelvelabs_2026-12-08.json)
- [DataGlass](dataglass_2026-12-08.json)
- [Instagram & TikTok by 1Social](instagram-tiktok-by-1social_2026-12-08.json)
- [Userback](userback_2026-12-08.json)
- [Nexvio AI](nexvio-ai_2026-12-08.json)
- [Vettara](vettara_2026-12-08.json)
- [Ad Superpowers](ad-superpowers_2026-12-08.json)
- [European Union Tender Search](european-union-tender-search_2026-12-08.json)
- [SyncERP for Softone](syncerp-for-softone_2026-12-08.json)


### Business・第22次（2026-12-08）

- [Europacific Shipment Tracking](europacific-shipment-tracking_2026-12-08.json)
- [Gem](gem_2026-12-08.json)
- [Feedspace](feedspace_2026-12-08.json)
- [APiM Galaxy](apim-galaxy_2026-12-08.json)
- [Perk](perk_2026-12-08.json)
- [TopCounsel](topcounsel_2026-12-08.json)
- [WareMatch](warematch_2026-12-08.json)
- [Data247](data247_2026-12-08.json)
- [Pepper Cloud](pepper-cloud_2026-12-08.json)
- [Anagram](anagram_2026-12-08.json)
- [Advanced Web Ranking](advanced-web-ranking_2026-12-08.json)
- [Remote Jobs](remote-jobs_2026-12-08.json)
- [groas](groas_2026-12-08.json)
- [Specter](specter_2026-12-08.json)
- [Knak](knak_2026-12-08.json)
- [Adthena](adthena_2026-12-08.json)
- [SAIRYO](sairyo_2026-12-08.json)
- [Ironclad Contracts](ironclad-contracts_2026-12-08.json)
- [Civic Marketplace](civic-marketplace_2026-12-08.json)
- [Wingz by Wingify](wingz-by-wingify_2026-12-08.json)


### Business・第23次（2026-12-08）

- [YesIQ](yesiq_2026-12-08.json)
- [Forj](forj_2026-12-08.json)
- [Testlify](testlify_2026-12-08.json)
- [Salesloft](salesloft_2026-12-08.json)
- [magicplan](magicplan_2026-12-08.json)
- [Scribble](scribble_2026-12-08.json)
- [SmartFlow](smartflow_2026-12-08.json)
- [Ray Arceneaux AI Consulting](ray-arceneaux-ai-consulting_2026-12-08.json)
- [Demodesk](demodesk_2026-12-08.json)
- [Kangaroo Rewards](kangaroo-rewards_2026-12-08.json)
- [Spot2](spot2_2026-12-08.json)
- [WorkStory](workstory_2026-12-08.json)
- [Mentionlytics](mentionlytics_2026-12-08.json)
- [Gleap](gleap_2026-12-08.json)
- [Lusca](lusca_2026-12-08.json)
- [4Degrees](4degrees_2026-12-08.json)
- [Pace](pace_2026-12-08.json)
- [Sunwise](sunwise_2026-12-08.json)
- [Justworks](justworks_2026-12-08.json)
- [Counter](counter_2026-12-08.json)


### Business・第24次（2026-12-08）

- [Meteomatics Weather](meteomatics-weather_2026-12-08.json)
- [Govly](govly_2026-12-08.json)
- [Dynamoi](dynamoi_2026-12-08.json)
- [Calendesk](calendesk_2026-12-08.json)
- [Qualisend](qualisend_2026-12-08.json)
- [Krewss BI](krewss-bi_2026-12-08.json)
- [Ribbon](ribbon_2026-12-08.json)
- [Omneky](omneky_2026-12-08.json)
- [Bynn](bynn_2026-12-08.json)
- [Tariff Code Compliance](tariff-code-compliance_2026-12-08.json)
- [Solibo Home](solibo-home_2026-12-08.json)
- [Enterpret](enterpret_2026-12-08.json)
- [Midlyr](midlyr_2026-12-08.json)
- [Alvamitra](alvamitra_2026-12-08.json)
- [Gateway Tariff Calculator](gateway-tariff-calculator_2026-12-08.json)
- [Meu Rastreio](meu-rastreio_2026-12-08.json)
- [Popl](popl_2026-12-08.json)
- [GLG](glg_2026-12-08.json)
- [New York LLC Publication](new-york-llc-publication_2026-12-08.json)


### Business・第25次（2026-12-08）

- [Chat Estelar](chat-estelar_2026-12-08.json)
- [enercity](enercity_2026-12-08.json)
- [SynPulse](synpulse_2026-12-08.json)
- [ecoExperten Energieausweis](ecoexperten-energieausweis_2026-12-08.json)
- [Appbot](appbot_2026-12-08.json)
- [Knottle](knottle_2026-12-08.json)
- [Qualyteam](qualyteam_2026-12-08.json)
- [marketingjobs.fyi](marketingjobs-fyi_2026-12-08.json)
- [Connhex](connhex_2026-12-08.json)
- [Simmie](simmie_2026-12-08.json)
- [WASK](wask_2026-12-08.json)
- [Velaris Basic](velaris-basic_2026-12-08.json)
- [Lumini](lumini_2026-12-08.json)
- [HomePins](homepins_2026-12-08.json)
- [Noah](noah_2026-12-08.json)
- [LegisGraph](legisgraph_2026-12-08.json)
- [Bionic Business Energy](bionic-business-energy_2026-12-08.json)
- [Pattern Intelligence](pattern-intelligence_2026-12-08.json)
- [Zeck](zeck_2026-12-08.json)
- [Ausschreibungsagenten.de](ausschreibungsagenten-de_2026-12-08.json)


### Business・第26次（2026-12-08）

- [Lightbringer](lightbringer_2026-12-08.json)
- [Ads by PaidSync.ai](paidsync_2026-12-08.json)
- [XAPP Analyst](xapp-analyst_2026-12-08.json)
- [Hyros](hyros_2026-12-08.json)
- [Whatalo](whatalo_2026-12-08.json)
- [ZINT](zint_2026-12-08.json)
- [Alta](alta-b2b-sales_2026-12-08.json)
- [LLM Pulse](llm-pulse_2026-12-08.json)
- [DATAHILL](datahill_2026-12-08.json)
- [BrightSite](brightsite_2026-12-08.json)
- [ClearPolicy](clearpolicy_2026-12-08.json)
- [SyncMe](syncme_2026-12-08.json)
- [Nombrio](nombrio_2026-12-08.json)
- [Spiffy](spiffy_2026-12-08.json)
- [Reacher](reacher_2026-12-08.json)
- [Cirra AI](cirra-ai_2026-12-08.json)
- [Dockflow](dockflow_2026-12-08.json)
- [inSitu Sales](insitu-sales_2026-12-08.json)
- [trumpet.app](trumpet-app_2026-12-08.json)
- [Mindola](mindola_2026-12-08.json)


### Business・第27次（2026-12-08）

- [SignalSumo](signalsumo_2026-12-08.json)
- [AIsa GTM](aisa-gtm_2026-12-08.json)
- [IQRush](iqrush_2026-12-08.json)
- [Clearskies](clearskies_2026-12-08.json)
- [AgentBuild](agentbuild_2026-12-08.json)
- [NexoRush](nexorush_2026-12-08.json)
- [Kinevo](kinevo_2026-12-08.json)
- [Teamspective](teamspective_2026-12-08.json)
- [WhatsApp Agent by WhatSync](whatsync-for-whatsapp_2026-12-08.json)
- [Didit](didit_2026-12-08.json)
- [Flexport](flexport_2026-12-08.json)
- [Famulor](famulor_2026-12-08.json)
- [Furgonetka](furgonetka_2026-12-08.json)
- [Trend Seeker](trend-seeker_2026-12-08.json)
- [DealMachine](dealmachine_2026-12-08.json)
- [POCKET CFO](pocket-cfo_2026-12-08.json)
- [Motive](motive_2026-12-08.json)
- [Beat Breeze](beat-breeze_2026-12-08.json)
- [Sextaris](sextaris_2026-12-08.json)


### Business・第28次（2026-12-08）

- [Asanify](asanify_2026-12-08.json)
- [VybeOS](vybeos_2026-12-08.json)
- [NovaSupplier](novasupplier_2026-12-08.json)
- [Datapublica](datapublica_2026-12-08.json)
- [Neria](neria_2026-12-08.json)
- [umbauter raum Immobilien](umbauter-raum-immobilien_2026-12-08.json)
- [Within](within_2026-12-08.json)
- [Audiense Insights](audiense-insights_2026-12-08.json)
- [Asbie](asbie_2026-12-08.json)
- [Stabile: Loyalty Rewards Agent](stabile-loyalty-rewards-agent_2026-12-08.json)
- [Baukosten-Cockpit](baukosten-cockpit_2026-12-08.json)
- [Jobs by Workable](jobs-by-workable_2026-12-08.json)
- [First FMCG](first-fmcg_2026-12-08.json)
- [Pazarus](pazarus_2026-12-08.json)
- [Breakcold](breakcold_2026-12-08.json)
- [Introw PRM](introw-prm_2026-12-08.json)
- [AIWEB Call](aiweb-call_2026-12-08.json)
- [Valuecase](valuecase_2026-12-08.json)
- [Yolando](yolando_2026-12-08.json)
- [Sellergoo](sellergoo_2026-12-08.json)


### Business・第29次（2026-12-08）

- [Nowlun Tracking](nowlun-tracking_2026-12-08.json)
- [Postify](postify_2026-12-08.json)
- [Rhythm Systems](rhythm-systems_2026-12-08.json)
- [Kong](kong_2026-12-08.json)
- [Litera](litera_2026-12-08.json)
- [Aivie](aivie_2026-12-08.json)
- [AutoRFP.ai (AU-Hosted)](autorfp-ai-au-hosted_2026-12-08.json)
- [Magnus](magnus_2026-12-08.json)
- [SORACOM Query](soracom-query_2026-12-08.json)
- [Semji](semji_2026-12-08.json)
- [SAMWAD](samwad_2026-12-08.json)
- [SourceFlag](sourceflag_2026-12-08.json)
- [AutoQuote3D](autoquote3d_2026-12-08.json)
- [Alaz](alaz_2026-12-08.json)
- [PrePilot Lite](prepilot-lite_2026-12-08.json)
- [LegisRatio](legisratio_2026-12-08.json)
- [AuntBird Practice Management](auntbird-practice-management_2026-12-08.json)
- [Prox](prox_2026-12-08.json)
- [Atlas](atlas-contract-agent_2026-12-08.json)
- [Peter Peters Immobilien](peter-peters-immobilien_2026-12-08.json)


### Business・第30次（2026-12-08）

- [Trainual](trainual_2026-12-08.json)
- [uniformchart](uniformchart_2026-12-08.json)
- [Advertising Mentor](advertising-mentor_2026-12-08.json)
- [Slipa](slipa_2026-12-08.json)
- [Easy BeeZy](easy-beezy_2026-12-08.json)
- [Pipecorn](pipecorn_2026-12-08.json)
- [Upfirst](upfirst_2026-12-08.json)
- [Laurel](laurel_2026-12-08.json)
- [Realis Immobilien](realis-immobilien_2026-12-08.json)
- [DroneBundle](dronebundle_2026-12-08.json)
- [Dillien VDR](dillien-vdr_2026-12-08.json)
- [Meistron](meistron_2026-12-08.json)
- [BencinaMCP](bencinamcp_2026-12-08.json)
- [Caretta](caretta_2026-12-08.json)
- [Checkin](checkin_2026-12-08.json)
- [SCOUT for Federal Contracting](scout-for-federal-contracting_2026-12-08.json)
- [IncorpFlow Copilot](incorpflow-copilot_2026-12-08.json)
- [Workleap AI](workleap-ai_2026-12-08.json)
- [Fonzi Talent](fonzi-talent_2026-12-08.json)
- [Automatika Connect](automatika-connect_2026-12-08.json)


### Business・第31次（2026-12-08）

- [Quilia](quilia_2026-12-08.json)
- [Threpoly](threpoly_2026-12-08.json)
- [Aira](aira_2026-12-08.json)
- [RD Station CRM](rd-station-crm_2026-12-08.json)
- [growthroles](growthroles_2026-12-08.json)
- [Brava](brava_2026-12-08.json)
- [Cryotos](cryotos_2026-12-08.json)
- [Conterminal Shipments](conterminal-shipments_2026-12-08.json)
- [MimikFlow](mimikflow_2026-12-08.json)
- [GadgetOS](gadgetos_2026-12-08.json)
- [Geo Content Engineering](geo-content-engineering_2026-12-08.json)
- [Faraday](faraday_2026-12-08.json)
- [LeadProof: Local Leads](leadproof-local-leads_2026-12-08.json)
- [Talentin AI](talentin-ai_2026-12-08.json)
- [Gemba](gemba_2026-12-08.json)
- [Events Match](events-match_2026-12-08.json)
- [Socializioz](socializioz_2026-12-08.json)
- [Lusha Talent Sourcing](lusha-talent-sourcing_2026-12-08.json)
- [Delivra](delivra_2026-12-08.json)


### Business・第32次（2026-12-08）

- [Skilcrew](skilcrew_2026-12-08.json)
- [Icebreaker](icebreaker_2026-12-08.json)
- [Plubox](plubox_2026-12-08.json)
- [Kostner Immobilien](kostner-immobilien_2026-12-08.json)
- [Arrayco Crew Hub](arrayco-crew-hub_2026-12-08.json)
- [Scoutee](scoutee_2026-12-08.json)
- [Convious](convious_2026-12-08.json)
- [Bidaya](bidaya_2026-12-08.json)
- [Supply FlowQC](supply-flowqc_2026-12-08.json)
- [Supovia helpdesk chat](supovia-helpdesk-chat_2026-12-08.json)
- [Apostra](apostra_2026-12-08.json)
- [Immopix](immopix_2026-12-08.json)
- [JuicyLucy Ads](juicylucy-ads_2026-12-08.json)
- [V7 Go (US)](v7-go-us_2026-12-08.json)
- [Trooth Network](trooth-network_2026-12-08.json)
- [Abacor](abacor_2026-12-08.json)


### B013 Business Chrome別採取・第1次（2026-12-08）

- [4Degrees - KSA](4degrees-ksa_2026-12-08.json)
- [ADECI](adeci_2026-12-08.json)
- [Candidate Time Extractor](candidate-time-extractor_2026-12-08.json)
- [VerticalResponse](verticalresponse_2026-12-08.json)
- [DiSCPROFiL](discprofil_2026-12-08.json)
- [Syntheia](syntheia_2026-12-08.json)
- [ChatFeatured](chatfeatured_2026-12-08.json)
- [VComply](vcomply_2026-12-08.json)
- [AdAgnt](adagnt_2026-12-08.json)
- [Local Falcon](local-falcon_2026-12-08.json)
- [Signal Pulse](signal-pulse_2026-12-08.json)
- [BetterMenu](bettermenu_2026-12-08.json)
- [FileAssist](fileassist_2026-12-08.json)
- [sedoriMAX](sedorimax_2026-12-08.json)
- [AIclicks](aiclicks_2026-12-08.json)
- [Recooty](recooty_2026-12-08.json)
- [EnskAI](enskai_2026-12-08.json)


### B013 Business Chrome別採取・第2次（2026-12-08）

- [Faida Load Check](faida-load-check_2026-12-08.json)
- [Asva AI](asva-ai_2026-12-08.json)
- [InsightSignal](insightsignal_2026-12-08.json)
- [Domain India](domain-india_2026-12-08.json)
- [OpenRegister](openregister_2026-12-08.json)
- [Cobot Coworking Software](cobot-coworking-software_2026-12-08.json)
- [SigParser](sigparser_2026-12-08.json)
- [AI Workflow Architect](ai-workflow-architect_2026-12-08.json)
- [Nuboo](nuboo_2026-12-08.json)
- [Dcipher Analytics](dcipher-analytics_2026-12-08.json)
- [Crayon](crayon_2026-12-08.json)
- [Zoie](zoie_2026-12-08.json)
- [Bag Finder](bag-finder_2026-12-08.json)
- [Comuro](comuro_2026-12-08.json)
- [Easy Trades](easy-trades_2026-12-08.json)
- [Crisphive](crisphive_2026-12-08.json)
- [Clootrack](clootrack_2026-12-08.json)


### B013 Business Chrome別採取・第3次（2026-12-08）

- [Remindlo](remindlo_2026-12-08.json)
- [Btoo](btoo_2026-12-08.json)
- [Beeline Workspace](beeline-workspace_2026-12-08.json)
- [Selfstorming](selfstorming_2026-12-08.json)
- [anVendor](anvendor_2026-12-08.json)
- [iwantmyname Domain Search](iwantmyname-domain-search_2026-12-08.json)
- [InsertChat - AI Receptionist](insertchat-ai-receptionist_2026-12-08.json)
- [iPify](ipify_2026-12-08.json)
- [Schedulala for Social Media](schedulala-for-social-media_2026-12-08.json)
- [Velio](velio_2026-12-08.json)
- [Razorpay ACE Marketplace](razorpay-ace-marketplace_2026-12-08.json)
- [Dorqa](dorqa_2026-12-08.json)
- [Squarespace](squarespace_2026-12-08.json)
- [SuperBooks](superbooks_2026-12-08.json)
- [HighLevel](highlevel_2026-12-08.json)
- [DocStudio](docstudio_2026-12-08.json)
- [NotFair Ads & SEO](notfair-ads-seo_2026-12-08.json)
- [Wingflow](wingflow_2026-12-08.json)
- [WHAT Shipping](what-shipping_2026-12-08.json)


### B013 Business Chrome別採取・第4次（2026-12-08）

- [Wilfie](wilfie_2026-12-08.json)
- [Settle](settle_2026-12-08.json)
- [Telon Erasure Triage](telon-erasure-triage_2026-12-08.json)
- [Boardy](boardy_2026-12-08.json)
- [NuSpark Client Workbench](nuspark-client-workbench_2026-12-08.json)
- [Basedash](basedash_2026-12-08.json)
- [FindAffiliates](findaffiliates_2026-12-08.json)
- [CreativeSign](creativesign_2026-12-08.json)
- [Goalie](goalie_2026-12-08.json)
- [GoNoGo](gonogo_2026-12-08.json)
- [SAMOS e-commerce](samos-e-commerce_2026-12-08.json)
- [Seller AutoBusiness: Fcommerce](seller-autobusiness-fcommerce_2026-12-08.json)
- [UK Sponsor — RegEvidenceHub](uk-sponsor-regevidencehub_2026-12-08.json)
- [CleanWhale Booking](cleanwhale-booking_2026-12-08.json)
- [PickFu](pickfu_2026-12-08.json)
- [LogMeIn Resolve](logmein-resolve_2026-12-08.json)
- [CreatorCloser IA](creatorcloser-ia_2026-12-08.json)
- [Drive Commerce Customizer](drive-commerce-customizer_2026-12-08.json)
- [The Prompting Company](the-prompting-company_2026-12-08.json)


### B013 Business Chrome別採取・第5次（2026-12-08）

- [Market AutoPilot](market-autopilot_2026-12-08.json)
- [ClauseAI](clauseai_2026-12-08.json)
- [NoMap Router](nomap-router_2026-12-08.json)
- [Tap](tap_2026-12-08.json)
- [UsageTap](usagetap_2026-12-08.json)
- [AgentData](agentdata_2026-12-08.json)
- [Folderly AI](folderly-ai_2026-12-08.json)
- [VauPrime](vauprime_2026-12-08.json)
- [Komashi](komashi_2026-12-08.json)
- [Sprizzy](sprizzy_2026-12-08.json)
- [GEO Prompts & Content Analysis](geo-prompts-content-analysis_2026-12-08.json)
- [FreightFA](freightfa_2026-12-08.json)
- [AdStellar](adstellar_2026-12-08.json)
- [CJdropshipping](cjdropshipping_2026-12-08.json)
- [OTTEngine](ottengine_2026-12-08.json)
- [erphome.pl](erphome-pl_2026-12-08.json)
- [Taliara](taliara_2026-12-08.json)
- [comethru](comethru_2026-12-08.json)
- [Naqlio AI](naqlio-ai_2026-12-08.json)
- [Social Growth Engineers](social-growth-engineers_2026-12-08.json)


### B013 Business Chrome別採取・第6次（2026-12-08）

- [Chasync](chasync_2026-12-08.json)
- [YouTube Shorts by 1Social](youtube-shorts-by-1social_2026-12-08.json)
- [More Good Reviews](more-good-reviews_2026-12-08.json)
- [Backlinksbeheer](backlinksbeheer_2026-12-08.json)
- [FRANSE](franse_2026-12-08.json)
- [QUESTIONSTAR](questionstar_2026-12-08.json)
- [Social Magnum](social-magnum_2026-12-08.json)
- [Alpenmarketing SEO-Audit](alpenmarketing-seo-audit_2026-12-08.json)
- [Hermes IA](hermes-ia_2026-12-08.json)
- [LexGO Jobs](lexgo-jobs_2026-12-08.json)
- [CRM do Jordão](crm-do-jord-o_2026-12-08.json)
- [IRIS AI](iris-ai_2026-12-08.json)
- [EasyJobs](easyjobs_2026-12-08.json)
- [Malgai](malgai_2026-12-08.json)
- [Phasio](phasio_2026-12-08.json)
- [allmanager](allmanager_2026-12-08.json)
- [G2X](g2x_2026-12-08.json)
- [Signal Six](signal-six_2026-12-08.json)
- [Velaris Intelligence](velaris-intelligence_2026-12-08.json)


### B013 Business Chrome別採取・第7次（2026-12-08）

- [Navo24 Container Tracking](navo24-container-tracking_2026-12-08.json)
- [AiLexLux Legal](ailexlux-legal_2026-12-08.json)
- [KORRHAUS Custom Grip Socks](korrhaus-custom-grip-socks_2026-12-08.json)
- [Brandefense](brandefense_2026-12-08.json)
- [Translead CRM](translead-crm_2026-12-08.json)
- [Fluix](fluix_2026-12-08.json)
- [Marketing Strategist - AI EHub](marketing-strategist-ai-ehub_2026-12-08.json)
- [RegEvidenceHub Waste](regevidencehub-waste_2026-12-08.json)
- [Firmenliste](firmenliste_2026-12-08.json)
- [Helen](helen_2026-12-08.json)
- [Wezoo](wezoo_2026-12-08.json)
- [Tickender](tickender_2026-12-08.json)
- [Daylily Catalog](daylily-catalog_2026-12-08.json)
- [AIOScan: AI Visibility Check](aioscan-ai-visibility-check_2026-12-08.json)
- [Price Calculator - AI EHub](price-calculator-ai-ehub_2026-12-08.json)
- [ZebLab Flow](zeblab-flow_2026-12-08.json)
- [Evercraft](evercraft_2026-12-08.json)
- [MyChatBot](mychatbot_2026-12-08.json)
- [Industry Insight - AI EHub](industry-insight-ai-ehub_2026-12-08.json)


### B013 Business Chrome別採取・第8次（2026-12-08）

- [Minz](minz_2026-12-08.json)
- [Instao - Marchés publics](instao-march-s-publics_2026-12-08.json)
- [CrossHero](crosshero_2026-12-08.json)
- [UK Taxi PHV — RegEvidenceHub](uk-taxi-phv-regevidencehub_2026-12-08.json)
- [Agent Ready Checker](agent-ready-checker_2026-12-08.json)
- [RightChoice Analysis Bot](rightchoice-analysis-bot_2026-12-08.json)
- [QualifyBase](qualifybase_2026-12-08.json)
- [Voyado Customer Engagement](voyado-customer-engagement_2026-12-08.json)
- [Hyperus](hyperus_2026-12-08.json)
- [Icelook](icelook_2026-12-08.json)
- [Rocketship: Get Customers](rocketship-get-customers_2026-12-08.json)
- [Mediainbox](mediainbox_2026-12-08.json)
- [SupChains](supchains_2026-12-08.json)
- [Hirevire](hirevire_2026-12-08.json)
- [Northvalley Intelligence](northvalley-intelligence_2026-12-08.json)
- [Resume & Credentials](resume-credentials_2026-12-08.json)
- [Vamos](vamos_2026-12-08.json)
- [Crono](crono_2026-12-08.json)
- [ZORT](zort_2026-12-08.json)
- [TOP Tender Operating Platform](top-tender-operating-platform_2026-12-08.json)


### B013 Business Chrome別採取・第9次（2026-12-08）

- [Vibe Prospecting Sourcing](vibe-prospecting-sourcing_2026-12-08.json)
- [Plain Freight](plain-freight_2026-12-08.json)
- [Website Analyzer: SEO & AEO](website-analyzer-seo-aeo_2026-12-08.json)
- [No BS PPC by Fiera](no-bs-ppc-by-fiera_2026-12-08.json)
- [Asyntai](asyntai_2026-12-08.json)
- [Bullwhip](bullwhip_2026-12-08.json)
- [Screen Pulse](screen-pulse_2026-12-08.json)
- [GrantCompass Canada](grantcompass-canada_2026-12-08.json)
- [Plan@Job](plan-job_2026-12-08.json)
- [CoworkingView](coworkingview_2026-12-08.json)
- [Cambridge China Bridge](cambridge-china-bridge_2026-12-08.json)
- [Facebook by 1Social](facebook-by-1social_2026-12-08.json)
- [Business Mentor - AI EHub](business-mentor-ai-ehub_2026-12-08.json)
- [Billwise Invoice Maker](billwise-invoice-maker_2026-12-08.json)
- [Add to CRM](add-to-crm_2026-12-08.json)
- [Pishe Website Check](pishe-website-check_2026-12-08.json)
- [Beevi](beevi_2026-12-08.json)
- [Financial Strategy - AI EHub](financial-strategy-ai-ehub_2026-12-08.json)
- [Startup Ideas - AI EHub](startup-ideas-ai-ehub_2026-12-08.json)
- [AI Agent & CRM by Ciarem](ciarem-ai_2026-12-08.json)


### B013 Business Chrome別採取・第10次（2026-12-08）

- [DeliveryKit](deliverykit_2026-12-08.json)
- [MY EPK](my-epk_2026-12-08.json)
- [LeadJourney](leadjourney_2026-12-08.json)
- [aplicANT](aplicant_2026-12-08.json)
- [Intelli](intelli_2026-12-08.json)
- [CheckpointGuard](checkpointguard_2026-12-08.json)
- [sellerfox](sellerfox_2026-12-08.json)
- [Cooperly](cooperly_2026-12-08.json)
- [Kreel](kreel_2026-12-08.json)
- [Google Analytics 4 (GA4) by W.](windsor-ai-google-analytics-4_2026-12-08.json)
- [Adrio](adrio_2026-12-08.json)
- [sherlock.sh](sherlock-sh_2026-12-08.json)
- [Gobrador](gobrador_2026-12-08.json)
- [Commerce 360](commerce-360_2026-12-08.json)
- [Rotawise Shift Scheduler](rotawise-shift-scheduler_2026-12-08.json)
- [Remotive - Remote Jobs Search](remotive-remote-jobs-search_2026-12-08.json)
- [Agentplace](agentplace_2026-12-08.json)
- [Crisopa](crisopa_2026-12-08.json)
- [Doctor Compliance](doctor-compliance_2026-12-08.json)
- [Dripshipper](dripshipper_2026-12-08.json)


### エンタメ別採取Chrome・保留再確認（2026-12-08）

- [SoundBreak](soundbreak_2026-12-08.json)


### 名簿側の画像候補・再確認（2026-12-08）

- [Publora](publora_2026-12-08.json)
- [Telegram by Telepath](telepath-telegram-connector_2026-12-08.json)
- [PlaybookUX](playbookux_2026-12-08.json)
- [flow - AI Collaboration tool](flow-ai-collaboration-tool_2026-12-08.json)
- [Kepler](kepler_2026-12-08.json)
- [Mailbox MCP](mailbox-mcp_2026-12-08.json)
- [Inline](inline_2026-12-08.json)
- [Meshy](meshy_2026-12-08.json)
- [YouArt](youart_2026-12-08.json)
- [Designer](designer_2026-12-08.json)
- [Zovo Family Tree](zovo-family-tree_2026-12-08.json)
- [Sound Effects](sound-effects_2026-12-08.json)


### 通信・名簿保留候補の再確認 第1次（2026-12-08）

- [AI Roleplay Chat Simulator](ai-roleplay-chat-simulator_2026-12-08.json)
- [NoPressure](nopressure_2026-12-08.json)
- [TG Finder](tg-finder_2026-12-08.json)
- [Never Boring AI](never-boring-ai_2026-12-08.json)
- [UNIFIELD](unifield_2026-12-08.json)
- [Balsio](balsio_2026-12-08.json)
- [camelBots](camelbots_2026-12-08.json)
- [mailmcp](mailmcp_2026-12-08.json)
- [Kreatoai](kreatoai_2026-12-08.json)
- [Enlazá para WhatsApp Business](enlaza-para-whatsapp-business_2026-12-08.json)
- [LinkedIn by SuperLinkin](superlinkin-for-linkedin_2026-12-08.json)
- [Webex](webex_2026-12-08.json)
- [SuperMe Network](superme-network_2026-12-08.json)
- [MatchMyCrew.com](matchmycrew-com_2026-12-08.json)
- [ChatRook](chatrook_2026-12-08.json)
- [SealGate Beeper](sealgate-beeper_2026-12-08.json)
- [Kadenzo](kadenzo_2026-12-08.json)
- [Lovekept Obituaries](lovekept-obituaries_2026-12-08.json)


### 通信・名簿保留候補の再確認 第2次（2026-12-08）

- [Meeting Follow-Up Assistant](meeting-follow-up-assistant_2026-12-08.json)
- [DIGG.IA: Revisão de Textos](digg-ia-revisao-de-textos_2026-12-08.json)
- [DialAgent](dialagent_2026-12-08.json)
- [OsmO AI Phone Calls](osmo_2026-12-08.json)
- [Penround Group Cards](penround-group-cards_2026-12-08.json)
- [Mailows](mailows_2026-12-08.json)
- [Openline](openline_2026-12-08.json)
- [Floada Answer](floada-answer_2026-12-08.json)
- [Cerber](cerber_2026-12-08.json)
- [Filament](filament_2026-12-08.json)
- [Send & Retain Emails](send-retain-emails_2026-12-08.json)
- [BeyondSky Post](beyondsky-post_2026-12-08.json)
- [Slashy](slashy_2026-12-08.json)
- [Pluggzy](pluggzy_2026-12-08.json)
- [Banger](banger_2026-12-08.json)
- [Fax Anything](fax-anything_2026-12-08.json)
- [SecureSMTP](securesmtp_2026-12-08.json)
- [Real News | Redação e SEO](real-news-redacao-e-seo_2026-12-08.json)


### 通信・名簿保留候補の再確認 第3次（2026-12-08）

- [ClimbX](climbx_2026-12-08.json)
- [TalkTool](talktool_2026-12-08.json)
- [Masheev](masheev_2026-12-08.json)
- [Church Videos](church-videos_2026-12-08.json)
- [HueChat](huechat_2026-12-08.json)


### 健康・画像の判読保留再確認（2026-12-09）

- [今天训练](jintian-xunlian_2026-12-09.json)
- [さぽマル](sapomaru_2026-12-09.json)

### 健康・名簿保留の公式カード再確認（2026-12-09）

- [freddy health](freddy-health_2026-12-09.json)
- [Pacing: Run Coach & Tracker](pacing-run-coach-tracker_2026-12-09.json)
- [MoveMate: Gym Workout Tracker](movemate-gym-workout-tracker_2026-12-09.json)
- [Sleep Cycle](sleep-cycle_2026-12-09.json)

### 健康・名簿保留の公式カード再確認 第2次（2026-12-09）

- [Sweat & Tonic](sweat-tonic_2026-12-09.json)
- [Vertical](vertical_2026-12-09.json)
- [TRAINEDBY](trainedby_2026-12-09.json)
- [StrengthLog](strengthlog_2026-12-09.json)

### 健康・名簿保留の再確認 第3次（2026-12-09）

- [GLHF: GymLog, Health & Fitness](glhf-gymlog-health-fitness_2026-12-09.json)
- [PaceKeeper AI](pacekeeper-ai_2026-12-09.json)
- [Simple Muscle: Workout Planner](simple-muscle-workout-planner_2026-12-09.json)
- [WODone](wodone_2026-12-09.json)

### 健康・名簿保留の再確認 第4次（2026-12-09）

- [84asana](84asana_2026-12-09.json)
- [All My Affirmations](all-my-affirmations_2026-12-09.json)
- [Miracle Of Mind](miracle-of-mind_2026-12-09.json)
- [Trash Panda - Food Scanner](trash-panda-food-scanner_2026-12-09.json)

### 健康・名簿保留の再確認 第5次（2026-12-09）

- [STREEQ](streeq_2026-12-09.json)
- [Joti](joti_2026-12-09.json)
- [Do Workout](do-workout_2026-12-09.json)
- [Volm](volm_2026-12-09.json)

### 金融・画像の判読保留再確認（2026-12-09）

- [PortfolIQ](portfoliq_2026-12-09.json)
- [ObligacjeIO](obligacjeio_2026-12-09.json)

### 金融・名簿保留の再確認 第1次（2026-12-09）

- [Pocket Ledger Expense Tracker](pocket-ledger-expense-tracker_2026-12-09.json)
- [FinancialFilings](financialfilings_2026-12-09.json)
- [Fakturoid](fakturoid_2026-12-09.json)
- [GoCardless](gocardless_2026-12-09.json)

### 金融・名簿保留の再確認 第2次（2026-12-09）

- [QBO Connector by Meridian](qbo-connector-by-meridian_2026-12-09.json)
- [MetricDuck](metricduck_2026-12-09.json)
- [Crunchbase](crunchbase_2026-12-09.json)
- [Simply Family Budget](simply-family-budget_2026-12-09.json)

### 金融・名簿保留の再確認 第3次（2026-12-09）

- [Rillet](rillet_2026-12-09.json)
- [Tallyproof Statement Converter](tallyproof-statement-converter_2026-12-09.json)
- [InvoiceVista Invoice Maker](invoicevista-invoice-maker_2026-12-09.json)
- [Stratify](stratify_2026-12-09.json)

### 金融・名簿保留の再確認 第4次（2026-12-09）

- [facturillo](facturillo_2026-12-09.json)
- [LedgerLens](ledgerlens_2026-12-09.json)
- [KiasuMiles](kiasumiles_2026-12-09.json)
- [Pace for ChatGPT](pace-for-chatgpt_2026-12-09.json)

### 金融・名簿保留の再確認 第5次（2026-12-09）

- [Token Terminal](token-terminal_2026-12-09.json)
- [Financial Summarizer Pro](financial-summarizer-pro_2026-12-09.json)
- [Clear Energy Facts](clear-energy-facts_2026-12-09.json)
- [PointBagel](pointbagel_2026-12-09.json)

### 金融・名簿保留の再確認 第6次（2026-12-09）

- [Borderless Budget](borderless-budget_2026-12-09.json)
- [AccountsOS](accountsos_2026-12-09.json)
- [e-invoices.it](e-invoices-it_2026-12-09.json)
- [InvoiceIQ by Analytos Labs](invoiceiq-by-analytos-labs_2026-12-09.json)

### 金融・名簿保留の再確認 第7次（2026-12-09）

- [Manulife®](manulife_2026-12-09.json)
- [Bank Statement Conversion](bank-statement-conversion_2026-12-09.json)
- [Belgian Annual Accounts](belgian-annual-accounts_2026-12-09.json)
- [LeaseLine Rent Ledger](leaseline-rent-ledger_2026-12-09.json)

### 旅行・保留の再確認 第1次（2026-12-09）

- [BreckenWander Travel](breckenwander-travel_2026-12-09.json)
- [trivago](trivago_2026-12-09.json)
- [TABLEALL](tableall_2026-12-09.json)

### 旅行・保留の再確認 第2次（2026-12-09）

- [Paytm Travel](paytm-travel_2026-12-09.json)
- [Meow Map](meow-map_2026-12-09.json)
- [Jumpseat](jumpseat_2026-12-09.json)
- [Reagent Travel](reagent-travel_2026-12-09.json)
- [Sunny Cars](sunny-cars_2026-12-09.json)

### 旅行・保留の再確認 第3次（2026-12-09）

- [EVT Hotels & Resorts](evt-hotels-resorts_2026-12-09.json)
- [Avi-Go Aviation Intelligence](avi-go-aviation-intelligence_2026-12-09.json)
- [Easybook](easybook_2026-12-09.json)
- [TravelSwitch](travelswitch_2026-12-09.json)
- [Powly](powly_2026-12-09.json)

### 旅行・保留の再確認 第4次（2026-12-09）

- [Holiday Autos](holiday-autos_2026-12-09.json)
- [The Peninsula](the-peninsula_2026-12-09.json)
- [HopeGoo](hopegoo_2026-12-09.json)
- [StayVisible](stayvisible_2026-12-09.json)
- [Instafan](instafan_2026-12-09.json)
- [Bangkok Got Me](bangkok-got-me_2026-12-09.json)
- [Flightcat](flightcat_2026-12-09.json)
- [DoYouSpain](doyouspain_2026-12-09.json)
- [Mitsis Hotels](mitsis-hotels_2026-12-09.json)

### 旅行・保留の再確認 第5次（2026-12-09）

- [Michi - Travel App](michi-travel-app_2026-12-09.json)
- [Carhopp](carhopp_2026-12-09.json)
- [eSIMFOX](esimfox_2026-12-09.json)
- [One Step Travel](one-step-travel_2026-12-09.json)
- [Secret World — Hidden Gems](secret-world-hidden-gems_2026-12-09.json)
- [TripPocket](trippocket_2026-12-09.json)
- [MTX Connect: eSIM + Travel SIM](mtx-connect-esim-travel-sim_2026-12-09.json)
- [KoalasTrip Excursions & Trips](koalastrip-excursions-trips_2026-12-09.json)
- [SoloWay — Bus Tickets](soloway-bus-tickets_2026-12-09.json)

### 旅行・保留の再確認 第6次（2026-12-09）

- [Meeters](meeters_2026-12-09.json)
- [Porcel hotels](porcel-hotels_2026-12-09.json)
- [ChillMaps: NA Drink Finder](chillmaps-na-drink-finder_2026-12-09.json)
- [Verne](verne_2026-12-09.json)
- [How is my trip?](how-is-my-trip_2026-12-09.json)
- [Fly Travel Albania](fly-travel-albania_2026-12-09.json)
- [LINEAR Magazine](linear-magazine_2026-12-09.json)
- [Jettly](jettly_2026-12-09.json)

### 旅行・保留の再確認 第7次（2026-12-09）

- [Vize Rehberim](vize-rehberim_2026-12-09.json)
- [Mercury Jets](mercury-jets_2026-12-09.json)
- [James Villas](james-villas_2026-12-09.json)
- [Musafir.com: Visa & Travel](musafir-com-visa-travel_2026-12-09.json)
- [pickthehotel](pickthehotel_2026-12-09.json)
- [Nieves Alaska Relocation](nieves-alaska-relocation_2026-12-09.json)
- [Mimo](mimo-power-bank_2026-12-09.json)
- [Pilot](pilot-hotel-search_2026-12-09.json)
- [Plan Your Trip](plan-your-trip_2026-12-09.json)

### 旅行・保留の再確認 第8次（2026-12-09）

- [Over The Planet](over-the-planet_2026-12-09.json)
- [COooL](coool_2026-12-09.json)
- [Goldsainte Hotels](goldsainte-hotels_2026-12-09.json)
- [Tixxly](tixxly_2026-12-09.json)
- [Atlas Planner](atlas-planner_2026-12-09.json)
- [Aisle](aisle-wedding_2026-12-09.json)
- [FlightCompensations.com](flightcompensations-com_2026-12-09.json)
- [Sail](sail-transport_2026-12-09.json)
- [Vegas Guide](vegas-guide_2026-12-09.json)

### 旅行・保留の再確認 第9次（2026-12-09）

- [Travel Vibes: Trip Itineraries](travel-vibes-trip-itineraries_2026-12-09.json)
- [TRIP PLANNER Travel Itinerary](trip-planner-travel-itinerary_2026-12-09.json)
- [FLIGHTS Trip & Travel Routes](flights-trip-travel-routes_2026-12-09.json)
- [AI Trip Planner](ai-trip-planner-map-maker_2026-12-09.json)
- [TRAIL Hike Planner & Camping](trail-hike-planner-camping_2026-12-09.json)
- [OPEN - what is open right now](open-what-is-open-right-now_2026-12-09.json)
- [HOTELS Trip & Travel Stays](hotels-trip-travel-stays_2026-12-09.json)
- [Trip Planner](trip-planner-fasih_2026-12-09.json)

### 学習・調査の保留再確認 第1次（2026-12-09）

- [AI4F Japanese Study](ai4f-japanese-study_2026-12-09.json)
- [StudyArena](studyarena_2026-12-09.json)
- [Readplace](readplace_2026-12-09.json)
- [Sweden Driving Theory](sweden-driving-theory_2026-12-09.json)
- [Fiveable for AP Teachers](fiveable-for-ap-teachers_2026-12-09.json)
- [GridSmith Puzzle Maker](gridsmith-puzzle-maker_2026-12-09.json)
- [HitJam Piano](hitjam-piano_2026-12-09.json)
- [Five-Minute Math](five-minute-math_2026-12-09.json)
- [Penline Handwriting Sheets](penline-handwriting-sheets_2026-12-09.json)

### 学習・調査の保留再確認 第2次（2026-12-09）

- [Language Trainer by Mintverb](language-trainer-mintverb_2026-12-09.json)
- [Talmud Scroller](talmud-scroller_2026-12-09.json)
- [QLASE](qlase_2026-12-09.json)
- [HLP Thesis Review](hlp-thesis-review_2026-12-09.json)
- [Mynawoo: Mystery Language Game](mynawoo-mystery-language-game_2026-12-09.json)
- [Easy English in Action](easy-english-in-action_2026-12-09.json)
- [Mentora E-Math Resources](mentora-e-math-resources_2026-12-09.json)
- [DSTI School of Engineering](dsti-school-of-engineering_2026-12-09.json)
- [OxbridgeAI TMUA and ESAT](oxbridgeai-tmua-esat_2026-12-09.json)

### 学習・調査の保留再確認 第3次（2026-12-09）

- [PlyMove](plymove_2026-12-09.json)
- [Analyse des apprenants](analyse-des-apprenants_2026-12-09.json)
- [Plans de leçon](plans-de-lecon_2026-12-09.json)
- [blablabla: Learn Lines & Tape](blablabla-learn-lines-tape_2026-12-09.json)
- [EYA — Enhance Your Ability](eya-enhance-your-ability_2026-12-09.json)
- [Tardis World History](tardis-world-history_2026-12-09.json)
- [Study Plan Builder](study-plan-builder_2026-12-09.json)
- [Card.ai](card-ai_2026-12-09.json)
- [AristAI Thinker](aristai-thinker_2026-12-09.json)
- [Endless U](endless-u_2026-12-09.json)
- [Gradics](gradics_2026-12-09.json)
- [Learn...Wow! AI Library](learn-wow-ai-library_2026-12-09.json)

### 学習・調査の保留再確認 第4次（2026-12-09）

- [CL for Desmos & Amplify](cl-for-desmos-amplify_2026-12-09.json)
- [Wonder AI Filmmaking](wonder-ai-filmmaking_2026-12-09.json)
- [WhitelistVideo](whitelistvideo_2026-12-09.json)
- [Voidly Atlas](voidly-atlas_2026-12-09.json)
- [Thoven](thoven_2026-12-09.json)
- [Sanctum Reflections](sanctum-reflections_2026-12-09.json)
- [Sander Saar Videos](sander-saar-videos_2026-12-09.json)
- [EN Training](en-training_2026-12-09.json)
- [Informática 2000 | Novedades](informatica-2000-novedades_2026-12-09.json)
- [JusticeNow Library](justicenow-library_2026-12-09.json)
- [Delulus Director](delulus-director_2026-12-09.json)

### 学習・調査の保留再確認 第5次（2026-12-09）

- [İsveç Ehliyet](isvec-ehliyet_2026-12-09.json)
- [Derive](derive-notes_2026-12-09.json)
- [Zakros AI Corpus Engine](zakros-ai-corpus-engine_2026-12-09.json)
- [USAFacts Spending Explorer](usafacts-spending-explorer_2026-12-09.json)
- [Juriv'IA](jurivia_2026-12-09.json)
- [Schedule of Reductions (SOR)](schedule-of-reductions-sor_2026-12-09.json)
- [CAST Record](cast-record_2026-12-09.json)
- [Luma Assist](luma-assist_2026-12-09.json)
- [Mütalaa: Hukuk, Vergi, İçtihat](mutalaa-hukuk-vergi-ictihat_2026-12-09.json)
- [Kiểm định trùng lặp NCKH](kiem-dinh-trung-lap-nckh_2026-12-09.json)

### 学習・調査の保留再確認 第6次（2026-12-09）

- [Lietuvos teisės aktai](lietuvos-teises-aktai_2026-12-09.json)
- [WordAI](wordai-awesome-bears_2026-12-09.json)
- [Nisaa](nisaa_2026-12-09.json)
- [RegAI Legal (Taiwan)](regai-legal-taiwan_2026-12-09.json)
- [DIGG.IA: Jurídico TCU](digg-ia-juridico-tcu_2026-12-09.json)

### 学習・調査の保留再確認 第7次（2026-12-09）

- [AI Expert for 3DCP](ai-expert-for-3dcp_2026-12-09.json)
- [INSPIRe AI Sales Coach](inspire-ai-sales-coach_2026-12-09.json)
- [Research Extractor](research-extractor_2026-12-09.json)

### 金融の保留再確認 第8次（2026-12-09）

- [Bill Splitter](bill-splitter_2026-12-09.json)
- [RateZip Deposit/Mortgage Rates](ratezip-deposit-mortgage-rates_2026-12-09.json)
- [Billabex](billabex_2026-12-09.json)
- [Klardaten DATEV-Connector](klardaten-datev-connector_2026-12-09.json)
- [Mamble Calculators](mamble-calculators_2026-12-09.json)
- [XE Currency Converter](xe-currency-converter_2026-12-09.json)
- [Portfolio Dividend Tracker](portfolio-dividend-tracker_2026-12-09.json)
- [Elecz - Electricity Prices](elecz-electricity-prices_2026-12-09.json)
- [Cactus: Real Estate Analysis](cactus-real-estate-analysis_2026-12-09.json)
- [RateAPI](rateapi_2026-12-09.json)
- [Mashvisor](mashvisor_2026-12-09.json)
- [Whisper Money](whisper-money_2026-12-09.json)
- [Irish Tax Hub](irish-tax-hub_2026-12-09.json)

### 金融の保留再確認 第9次（2026-12-09）

- [Halkbank](halkbank_2026-12-09.json)
- [Finhay](finhay_2026-12-09.json)
- [Cashfree](cashfree_2026-12-09.json)
- [Mansa African Markets](mansa-african-markets_2026-12-09.json)
- [LunarCrush](lunarcrush_2026-12-09.json)
- [Equibles](equibles_2026-12-09.json)
- [Plymouth Rock Home Assurance](plymouth-rock-home-assurance_2026-12-09.json)
- [Midpoint Card Prices](midpoint-card-prices_2026-12-09.json)
- [BizCover AU](bizcover-au_2026-12-09.json)
- [Dr. Klein](dr-klein_2026-12-09.json)
- [RemitCheap](remitcheap_2026-12-09.json)
- [HelpDol](helpdol_2026-12-09.json)
- [Octus](octus_2026-12-09.json)
- [Multiples.vc](multiples-vc_2026-12-09.json)

### 金融の保留再確認 第10次（2026-12-09）

- [SecureLend](securelend_2026-12-09.json)
- [FinPilot](finpilot_2026-12-09.json)
- [Tally Markets](tally-markets_2026-12-09.json)
- [MutuiOnline.it](mutuionline-it_2026-12-09.json)
- [Wealthfront](wealthfront_2026-12-09.json)
- [Nogogo AI](nogogo-ai_2026-12-09.json)
- [Fahali](fahali_2026-12-09.json)
- [Nansen](nansen_2026-12-09.json)
- [Finmagine](finmagine_2026-12-09.json)
- [Addy AI](addy-ai_2026-12-09.json)

### 金融の保留再確認 第11次（2026-12-09）

- [Bankrate](bankrate_2026-12-09.json)
- [Pine Labs Payment Assistant](pine-labs-payment-assistant_2026-12-09.json)
- [Lassie](lassie_2026-12-09.json)
- [InsurConnect](insurconnect_2026-12-09.json)
- [PGicover](pgicover_2026-12-09.json)
- [ClearCash](clearcash_2026-12-09.json)
- [WalleK](wallek_2026-12-09.json)
- [Bajaj Broking](bajaj-broking_2026-12-09.json)
- [OakbrookOne](oakbrookone_2026-12-09.json)
- [SkyWatch.ai](skywatch-ai_2026-12-09.json)

### 金融の保留再確認 第12次（2026-12-09）

- [PortfolioFit](portfoliofit_2026-12-09.json)
- [Ambak Loan Offers](ambak-loan-offers_2026-12-09.json)
- [Antevo Executive Brief](antevo-executive-brief_2026-12-09.json)
- [Obolus](obolus_2026-12-09.json)
- [Noweir Market Data](noweir-market-data_2026-12-09.json)
- [FactIQ](factiq_2026-12-09.json)
- [StackerScan](stackerscan_2026-12-09.json)
- [Lexfi](lexfi_2026-12-09.json)
- [Nella Finance AI](nella-finance-ai_2026-12-09.json)
- [WealthCheck Financial Planner](wealthcheck-financial-planner_2026-12-09.json)
- [AlphaStocks](alphastocks_2026-12-09.json)

### 金融の保留再確認 第13次（2026-12-09）

- [In Practise](in-practise_2026-12-09.json)
- [Pretto](pretto_2026-12-09.json)
- [MSCI Connector](msci-connector_2026-12-09.json)
- [Investra](investra_2026-12-09.json)
- [Datassist Net Brut Hesaplama](datassist-net-brut-hesaplama_2026-12-09.json)
- [esure](esure_2026-12-09.json)
- [Lightsplit](lightsplit_2026-12-09.json)
- [SplitEasy](spliteasy_2026-12-09.json)
- [CaixaBank](caixabank_2026-12-09.json)
- [Mortgage Industry Regulations](mortgage-industry-regulations_2026-12-09.json)
- [Retirement Lab](retirement-lab_2026-12-09.json)
- [Pocket Runway](pocket-runway_2026-12-09.json)

### 金融の保留再確認 第14次（2026-12-09）

- [BankPilot](bankpilot_2026-12-09.json)
- [Canary Data](canary-data_2026-12-09.json)
- [Finara Personal Finance](finara-personal-finance_2026-12-09.json)
- [PublicAML](publicaml_2026-12-09.json)
- [Gemral Edge](gemral-edge_2026-12-09.json)
- [FindBroadband](findbroadband_2026-12-09.json)
- [Fin3000](fin3000_2026-12-09.json)
- [TableWealth](tablewealth_2026-12-09.json)
- [Morningstar Credit Analytics](morningstar-credit-analytics_2026-12-09.json)
- [Mizan](mizan_2026-12-09.json)

### 金融の保留再確認 第15次（2026-12-09）

- [Tapusor](tapusor_2026-12-09.json)
- [Alvore Finance](alvore-finance_2026-12-09.json)
- [finerd](finerd_2026-12-09.json)
- [Ornn Data](ornn-data_2026-12-09.json)
- [PANDA Tierversicherung](panda-tierversicherung_2026-12-09.json)
- [Find My Money](find-my-money_2026-12-09.json)
- [Embat](embat_2026-12-09.json)
- [Kintsugi AI](kintsugi-ai_2026-12-09.json)
- [IndicadoresChilenos](indicadoreschilenos_2026-12-09.json)
- [TrackMyStack](trackmystack_2026-12-09.json)
- [StockLens](stocklens_2026-12-09.json)
- [TraderSpy](traderspy_2026-12-09.json)

### 金融の保留再確認 第16次（2026-12-09）

- [Amortiza Loan Planner](amortiza-loan-planner_2026-12-09.json)
- [Caribooks](caribooks_2026-12-09.json)
- [Donorbox](donorbox_2026-12-09.json)
- [UAE Gratuity Calculator](uae-gratuity-calculator_2026-12-09.json)
- [BestRemit](bestremit_2026-12-09.json)
- [Monee Mate](monee-mate_2026-12-09.json)
- [AI Expense](ai-expense_2026-12-09.json)
- [Netwise Paycheck Calculator](netwise-paycheck-calculator_2026-12-09.json)
- [DSCR Loan Calculator](dscr-loan-calculator_2026-12-09.json)
- [Daffy](daffy_2026-12-09.json)
- [Odometry Mileage Log](odometry-mileage-log_2026-12-09.json)
- [QuarterWise 1099 Tax Planner](quarterwise-1099-tax-planner_2026-12-09.json)
- [SimsaSplit](simsasplit_2026-12-09.json)

### 金融の保留再確認 第17次（2026-12-09）

- [MonitorBankRates](monitorbankrates_2026-12-09.json)
- [The Kingdom Bank](the-kingdom-bank_2026-12-09.json)
- [Suitoly](suitoly_2026-12-09.json)
- [Finanse.app](finanse-app_2026-12-09.json)
- [Kova](kova_2026-12-09.json)
- [Theia Insights](theia-insights_2026-12-09.json)
- [Menz Finance](menz-finance_2026-12-09.json)
- [Thrifle](thrifle_2026-12-09.json)
- [HourProof](hourproof_2026-12-09.json)
- [Lendflow](lendflow_2026-12-09.json)
- [Wefunder](wefunder_2026-12-09.json)
- [ABG Market Data](abg-market-data_2026-12-09.json)

### 金融の保留再確認 第18次（2026-12-09）

- [Harmonic (new)](harmonic-new_2026-12-09.json)
- [SPACInsider](spacinsider_2026-12-09.json)
- [Revelata deepKPI](revelata-deepkpi_2026-12-09.json)
- [The Coin Daily](the-coin-daily_2026-12-09.json)
- [EarningsWatcher](earningswatcher_2026-12-09.json)
- [Mirabello Immigration](mirabello-immigration_2026-12-09.json)
- [Dineo](dineo_2026-12-09.json)
- [Public](public_2026-12-09.json)
- [Comparador de seguros BuenaIA](comparador-de-seguros-buenaia_2026-12-09.json)
- [ZeniFlow](zeniflow_2026-12-09.json)
- [MosoFin](mosofin_2026-12-09.json)
- [Wealth Tracker](wealth-tracker_2026-12-09.json)

### 金融の保留再確認 第19次（2026-12-09）

- [Distilla Investment Research](distilla-investment-research_2026-12-09.json)
- [OnePro AI](onepro-ai_2026-12-09.json)
- [SAHMK](sahmk_2026-12-09.json)
- [FX Hedge](fx-hedge_2026-12-09.json)
- [FinLens](finlens_2026-12-09.json)
- [Options Analysis Suite](options-analysis-suite_2026-12-09.json)
- [Moody's Growth and Strategy](moodys-growth-and-strategy_2026-12-09.json)
- [Bullflow](bullflow_2026-12-09.json)
- [ALPHAPORT.AI](alphaport-ai_2026-12-09.json)
- [Bull AI](bull-ai_2026-12-09.json)
- [Spera](spera_2026-12-09.json)

### 健康・運動の保留再確認 第6次（2026-12-09）

- [IntervalCoach](intervalcoach_2026-12-09.json)
- [Nolio](nolio_2026-12-09.json)
- [trainedby.ai](trainedby-ai_2026-12-09.json)
- [gFit Home Workouts](gfit-home-workouts_2026-12-09.json)
- [Foodzilla](foodzilla_2026-12-09.json)
- [Fitcore Race Training](fitcore-race-training_2026-12-09.json)
- [Zone2AI](zone2ai_2026-12-09.json)
- [UltraFit360](ultrafit360_2026-12-09.json)
- [Wall Pilates Workouts at Home](wall-pilates-workouts-at-home_2026-12-09.json)
- [Joy2Move Home Exercise Library](joy2move-home-exercise-library_2026-12-09.json)
- [PB-Runner Running Coach](pb-runner-running-coach_2026-12-09.json)

### 健康・運動の保留再確認 第7次（2026-12-09）

- [Flow State](flow-state_2026-12-09.json)
- [Cal Plus](cal-plus_2026-12-09.json)
- [Face Yoga](face-yoga_2026-12-09.json)
- [TrueCal](truecal-calorie-tracker_2026-12-09.json)
- [MyFitnessCoach](myfitnesscoach_2026-12-09.json)
- [00Food](00food_2026-12-09.json)
- [Boulie](boulie_2026-12-09.json)
- [SafeForm](safeform_2026-12-09.json)
- [BurnWeek](burnweek_2026-12-09.json)
- [Sphere Calorie Tracker](sphere-calorie-tracker_2026-12-09.json)
- [Nexus: Calories & Workouts](nexus-calories-workouts_2026-12-09.json)
- [What Did I Eat](what-did-i-eat_2026-12-09.json)

### 健康・運動の保留再確認 第8次（2026-12-09）

- [Zelta Steps to Calories](zelta-steps-to-calories_2026-12-09.json)
- [Zelta Protein Per Day](zelta-protein-per-day_2026-12-09.json)
- [Zelta Daily Calorie Target](zelta-daily-calorie-target_2026-12-09.json)
- [Zelta BMI for Indians](zelta-bmi-for-indians_2026-12-09.json)
- [DailyFuel](dailyfuel_2026-12-09.json)
- [Lightweight](lightweight_2026-12-09.json)
- [Diet Mate - Nutritional Memory](diet-mate-nutritional-memory_2026-12-09.json)
- [Eating Buddy](eating-buddy_2026-12-09.json)
- [AI Calorie Counter by BodyPal](ai-calorie-counter-by-bodypal_2026-12-09.json)
- [metri: Calorie & Macro Tracker](metri-calorie-macro-tracker_2026-12-09.json)
- [BurnFat — Calorie Tracker](burnfat-calorie-tracker_2026-12-09.json)
- [ATHLO](athlo_2026-12-09.json)
- [PAWFECT | PUPPY YOGA](pawfect-puppy-yoga_2026-12-09.json)

### 健康・運動の保留再確認 第9次（2026-12-09）

- [amp](amp_2026-12-09.json)
- [Kalori: Chat Nutrition Tracker](kalori-chat-nutrition-tracker_2026-12-09.json)
- [NAFA](nafa_2026-12-09.json)
- [Ehsebha](ehsebha_2026-12-09.json)
- [Fuel](fuel_2026-12-09.json)
- [Transition](transition_2026-12-09.json)
- [ARVO](arvo_2026-12-09.json)
- [P.R.O.](p-r-o_2026-12-09.json)
- [Let's Workout](lets-workout_2026-12-09.json)
- [Olympic Weightlifting Builder](olympic-weightlifting-builder_2026-12-09.json)

### 健康・運動の保留再確認 第10次（2026-12-09）

- [Performance Pathway](performance-pathway_2026-12-09.json)
- [Bella Noor Skin Concierge](bella-noor-skin-concierge_2026-12-09.json)
- [DREAMHALL](dreamhall_2026-12-09.json)
- [Ovari](ovari_2026-12-09.json)
- [One More Day](one-more-day_2026-12-09.json)
- [NDIS Provider Review Directory](ndis-provider-review-directory_2026-12-09.json)
- [Achieve Harmony](achieve-harmony_2026-12-09.json)
- [Health Memory](health-memory_2026-12-09.json)
- [NutriSave](nutrisave_2026-12-09.json)
- [Turkey Dental Treatment Prices](turkey-dental-treatment-prices_2026-12-09.json)

### クリエイティブの既存詳細追補 第1次（2026-12-09）

- [公式掲載の再照合12件](../roster_audits/creative_existing_detail_recheck_1_2026-12-09.json)：既存詳細を維持したまま現行版と利用条件を追補。

### クリエイティブの同一掲載ID追補 第2次（2026-12-09）

- [同一IDを指す既存記録の再照合12位置](../roster_audits/creative_same_id_recheck_2_2026-12-09.json)：既存資料24件を維持。

### クリエイティブの同名別ID追補 第3次（2026-12-09）

- [同名候補の比較9名称](../roster_audits/creative_distinct_id_recheck_3_2026-12-09.json)：21公式本文を確認、1 IDは本文取得不可のまま保全。

### 通信・初期引継ぎの再確認（2026-12-09）

- [Echo（Darren Kew）](echo-darren-kew_2026-12-09.json)
- [8件の照合表](../roster_audits/communication_and_handoff_recheck_2026-12-09.json)

### 金融の保留再確認 第20次（2026-12-09）

- [Bilköpskollen](bilkopskollen_2026-12-09.json)
- [Refermate](refermate_2026-12-09.json)
- [Money by Checkr](money-by-checkr_2026-12-09.json)
- [QRate Mortgage Rates](qrate-mortgage-rates_2026-12-09.json)
- [Ogmentive Cashback](ogmentive-cashback_2026-12-09.json)
- [Lauki SIP Calculator](lauki-sip-calculator_2026-12-09.json)
- [Floyd by The F Suite](floyd-by-the-f-suite_2026-12-09.json)

### 金融の保留再確認 第21次（2026-12-09）

- [Cancel My Sub](cancel-my-sub_2026-12-09.json)
- [FinAnts Financial Coach](finants-financial-coach_2026-12-09.json)
- [PuntoSeguro](puntoseguro_2026-12-09.json)
- [Réassurez-Moi](reassurez-moi_2026-12-09.json)
- [Avalara](avalara_2026-12-09.json)
- [Norman](norman_2026-12-09.json)
- [GlobalSource Partners](globalsource-partners_2026-12-09.json)
- [Calculadora de Combustível](calculadora-de-combustivel_2026-12-09.json)

### 金融の保留再確認 第22次（2026-12-09）

- [Rootline](rootline_2026-12-09.json)
- [Kalkınma Yatırım Bankası](kalkinma-yatirim-bankasi_2026-12-09.json)
- [ClarityTrack](claritytrack_2026-12-09.json)
- [Vaatun](vaatun_2026-12-09.json)
- [Clarifo](clarifo_2026-12-09.json)
- [Modrek](modrek_2026-12-09.json)
- [Bound MCP](bound-mcp_2026-12-09.json)

### 金融の保留再確認 第23次（2026-12-09）

- [Manilo](manilo_2026-12-09.json)
- [MONVELOP](monvelop_2026-12-09.json)
- [Ekohesap](ekohesap_2026-12-09.json)
- [Kredit](kredit_2026-12-09.json)
- [No Trilho Finanças](no-trilho-financas_2026-12-09.json)
- [Calculadora de Autônomos](calculadora-de-autonomos_2026-12-09.json)
- [Laabam.One](laabam-one_2026-12-09.json)
- [MT Newswires](mt-newswires_2026-12-09.json)

### 金融の保留再確認 第24次（2026-12-09）

- [PrefMark](prefmark_2026-12-09.json)
- [AuctionScout](auctionscout_2026-12-09.json)
- [FinOpps](finopps_2026-12-09.json)
- [Revestor](revestor_2026-12-09.json)
- [ualet](ualet_2026-12-09.json)
- [Dubai Wealth Index Real Estate](dubai-wealth-index-real-estate_2026-12-09.json)
- [AlgoVault](algovault_2026-12-09.json)

### 金融の保留再確認 第25次（2026-12-09）

- [Moody's](moodys_2026-12-09.json)
- [Moody's Credit](moodys-credit_2026-12-09.json)
- [Clear Street](clear-street_2026-12-09.json)
- [CMC Markets](cmc-markets_2026-12-09.json)
- [Halan Borsa](halan-borsa_2026-12-09.json)
- [Análise de FIIs](analise-de-fiis_2026-12-09.json)
- [Cashback Card](cashback-card_2026-12-09.json)
- [CA Property Tax Appeal Guide](ca-property-tax-appeal-guide_2026-12-09.json)

### 金融の保留再確認 第26次（2026-12-09）

- [Intropic](intropic_2026-12-09.json)
- [SiftingIO](siftingio_2026-12-09.json)
- [FocusPulse](focuspulse_2026-12-09.json)
- [Antevo Wealth](antevo-wealth_2026-12-09.json)
- [PrimeSync AI Studio](primesync-ai-studio_2026-12-09.json)
- [Savvly](savvly_2026-12-09.json)
- [Vings](vings_2026-12-09.json)

### 金融の保留再確認 第27次（2026-12-09）

- [Next Stock - Market Insights](next-stock-market-insights_2026-12-09.json)
- [Era Context](era-context_2026-12-09.json)
- [Superfunds](superfunds_2026-12-09.json)
- [CXProWealth](cxprowealth_2026-12-09.json)
- [De Belegger](de-belegger_2026-12-09.json)
- [Instant DSCR Term Sheet](instant-dscr-term-sheet_2026-12-09.json)
- [PhillipCapital Türkiye](phillipcapital-turkiye_2026-12-09.json)
- [Financial AI®](financial-ai-registered_2026-12-09.json)

## 一覧本体との照合

[名称照合の記録](catalog_name_audit_2026-11-14.json) — 詳細35件と作業ブランチの一覧3,941件を比較。34件は名前が一致、Palimpsestは一致なし。名前の一致は同一性の確定ではない。個々のJSONにある旧「照合未確認」の記載は調査時点の記録で、最新の照合結果はこの記録を参照。

## 再開

金融とクリエイティブの一覧から詳細調査を開始。各詳細を開いた後に一覧へ戻ると先頭へ戻ることがあるため、再開時は上記の記録と重複しないよう名前と詳細ページを確認する。次の候補は、一覧の短文だけでは対象や提供範囲が曖昧な項目から選ぶ。カテゴリー全体の選別・詳細調査はまだ完了していない。
