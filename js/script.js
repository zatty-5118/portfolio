document.documentElement.dataset.mode="light";

var $=function(s){return document.querySelector(s)};
var $$=function(s,root){return Array.prototype.slice.call((root||document).querySelectorAll(s))};
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
var EASE="cubic-bezier(.22,1,.36,1)", EASE2="cubic-bezier(.76,0,.24,1)";
var WORKS=[
{name:"ポートフォリオ",img:"public/images/workList/thumbnail/portfolio.jpg",cat:"Web site, Next.js",color:"#111111",
desc:"フロントエンドエンジニアの「zatty」が制作した Next.js ベースのポートフォリオです。制作物・スキル・ニュースをまとめた、このサイトの原点です。",
tags:["Next.js"],url:"https://zatty-5118.github.io/portfolio/",x:38,y:16},
{name:"ブログ",img:"public/images/workList/thumbnail/blog.jpg",cat:"Blog, Astro.js",color:"#1d9bf0",
desc:"フロントエンドエンジニアの「zatty」が制作した Astro.js と Notion API を活用したブログです。旅行記や技術記事を投稿しています。",
tags:["Astro.js","Notion API"],url:"https://zatty-5118.github.io/blog/",x:104,y:44},
{name:"GPT出力制御プロジェクト",img:"public/images/workList/thumbnail/gptdoc.jpg",cat:"AI, ChatGPT",color:"#10a070",
desc:"GPT の出力制御に取り組んだプロジェクトです。再現性の高いプロンプト設計や、出力特性を理解した制御手法を扱っています。",
tags:["ChatGPT","AI"],x:30,y:96},
{name:"Storybook",img:"public/images/workList/thumbnail/storybook.jpg",cat:"UI catalog, React",color:"#ff4785",
desc:"フロントエンドエンジニアの「zatty」が制作した Vite × React × Storybook で作成した UI カタログ集です。",
tags:["Vite","React","Storybook"],url:"https://zatty-5118.github.io/storybook/",x:112,y:128},
{name:"SentChat",img:"public/images/workList/thumbnail/sentchat.jpg",cat:"Web app",color:"#7050f0",
desc:"制作物「SentChat」です。チャットをテーマにした Web アプリケーションです。",
tags:["Webアプリ"],x:44,y:176}
];
var SKILLS=[
["フロントエンド","HTML-5",4,"html-5","セマンティックHTMLを意識し、構造設計・アクセシビリティ・SEOを考慮したマークアップが可能"],
["フロントエンド","CSS-3",4,"css-3","レイアウト設計からレスポンシブ対応まで対応でき、保守性を意識したスタイル設計が可能"],
["フロントエンド","Sass (SCSS)",4,"sass","@mixin・@function・変数管理を活用し、再利用性と可読性の高いスタイル設計が可能"],
["フロントエンド","JavaScript",4,"javascript","UI制御や非同期処理を理解し、fetchを用いたAPI連携や動的機能の実装が可能"],
["フロントエンド","TypeScript",1,"typescript","型安全な開発手法を習得予定で、JavaScriptからの段階的移行を視野に学習中"],
["ライブラリ","React",4,"react","コンポーネント設計を理解し、0からのUI構築や検索機能・モーダル実装が可能"],
["ライブラリ","Vue",1,"vue","基本文法とコンポーネント設計を中心に、実装力向上を目的として学習中"],
["ライブラリ","partytown",3,"partytown","サードパーティスクリプトをWeb Workerで実行し、パフォーマンス改善に対応可能"],
["フレームワーク","Astro.js",4,"astro","設計思想を理解し、300ページ規模の静的サイトを0から構築した実務経験あり"],
["フレームワーク","Next.js",4,"nextjs","環境構築からSSGを用いたページ実装まで対応可能で、実践的な利用経験あり"],
["フレームワーク","Nuxt.js",1,"nuxt","Vueベースのフレームワークとして今後の実務活用を想定し学習予定"],
["バージョン管理","Git",3,"git","チーム開発での実務経験があり、履歴管理を含むGit運用やリバート・スタッシュ操作が可能"],
["バージョン管理","Github",3,"github","PagesやActionsを活用し、CI/CDを含めた静的サイトの公開・運用が可能"],
["バージョン管理","Bitbucket",3,"bitbucket","PRベースの開発フローを理解し、レビュー・マージ対応が可能"],
["バージョン管理","sourcetree",2,"sourcetree","GUIを活用したGit操作により、安定したバージョン管理が可能"],
["開発環境","Visual Studio Code",4,"visual-studio-code","拡張機能を活用し、生産性を高めた開発環境構築と共同作業が可能"],
["開発環境","Vite",4,"vite","高速な開発環境を構築でき、用途に応じた設定調整が可能"],
["パッケージ管理","npm",3,"npm","依存関係管理やscript運用を行い、開発・ビルド環境の制御が可能"],
["実行環境","Node.js",4,"nodejs","Node.js環境での実務経験があり、スクレイピングや画像変換処理を行うスクリプトを実装可能"],
["ホスティング","cloudflare",3,"cloudflare","Pagesを用いた自動デプロイ環境を構築し、CMS連携を含めた運用が可能"],
["バックエンド","Java",2,"java","基本文法を理解し、既存システムのコード修正や簡単な機能追加が可能"],
["バックエンド","Thymeleaf",2,"thymeleaf","テンプレートエンジンを理解し、条件分岐や繰り返し処理の実装が可能"],
["BaaS","firebase",3,"firebase","認証機能とFirestoreを活用し、データ連携を含むWebアプリ構築が可能"],
["UIツール","Storybook",3,"storybook-icon","UIコンポーネントの切り出しと管理を行い、再利用性向上に貢献可能"],
["デザインツール","illustrator",3,"adobe-illustrator","ベクターデザインを理解し、地図や装飾要素などの制作が可能"],
["デザインツール","Photoshop",3,"adobe-photoshop","画像編集・加工を行い、Web制作向け素材の作成が可能"],
["デザインツール","Adobe XD",3,"adobe-xd","LPデザインを中心に、UI設計からデザインカンプ作成まで対応可能"],
["デザインツール","Figma",3,"figma","デザインと開発の橋渡しを意識し、開発モードを活用した実装が可能"],
["CMS","microCMS",4,"microcms","実務での導入経験があり、API設計から自動ビルド連携まで対応したJamstack構成の運用が可能"],
["CMS","Notion",3,"notion","データベース設計とインテグレーション活用による情報管理が可能"],
["CMS","WordPress",2,"wordpress","基本操作を理解し、既存テーマを用いた記事作成・更新が可能"],
["AIツール","Chat GPT",4,"gpt","出力特性を理解し、再現性の高いプロンプト設計や業務効率化に活用可能"],
["OS","Windows",3,"microsoft-windows","実務での利用経験があり、開発環境構築や設定変更を含めて安定して対応可能"],
["OS","Mac",3,"apple","実務での利用経験があり、基本操作から開発環境構築まで対応でき、Web制作に対応可能"],
["プロジェクト管理","JIRA",3,"jira","チケット作成、ステータスによる進捗管理、カンバンボードによるタスク管理が可能"],
["プロジェクト管理","confluence",3,"confluence","ドキュメント管理を通じて、ナレッジ共有と情報整理が可能"],
["チャットツール","Microsoft teams",3,"microsoft-teams","チーム内コミュニケーションや情報共有を円滑に行うことが可能"],
["チャットツール","slack",3,"slack","タスク管理やハドルを活用し、非同期・同期コミュニケーションが可能"]
];
var BEHIND=[
{title:"ポートフォリオ",en:"PORTFOLIO",cat:"WEB SITE",color:"#2b3a55",color2:"#1d9bf0",rot:-2.2,
img:"public/images/workList/thumbnail/portfolio.jpg",url:"https://zatty-5118.github.io/portfolio/",
lead:"このサイトの原点です。制作物・スキル・ニュースをまとめた、Next.jsベースのポートフォリオとして2024年4月に開設しました。",
process:[
["開設と土台づくり","Next.jsの環境構築から、SSGで静的ページを生成する構成で開設しました。"],
["情報の整理","Work Listに制作期間を追加するなど、作品の見せ方と情報量のバランスを調整しました。"],
["リニューアルと更新","2024年9月と2025年3月にデザインをリニューアルし、スキルと制作物を継続して更新しています。"]],
tech:["Next.js","SSG","GitHub"],
struggle:"制作物・スキル・ニュースと情報が増えるほど、一覧の見通しと更新のしやすさの両立が難しくなります。スキルは自己評価の粒度を揃え、初めて見る人にも伝わる形に整えることを意識しました。"},
{title:"ブログ",en:"BLOG",cat:"BLOG",color:"#1d9bf0",color2:"#10a070",rot:2.2,
img:"public/images/workList/thumbnail/blog.jpg",url:"https://zatty-5118.github.io/blog/",
lead:"Astro.jsとNotion APIを活用したブログです。2024年4月に開設し、旅行記や技術記事を投稿しています。",
process:[
["Notionを記事管理に","記事はNotionで書き、Notion API経由で取得してAstro.jsで静的ページを生成する構成にしました。"],
["デザインリニューアル","2024年9月と2025年3月にデザインを刷新し、写真の多い旅行記でも読みやすいレイアウトにしました。"],
["記事検索の追加","記事が増えてきた2025年8月に検索機能を追加し、過去記事を探しやすくしました。"]],
tech:["Astro.js","Notion API","記事検索"],
struggle:"Notionのデータ構造をブログ表示用に整える変換と、写真の多い旅行記でも表示が重くならない工夫に苦労しました。更新が面倒にならない仕組みにすることが、続けるための一番の設計でした。"},
{title:"GPT出力制御プロジェクト",en:"GPT CONTROL",cat:"AI PROJECT",color:"#10a070",color2:"#0ea5b7",rot:-2,
img:"public/images/workList/thumbnail/gptdoc.jpg",
lead:"GPTの出力制御に取り組んだプロジェクトです。再現性の高いプロンプト設計や、出力特性を理解した制御手法を扱っています。",
process:[
["出力特性の把握","同じ指示でも出力が揺れる条件を洗い出し、どこが不安定なのかを切り分けました。"],
["プロンプト設計","条件を言語化し、意図した形式で返ってくるようプロンプトの構造を組み立てました。"],
["再現性の検証","繰り返し実行して結果のばらつきを確認し、安定するまで調整を重ねました。"]],
tech:["ChatGPT","プロンプト設計","AI"],
struggle:"相手が確率的に動くぶん、「たまたま上手くいった」と「再現できる」の区別が難しく、検証の回し方そのものを設計する必要がありました。出力特性を理解したうえで制御する姿勢が、業務効率化にも活きています。"},
{title:"Storybook",en:"STORYBOOK",cat:"UI CATALOG",color:"#ff4785",color2:"#f5a623",rot:2,
img:"public/images/workList/thumbnail/storybook.jpg",url:"https://zatty-5118.github.io/storybook/",
lead:"Vite × React × Storybookで作成したUIカタログ集です。2025年7月に公開しました。",
process:[
["コンポーネントの切り出し","UIを再利用できる単位に切り分け、Reactコンポーネントとして整理しました。"],
["カタログ化","Storybookに状態のバリエーションを並べ、見た目を確認しながら開発できる形にしました。"],
["公開と振り返り","2025年7月に公開し、整備の過程はブログ記事「個人開発でUIカタログを整備した話」にもまとめました。"]],
tech:["Vite","React","Storybook"],
struggle:"切り分ける粒度が細かすぎると管理が煩雑になり、粗すぎると再利用できません。実装とカタログの内容がずれないよう、コンポーネントの責務を意識して設計しました。"},
{title:"SentChat",en:"SENTCHAT",cat:"WEB APP",color:"#7050f0",color2:"#1d9bf0",rot:-2.2,
img:"public/images/workList/thumbnail/sentchat.jpg",
lead:"チャットをテーマにしたWebアプリケーションです。会話の流れを中心に据えたUIづくりに取り組みました。",
process:[
["チャットUIの設計","メッセージの流れが一目で追えるレイアウトと、入力まわりの導線を設計しました。"],
["送受信の実装","送信から表示までの流れを実装し、会話が途切れない操作感を目指しました。"],
["表示の調整","長い文章や連続した投稿でも崩れないよう、吹き出しと余白のバランスを整えました。"]],
tech:["Webアプリ","UI設計","JavaScript"],
struggle:"チャットは単純に見えて、入力・表示・スクロール位置の連携が少しずれるだけで使いにくくなります。会話のリズムを邪魔しない細部——余白や行間、送信直後の見え方——の調整に時間をかけました。"}
];
/* Works モーダルの本文（制作過程・使った技術・苦労した点）。番号は W.01〜W.05 */
function behindBodyHTML(b,i,prefix){
  var num=("0"+(i+1)).slice(-2);
  return '<div class="behind-body" style="--bc:'+b.color+';--bc2:'+b.color2+'"><span class="behind-ghost" aria-hidden="true">'+num+'</span>'
  +'<div class="behind-head"><span class="behind-chip">'+(prefix||"W")+'.'+num+'</span><span class="behind-en">'+b.en+' — '+b.cat+'</span></div>'
  +'<h3>'+b.title+'</h3><p class="behind-lead">'+b.lead+'</p>'
  +'<p class="behind-label">制作過程</p>'
  +'<ol class="process">'+b.process.map(function(st,j){
      return '<li><span class="p-no">STEP '+("0"+(j+1)).slice(-2)+'</span><h4>'+st[0]+'</h4><p>'+st[1]+'</p></li>';
    }).join("")+'</ol>'
  +'<div class="behind-tech"><span class="t-label">使った技術</span>'
  +b.tech.map(function(t){return "<span>"+t+"</span>"}).join("")+'</div>'
  +'<div class="struggle"><span class="s-label">苦労した点・工夫した点</span><p>'+b.struggle+'</p></div>'
  +(b.url?'<a class="behind-link" href="'+b.url+'" target="_blank" rel="noopener">サイトを見る →</a>':"")
  +'</div>';
}
var NEWS=[
["2026/12/03","Blog","ANAフライングホヌでハワイへ！ワイキキを満喫した初日を投稿しました。"],
["2025/12/19","Portfolio","「SkillList」を更新しました。"],
["2025/11/23","Blog","「羽田から香港へー香港ディズニーランドを目指す旅［パーク編］ー」を投稿しました。"],
["2025/11/16","Blog","「羽田から香港へー香港ディズニーランドを目指す旅［ホテル編］ー」を投稿しました。"],
["2025/11/12","Blog","「羽田から香港へー香港ディズニーランドを目指す旅［フライト編］ー」を投稿しました。"],
["2025/09/20","Blog","「ハイアットリージェンシー瀬良垣アイランド沖縄｜絶景リゾートで過ごす贅沢なひととき」を公開しました。"],
["2025/09/13","Portfolio","「Work List」を更新しました。"],
["2025/09/01","Blog","「GitHubのIssue・PR・開発ブランチをフル活用してみた話」を投稿しました。"],
["2025/08/13","Blog","「更新が面倒じゃなくなるブログ作り」を投稿しました。"],
["2025/08/08","Blog","「個人開発でUIカタログを整備した話」を投稿しました。"],
["2025/08/07","Blog","記事検索機能を追加しました。"],
["2025/07/31","Storybook","Storybookを公開しました。"],
["2025/07/31","Portfolio","「Work List」を更新しました。"],
["2025/07/30","Portfolio","「Skill List」を更新しました。"],
["2025/04/21","Portfolio","「Skill List」を更新しました。"],
["2025/04/21","Portfolio","「Work List」を更新しました。"],
["2025/03/21","Blog","「クリスマス感たっぷりのディズニーシーで過ごす特別な一日」を投稿しました。"],
["2025/03/18","Portfolio","ポートフォリオのデザインをリニューアルしました。"],
["2025/03/16","Blog","ブログのデザインをリニューアルしました。"],
["2024/10/02","Blog","「名古屋＆伊勢旅行記」を投稿しました"],
["2024/09/30","Portfolio","「SkillList」を更新しました"],
["2024/09/30","Portfolio","ポートフォリオのデザインをリニューアルしました"],
["2024/09/27","Blog","ブログのデザインをリニューアルしました"],
["2024/09/21","Blog","「名古屋＆伊勢旅行記」を投稿しました"],
["2024/06/02","Blog","「別れと期待が交差する一日」を投稿しました"],
["2024/05/08","Blog","「28歳の誕生日を銀座で満喫！」を投稿しました"],
["2024/05/01","Blog","「28歳の誕生日は東京駅からスタート！」を投稿しました"],
["2024/04/19","Blog","「自己紹介～フロントエンド編～」を投稿しました"],
["2024/04/15","Blog","「自己紹介～趣味編～」を投稿しました"],
["2024/04/15","Blog","ブログを開設しました"],
["2024/04/11","Portfolio","「Work List」に制作期間を追加しました"],
["2024/04/10","Portfolio","ポートフォリオページを開設しました"]
];
var GROUPS=[["すべて",null],["フロントエンド",["フロントエンド"]],["ライブラリ・フレームワーク",["ライブラリ","フレームワーク"]],
["開発まわり",["バージョン管理","開発環境","パッケージ管理","実行環境","ホスティング","バックエンド","BaaS","UIツール"]],
["デザイン・CMS・AI",["デザインツール","CMS","AIツール"]],["その他",["OS","プロジェクト管理","チャットツール"]]];
var HOBBY_MOTIFS={
baseball:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><circle cx="32" cy="32" r="23"/><path d="M19 14c7 9 7 27 0 36M45 14c-7 9-7 27 0 36" stroke-dasharray="1 6"/></svg>',
travel:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 19V11M37 19V11" stroke-width="2.6"/><path d="M22.5 9.5h19" stroke-width="4.6"/><rect x="14" y="19" width="36" height="33" rx="6"/><path d="M23 19v33M32 19v33M41 19v33" stroke-width="2" opacity=".6"/><circle cx="21.5" cy="56.5" r="3" fill="currentColor" stroke="none"/><circle cx="42.5" cy="56.5" r="3" fill="currentColor" stroke="none"/></svg>',
tennis:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><ellipse cx="27" cy="25" rx="16" ry="20" transform="rotate(-18 27 25)"/><path d="M20 9v32M27 6v38M34 9v32M13 18h28M12 27h30M15 36h24" stroke-width="1.6" opacity=".75"/><path d="M38 41l13 15M45 48l6 8"/><circle cx="52" cy="14" r="7"/><path d="M47 9c4 3 4 7 0 10" stroke-width="2"/></svg>',
ski:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.8 11.2C4.6 11 3.8 16.8 7.4 19.4M55.2 11.2c4.2-.2 5 5.6 1.4 8.2" stroke-width="2.1"/><path d="M8.8 19v37M55.2 19v37" stroke-width="2.4"/><path d="M8.8 11v8M55.2 11v8" stroke-width="4.2"/><path d="M5.1 49.5h7.4M51.5 49.5h7.4" stroke-width="2.6"/><path d="M20.3 7.1Q24 5.5 27.7 7.1c1.9 1 2.3 3.8 2.2 7.4-.1 7.5-1.4 15.5-1.4 23.5 0 8 .7 13.2.7 17.2 0 2-1.5 3-3.2 3h-4c-1.7 0-3.2-1-3.2-3 0-4 .7-9.2.7-17.2 0-8-1.3-16-1.4-23.5-.1-3.6.3-6.4 2.2-7.4Z"/><path d="M36.3 7.1Q40 5.5 43.7 7.1c1.9 1 2.3 3.8 2.2 7.4-.1 7.5-1.4 15.5-1.4 23.5 0 8 .7 13.2.7 17.2 0 2-1.5 3-3.2 3h-4c-1.7 0-3.2-1-3.2-3 0-4 .7-9.2.7-17.2 0-8-1.3-16-1.4-23.5-.1-3.6.3-6.4 2.2-7.4Z"/><path d="M18.6 15Q24 18.2 29.4 15M34.6 15Q40 18.2 45.4 15" stroke-width="2" opacity=".65"/><path d="M24 18.6v11M40 18.6v11M24 45.6v9.4M40 45.6v9.4" stroke-width="2.1" opacity=".8"/><rect x="20.7" y="30.6" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="36.7" y="30.6" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="20.7" y="39.2" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="36.7" y="39.2" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><path d="M24 35.6v3.6M40 35.6v3.6" stroke-width="2.8"/></svg>',
model:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 14l19 10v21L30 55 11 45V24Z"/><path d="M11 24l19 10 19-10M30 34v21"/><circle cx="52" cy="11" r="4" fill="currentColor" stroke="none"/><path d="M44 15l-4 5M52 19l-2 6" stroke-width="2.2"/></svg>',
game:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 21h22a15 15 0 0 1 14 19l-2 6a6.5 6.5 0 0 1-11 2.4L40 43H24l-4 5.4A6.5 6.5 0 0 1 9 46l-2-6a15 15 0 0 1 14-19Z"/><path d="M19 29v11M13.5 34.5h11"/><circle cx="45" cy="30" r="2.4" fill="currentColor" stroke="none"/><circle cx="51" cy="36" r="2.4" fill="currentColor" stroke="none"/><circle cx="39" cy="36" r="2.4" fill="currentColor" stroke="none"/></svg>'};
var HOBBIES=[
["野球観戦","横浜DeNAベイスターズの大ファンです。","#1d6fe0","#0b2f6e","BASEBALL","横浜DeNAベイスターズ","baseball",-1.4],
["旅行","好きな旅先はハワイと宮古島です！好きなビーチは「カイルアビーチ」と「与那覇前浜ビーチ」です！","#0ea5a4","#0a6e8c","TRAVEL","ハワイ × 宮古島","travel",1.1],
["テニス","小学校1年生の頃から続けている大好きなスポーツです。","#65a30d","#2e7d32","TENNIS","小学1年生から","tennis",1.3],
["スキー","中級レベルのコースまでなら転ばずに滑れます。","#3b82c4","#274b9f","SKI","中級コース","ski",-1],
["模型制作","エアブラシで塗装も行います。","#f08a1d","#b23c17","MODEL","エアブラシ塗装","model",-1.2],
["ゲーム","好きなジャンルはアクションゲームとRPGです。","#7050f0","#33156e","GAME","アクション × RPG","game",1.5]];
var ROW_ORBS=[
 [{img:"public/images/decoration/photo_2.webp",alt:"桟橋とヤシの木に沈む夕陽",s:270,style:"right:5%;top:4%",d:.2},
  {img:"public/images/decoration/photo_4.webp",alt:"地球儀と船のオブジェ",s:140,style:"left:1%;bottom:8%",d:1.4}],
 [{img:"public/images/decoration/photo_5.webp",alt:"青い海と海岸の町並み",s:300,style:"left:3%;top:6%",d:.7}],
 [{img:"public/images/decoration/photo_6.webp",alt:"シンガポール・マーライオン",s:180,style:"right:7%;bottom:9%",d:1.9},
  {img:"public/images/decoration/photo_9.webp",alt:"青空とビーチ、ホテル群",s:132,style:"right:27%;top:2%",d:.4}],
 [{img:"public/images/decoration/photo_1.webp",alt:"夜にライトアップされた城",s:210,style:"left:5%;bottom:11%",d:1.2}],
 [{img:"public/images/decoration/photo_7.webp",alt:"波打ち際と青い海",s:200,style:"right:9%;top:5%",d:.9},
  {img:"public/images/decoration/photo_8.webp",alt:"満天の星空と天の川",s:145,style:"left:2%;top:13%",d:.3}]];
$("#workRows").innerHTML=WORKS.map(function(w,i){
  var orbs=ROW_ORBS[i].map(function(o){
    return '<div class="orb" data-depth="'+(0.10+o.d*0.05)+'" data-float="'+o.d+'" style="'+o.style+';width:'+o.s+'px;height:'+o.s+'px"><img src="'+o.img+'" alt="'+o.alt+'" loading="lazy"></div>';
  }).join("");
  var num=("0"+(i+1)).slice(-2);
  var rot=i%2?4.5:-4.5;
  return '<div class="work-row" data-row="'+i+'">'+orbs
    +'<button type="button" class="work reveal-card" data-w="'+i+'" data-rot="'+rot+'" aria-label="'+w.name+' の詳細">'
    +'<span class="wlabel"><b>W.'+num+'</b><span class="wcat">'+w.cat+'</span></span>'
    +'<span class="card"><img src="'+w.img+'" alt="'+w.name+'"><span class="glare"></span></span>'
    +'<span class="meta" style="--wc:'+w.color+'"><span class="m-dot" aria-hidden="true"></span><h3>'+w.name+'</h3><span class="m-line" aria-hidden="true"></span></span>'
    +'<span class="arrow" style="background:'+w.color+'">→</span></button></div>';
}).join("");
$("#workDots").innerHTML=WORKS.map(function(w,i){
  return '<button type="button" data-dot="'+i+'" aria-label="'+w.name+' へ"><i></i></button>';
}).join("");
$("#hobbyGrid").innerHTML=HOBBIES.map(function(h,i){
  var orb=h[6].indexOf("assets/")===0
    ? '<img src="'+h[6]+'" alt="" loading="lazy">'
    : HOBBY_MOTIFS[h[6]];
  return '<article class="hobby rise" style="--hc:'+h[2]+';--hc2:'+h[3]+';--rot:'+h[7]+'deg">'
    +'<div class="h-in"><div class="h-clip" aria-hidden="true"><span class="h-arc"></span><span class="h-ghost">'+h[4]+'</span></div>'
    +'<div class="h-stub" aria-hidden="true"><span class="en">'+h[4]+'</span><span class="h-bar"></span></div>'
    +'<div class="h-orb" aria-hidden="true">'+orb+'</div>'
    +'<div class="h-body"><h4 class="h-title">'+h[0]+'</h4>'
    +'<div class="h-main"><div class="h-meta"><span class="h-no">H.0'+(i+1)+'</span><span class="h-en">'+h[4]+'</span></div>'
    +'<p>'+h[1]+'</p><span class="h-key">'+h[5]+'</span></div></div>'
    +'</div></article>';
}).join("");
var CAT_COLORS={"フロントエンド":"#1d9bf0","ライブラリ":"#10a070","フレームワーク":"#7050f0","バージョン管理":"#f08a1d","開発環境":"#0ea5b7","パッケージ管理":"#e05252","実行環境":"#3d9970","ホスティング":"#f5a623","バックエンド":"#8a5a2b","BaaS":"#ff8a00","UIツール":"#ff4785","デザインツール":"#d6336c","CMS":"#2f9e44","AIツール":"#5f3dc4","OS":"#495057","プロジェクト管理":"#1971c2","チャットツール":"#e8590c"};
$("#skillGrid").innerHTML=SKILLS.map(function(s,si){
  var stars="";for(var i=1;i<=3;i++)stars+='<span class="'+(i<s[2]?"":"off")+'">'+(i<s[2]?"★":"☆")+"</span>";
  return '<article class="skill" style="--sc:'+(CAT_COLORS[s[0]]||"#888")+'" data-cat="'+s[0]+'"><span class="snum">S.'+("0"+(si+1)).slice(-2)+'</span><div class="catg">'+s[0]+'</div>'
  +'<div class="top"><span class="ic"><img src="public/images/skillList/icon/'+s[3]+'.svg" alt="" loading="lazy"></span>'
  +'<div><h3>'+s[1]+'</h3><div class="stars" aria-label="レベル'+s[2]+'">'+stars+"</div></div></div>"
  +"<p>"+s[4]+"</p></article>";
}).join("");
$("#skillChips").innerHTML=GROUPS.map(function(g,i){
  return '<button type="button" data-g="'+i+'" class="'+(i===0?"on":"")+'">'+g[0]+"</button>";
}).join("");
$$("#skillChips button").forEach(function(b){
  b.addEventListener("click",function(){
    $$("#skillChips button").forEach(function(x){x.classList.remove("on")});
    b.classList.add("on");
    var cats=GROUPS[+b.dataset.g][1], shown=0;
    $$(".skill").forEach(function(el){
      var show=!cats||cats.indexOf(el.dataset.cat)>=0;
      el.classList.toggle("hide",!show);
      if(show){el.classList.remove("pre");el.dataset.done="1"}
      if(show&&!reduced){
        el.animate([
          {opacity:0,transform:"perspective(900px) rotateY(-38deg) translateZ(-160px) translateY(30px) rotate(-3deg)"},
          {opacity:1,transform:"perspective(900px) rotateY(6deg) translateZ(0) translateY(-4px) rotate(.8deg)",offset:.74},
          {opacity:1,transform:"perspective(900px) rotateY(0) translateZ(0) translateY(0) rotate(0deg)"}
        ],{duration:680,delay:Math.min(shown,14)*38,easing:EASE,fill:"backwards"});
        popExtras(el,Math.min(shown,14)*38);
        shown++;
      }
    });
  });
});
var NEWS_COLORS={Blog:"#1d9bf0",Portfolio:"#141414",Storybook:"#ff4785"};
var newsCat="すべて", newsShown=10;
$("#newsList").innerHTML=NEWS.map(function(n){
  return '<article class="news" data-cat="'+n[1]+'"><time>'+n[0]+'</time><span class="tag" style="background:'+(NEWS_COLORS[n[1]]||"#666")+'">'+n[1]+"</span><p>"+n[2]+"</p></article>";
}).join("");
var newsCats=["すべて","Blog","Portfolio","Storybook"];
$("#newsChips").innerHTML=newsCats.map(function(c,i){
  return '<button type="button" data-c="'+c+'" class="'+(i===0?"on":"")+'">'+c+"</button>";
}).join("");
function renderNews(animate){
  var count=0,total=0;
  $$(".news").forEach(function(el){
    var match=newsCat==="すべて"||el.dataset.cat===newsCat;
    if(match)total++;
    var show=match&&count<newsShown;
    if(show)count++;
    el.classList.toggle("hide",!show);
    if(show){el.classList.remove("pre");el.dataset.done="1"}
    if(show&&animate&&!reduced){
      el.animate([{opacity:0,transform:"translateX(56px) rotate(1.6deg)"},{opacity:1,transform:"translateX(-4px) rotate(-.4deg)",offset:.74},{opacity:1,transform:"none"}],
        {duration:560,delay:Math.min(count,12)*42,easing:EASE,fill:"backwards"});
    }
  });
  $("#newsMore").style.display=total>newsShown?"block":"none";
}
$$("#newsChips button").forEach(function(b){
  b.addEventListener("click",function(){
    $$("#newsChips button").forEach(function(x){x.classList.remove("on")});
    b.classList.add("on");newsCat=b.dataset.c;newsShown=10;renderNews(true);
  });
});
$("#newsMore").addEventListener("click",function(){newsShown+=10;renderNews(true)});
renderNews(false);
/* Numbers ページ: 数字はすべてサイト内の既存データ（WORKS / SKILLS / NEWS / GROUPS）から集計する */
(function(){
  var publicWorks=WORKS.filter(function(w){return w.url});
  var skillCats={}; SKILLS.forEach(function(s){skillCats[s[0]]=1});
  var catCount=Object.keys(skillCats).length;
  var star3=SKILLS.filter(function(s){return s[2]===4}).length;
  var astro=SKILLS.filter(function(s){return s[1]==="Astro.js"})[0];
  var astroPages=astro?(astro[4].match(/(\d+)ページ/)||[])[1]:null;
  var newsOldest=NEWS[NEWS.length-1][0], newsLatest=NEWS[0][0];
  function jpDate(d){var p=d.split("/");return p[0]+"年"+(+p[1])+"月"+(+p[2])+"日"}
  var stats=[
    {en:"WORKS",ghost:"WORKS",count:WORKS.length,unit:"件",title:"制作物",
     color:"#2b3a55",color2:"#1d9bf0",rot:-1.1,
     note:"Worksページに掲載している制作物です。うち"+publicWorks.length+"件（"+publicWorks.map(function(w){return w.name}).join("／")+"）は公開中で、リンクから実際に見られます。",
     dots:[WORKS.length,publicWorks.length]},
    {en:"SKILLS",ghost:"SKILLS",count:SKILLS.length,unit:"種",title:"スキル",
     color:"#7050f0",color2:"#1d9bf0",rot:.8,
     note:catCount+"カテゴリに分類して掲載しています。自己評価が最も高い★★★（設計意識＋自走できる）は"+star3+"種です。"},
    {en:"UPDATES",ghost:"UPDATES",count:NEWS.length,unit:"件",title:"更新履歴",
     color:"#ff4785",color2:"#f5a623",rot:-.7,
     note:jpDate(newsOldest)+"のポートフォリオ開設から、"+jpDate(newsLatest)+"の最新更新までをNewsページに記録しています。"},
    {en:"PAGES",ghost:"PAGES",count:+astroPages,unit:"ページ規模",title:"静的サイト構築",cls:" stat-pages",
     color:"#10a070",color2:"#0ea5b7",rot:1,
     note:"Astro.jsで0から構築した静的サイトの規模です。SkillsページのAstro.jsの説明に記載しています。"}
  ];
  $("#statGrid").innerHTML=stats.map(function(st,i){
    var dots=st.dots?'<div class="stat-dots" aria-hidden="true">'+
      Array.apply(null,{length:st.dots[0]}).map(function(_,j){
        return '<i class="'+(j<st.dots[1]?"on":"")+'"></i>'}).join("")+"</div>":"";
    return '<article class="stat rise'+(st.cls||"")+'" style="--sc:'+st.color+';--sc2:'+st.color2+';--rot:'+st.rot+'deg">'
      +'<span class="stat-ghost" aria-hidden="true">'+st.ghost+'</span>'
      +'<div class="stat-head"><span class="stat-chip">N.0'+(i+1)+'</span><span class="stat-en">'+st.en+'</span></div>'
      +'<div class="stat-num"><span class="count" data-to="'+st.count+'" aria-label="'+st.count+st.unit+'">0</span><span class="unit">'+st.unit+'</span></div>'
      +'<h3>'+st.title+'</h3><p>'+st.note+'</p>'+dots+'</article>';
  }).join("");
  $("#skillBreakNote").textContent="全"+SKILLS.length+"種・"+catCount+"カテゴリ";
  var levels=[
    {raw:4,stars:3,label:"設計意識＋自走できる",color:"#f5a623"},
    {raw:3,stars:2,label:"実務・制作で使える",color:"#7050f0"},
    {raw:2,stars:1,label:"基礎理解＋既存改修中心",color:"#1d9bf0"},
    {raw:1,stars:0,label:"学習予定 / 学習中",color:"#10a070"}
  ];
  function starHTML(n){
    var out="";for(var i=1;i<=3;i++)out+='<span class="'+(i<=n?"":"off")+'">'+(i<=n?"★":"☆")+"</span>";
    return '<span class="stars">'+out+"</span>";
  }
  function barRow(labelHTML,count,total,color,unit){
    var pct=Math.round(count/total*100);
    return '<div class="bar-row"><div class="bar-label">'+labelHTML+'</div>'
      +'<div class="bar-track"><div class="bar-fill" style="--bc:'+color+';--w:'+(count/total*100).toFixed(1)+'%"></div></div>'
      +'<div class="bar-val">'+count+'<small>'+unit+'・'+pct+'%</small></div></div>';
  }
  $("#skillLevelBars").innerHTML=levels.map(function(lv){
    var c=SKILLS.filter(function(s){return s[2]===lv.raw}).length;
    return barRow(starHTML(lv.stars)+"<small>"+lv.label+"</small>",c,SKILLS.length,lv.color,"種");
  }).join("");
  var groupColors=["#1d9bf0","#7050f0","#f08a1d","#ff4785","#10a070"];
  var groupCounts=GROUPS.slice(1).map(function(g){
    return {name:g[0],count:SKILLS.filter(function(s){return g[1].indexOf(s[0])>=0}).length};
  });
  var groupMax=Math.max.apply(null,groupCounts.map(function(g){return g.count}));
  $("#skillCatBars").innerHTML=groupCounts.map(function(g,i){
    return barRow(g.name,g.count,groupMax,groupColors[i%groupColors.length],"種")
      .replace(/・\d+%<\/small>/,"</small>");
  }).join("");
  $("#newsBreakNote").textContent="全"+NEWS.length+"件（"+newsOldest.replace(/\//g,".")+" — "+newsLatest.replace(/\//g,".")+"）";
  var newsCatOrder=["Blog","Portfolio","Storybook"];
  var segCounts=newsCatOrder.map(function(c){
    return {name:c,count:NEWS.filter(function(n){return n[1]===c}).length,color:NEWS_COLORS[c]||"#666"};
  });
  $("#newsSeg").innerHTML='<div class="seg-bar" role="img" aria-label="更新履歴の内訳: '
    +segCounts.map(function(s){return s.name+" "+s.count+"件"}).join("、")+'">'
    +segCounts.map(function(s){
      return '<div class="seg" style="background:'+s.color+';--w:'+(s.count/NEWS.length*100).toFixed(1)+'%">'
        +(s.count/NEWS.length>=.08?s.count:"")+"</div>";
    }).join("")+"</div>"
    +'<div class="seg-legend">'+segCounts.map(function(s){
      return '<span><i style="--lc:'+s.color+'"></i>'+s.name+" <b>"+s.count+"</b>件</span>";
    }).join("")+"</div>";
  var years={};
  NEWS.forEach(function(n){var y=n[0].slice(0,4);years[y]=(years[y]||0)+1});
  var yearList=Object.keys(years).sort();
  var yearMax=Math.max.apply(null,yearList.map(function(y){return years[y]}));
  var yearColors=["#1d9bf0","#ff4785","#f5a623","#10a070"];
  $("#newsYearBars").innerHTML=yearList.map(function(y,i){
    return barRow(y+"年",years[y],yearMax,yearColors[i%yearColors.length],"件")
      .replace(/・\d+%<\/small>/,"</small>");
  }).join("");
  var renewals=NEWS.filter(function(n){return n[2].indexOf("リニューアル")>=0}).length;
  var miles=[
    ["2024.04","ポートフォリオとブログを開設","ポートフォリオは2024年4月10日、ブログは2024年4月15日に開設しました。"],
    ["2024.09","両サイトのデザインをリニューアル","ブログは9月27日、ポートフォリオは9月30日にデザインを刷新しました。"],
    ["2025.03","両サイトのデザインを再びリニューアル","ブログは3月16日、ポートフォリオは3月18日に刷新。デザインリニューアルは合計"+renewals+"回です。"],
    ["2025.07","Storybookを公開","Vite × React × StorybookのUIカタログを2025年7月31日に公開しました。"],
    ["2025.08","ブログに記事検索機能を追加","記事が増えてきたタイミングで、過去記事を探せる検索機能を2025年8月7日に追加しました。"],
    [newsLatest.replace(/\//g,"."),"最新の更新","Newsページに記録された最新の更新は、"+NEWS[0][1]+"の「"+NEWS[0][2]+"」です。"]
  ];
  $("#mileGrid").innerHTML=miles.map(function(m){
    return '<article class="mile rise"><time>'+m[0]+"</time><div><h4>"+m[1]+"</h4><p>"+m[2]+"</p></div></article>";
  }).join("");
  var marquee=WORKS.length+" WORKS — "+SKILLS.length+" SKILLS — "+NEWS.length+" UPDATES — "
    +catCount+" CATEGORIES — "+renewals+" RENEWALS — ";
  $("#numbersMarqueeTrack").innerHTML="<span>"+marquee+"</span><span>"+marquee+"</span>";
  /* カウントアップとバーは、画面に入ったタイミングで一度だけ動かす */
  function playBlock(el){
    if(el.classList.contains("played"))return;
    el.classList.add("played");
    $$(".count",el).forEach(function(c){
      var to=+c.dataset.to;
      if(reduced){c.textContent=to;return}
      var t0=null;
      function step(t){
        if(!t0)t0=t;
        var p=Math.min(1,(t-t0)/1150), e=1-Math.pow(1-p,3);
        c.textContent=Math.round(to*e);
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  if("IntersectionObserver" in window&&!reduced){
    var numIO=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){playBlock(en.target);numIO.unobserve(en.target)}
      });
    },{threshold:.18,rootMargin:"0px 0px -6% 0px"});
    $$(".num-anim").forEach(function(el){numIO.observe(el)});
  }else{
    $$(".num-anim").forEach(playBlock);
  }
})();
$$(".sec-head h2").forEach(function(h){
  var text=h.textContent; h.setAttribute("aria-label",text);
  h.innerHTML=text.split("").map(function(c){return '<span class="ch" aria-hidden="true">'+c+"</span>"}).join("");
});
var currentPage="works";
var depthEls=[], floatEls=[];
function collectDepth(){
  depthEls=$$(".page.active [data-depth]");
  floatEls=$$(".page.active [data-float]");
}
var mx=0,my=0,tmx=0,tmy=0;
if(fine&&!reduced){
  window.addEventListener("mousemove",function(e){
    tmx=(e.clientX/window.innerWidth-.5)*2;
    tmy=(e.clientY/window.innerHeight-.5)*2;
  },{passive:true});
}
var lastY=window.scrollY, vel=0;
var deepCur=0, deepShown=-1;
function updateDeep(){
  var max=document.documentElement.scrollHeight-window.innerHeight;
  var target=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
  deepCur=reduced?target:deepCur+(target-deepCur)*.085;
  if(Math.abs(target-deepCur)<.0015)deepCur=target;
  if(Math.abs(deepCur-deepShown)>=.004||deepCur===target&&deepShown!==deepCur){
    deepShown=deepCur;
    document.documentElement.style.setProperty("--deep",deepCur.toFixed(4));
  }
}
window.addEventListener("scroll",function(){
  $("#scrollHint").style.opacity=window.scrollY>90?"0":"1";
  var max=document.documentElement.scrollHeight-window.innerHeight;
  $("#progress").style.width=(max>0?(window.scrollY/max*100):0)+"%";
  updateDots();
},{passive:true});
window.addEventListener("resize",function(){movePill(false)});
function frame(t){
  if(detailOpen||detailClosing){lastY=window.scrollY;requestAnimationFrame(frame);return}
  updateDeep();
  mx+=(tmx-mx)*.055; my+=(tmy-my)*.055;
  if(!reduced){
    var dy=window.scrollY-lastY; lastY=window.scrollY;
    vel+=(Math.max(-1,Math.min(1,dy/46))-vel)*.09;
    if(Math.abs(vel)<.002)vel=0;
    document.documentElement.style.setProperty("--vel",vel.toFixed(3));
  }
  if(!reduced){
    $$("#bg [data-mdepth]").forEach(function(el){
      var d=+el.dataset.mdepth;
      var base=el.id==="bgWord"?"translateY(-50%) ":"";
      el.style.transform=base+"translate3d("+(-mx*d)+"px,"+(-my*d*.7)+"px,0)";
    });
    var heroStage=$("#heroStage");
    if(heroStage&&currentPage==="works"&&window.scrollY<window.innerHeight*1.2){
      heroStage.style.transform="rotateY("+(mx*7)+"deg) rotateX("+(-my*6)+"deg) translate3d("+(mx*16)+"px,"+(my*12)+"px,0)";
      $$(".hero .orb").forEach(function(el,i){
        var d=+el.dataset.mdepth, f=Math.sin(t/1400+i*1.7)*9;
        el.style.transform="translate3d("+(mx*d)+"px,"+(my*d*.75+f)+"px,0)";
      });
    }
    floatEls.forEach(function(el){
      el.dataset.floatY=Math.sin(t/1600+(+el.dataset.float)*2.1)*8;
    });
    var vh=window.innerHeight;
    depthEls.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<-240||r.top>vh+240)return;
      var off=(r.top+r.height/2-vh/2)*(+el.dataset.depth);
      var fy=el.dataset.floatY?+el.dataset.floatY:0;
      el.style.transform="translate3d(0,"+(off+fy)+"px,0)";
    });
    $$(".page.active .work .card img").forEach(function(img){
      var r=img.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>vh)return;
      var p=(r.top+r.height/2-vh/2)/vh;
      img.style.transform="scale(1.1) translateY("+(p*-20)+"px)";
    });
  }
  requestAnimationFrame(frame);
}
if(fine&&!reduced){
  $$(".work").forEach(function(card){
    var rot=+card.dataset.rot;
    card.style.transform="rotate("+rot+"deg)";
    card.addEventListener("mousemove",function(e){
      var r=card.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      card.style.transition="transform .18s ease-out";
      card.style.transform="rotate("+rot*.35+"deg) rotateY("+((px-.5)*15)+"deg) rotateX("+((.5-py)*13)+"deg) translateZ(26px) scale(1.02)";
      card.style.setProperty("--gx",(px*100)+"%");
      card.style.setProperty("--gy",(py*100)+"%");
      var ar=card.querySelector(".arrow");
      if(ar)ar.style.translate=((px-.5)*26)+"px "+((py-.5)*22)+"px";
    });
    card.addEventListener("mouseleave",function(){
      card.style.transition="transform .8s "+EASE;
      card.style.transform="rotate("+rot+"deg)";
      var ar=card.querySelector(".arrow"); if(ar)ar.style.translate="";
    });
  });
}else{
  $$(".work").forEach(function(card){card.style.transform="rotate("+card.dataset.rot+"deg)"});
}
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting)return;
    var el=en.target; io.unobserve(el);
    el.classList.add("in");
    if(!reduced){
      var rot=el.dataset.rot?+el.dataset.rot:0;
      el.animate([
        {opacity:0,transform:"perspective(1300px) translateZ(-420px) translateY(130px) rotateX(24deg) rotate("+rot+"deg)",filter:"blur(10px)"},
        {opacity:1,transform:"perspective(1300px) translateZ(0) translateY(0) rotateX(0deg) rotate("+rot+"deg)",filter:"blur(0)"}
      ],{duration:1150,easing:EASE,fill:"backwards"});
    }
  });
},{threshold:.06,rootMargin:'0px 0px -10% 0px'});
$$(".reveal-card").forEach(function(el){io.observe(el)});
function updateDots(){
  var dots=$("#workDots");
  var show=currentPage==="works"&&window.scrollY>window.innerHeight*.55;
  dots.classList.toggle("show",!!show);
  if(!show)return;
  var vh=window.innerHeight,best=0,bestD=1e9;
  $$(".work-row").forEach(function(row,i){
    var r=row.getBoundingClientRect();
    var d=Math.abs(r.top+r.height/2-vh/2);
    if(d<bestD){bestD=d;best=i}
  });
  $$("#workDots button").forEach(function(b,i){b.classList.toggle("on",i===best)});
}
$$("#workDots button").forEach(function(b){
  b.addEventListener("click",function(){
    var row=$$(".work-row")[+b.dataset.dot];
    if(row)row.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
  });
});
var PAGES=["works","profile","skills","numbers","news"];
var PAGE_META={works:["Works","01 — WORKS","WORKS"],profile:["Profile","02 — PROFILE","PROFILE"],
  skills:["Skills","03 — SKILLS","SKILLS"],numbers:["Numbers","04 — NUMBERS","NUMBERS"],news:["News","05 — NEWS","NEWS"]};
/* 背景の線文字を、画面幅から左右8pxずつ空けた幅いっぱいに収める。
   単語ごとに文字数が違う（NEWS〜PROFILE）ため、実測してフォントサイズを合わせる */
var bgWordEl=$("#bgWord");
var bgMeasureCtx=document.createElement("canvas").getContext("2d");
function fitBgWord(){
  var target=bgWordEl.clientWidth, text=bgWordEl.textContent;
  if(!target||!text)return;
  bgWordEl.style.fontSize="100px";
  bgWordEl.style.transform="translateY(-50%)";
  var range=document.createRange();
  range.selectNodeContents(bgWordEl);
  var advance=range.getBoundingClientRect().width;
  if(range.detach)range.detach();
  if(!(advance>0))return;
  /* 文字の送り幅ではなく、線が実際に描かれる幅（左右の余白を除いた実描画幅）で合わせる。
     線の太さ1.5pxが外側へ半分ずつはみ出す分を差し引き、線の外端が左右8pxに収まるようにする */
  bgMeasureCtx.font="900 100px Archivo,sans-serif";
  if("letterSpacing" in bgMeasureCtx)bgMeasureCtx.letterSpacing="0px";
  var m=bgMeasureCtx.measureText(text);
  if(typeof m.actualBoundingBoxLeft!=="number"||typeof m.actualBoundingBoxRight!=="number"){
    bgWordEl.style.fontSize=(100*(target-2)/advance)+"px";
    return;
  }
  var inkLeft=-m.actualBoundingBoxLeft;
  /* canvas側で字間が効かない環境では、実測の送り幅との差分だけ右端を補正する */
  var inkRight=m.actualBoundingBoxRight+(advance-m.width);
  var inkWidth=inkRight-inkLeft;
  if(!(inkWidth>0))return;
  var scale=(target-1.5)/inkWidth;
  bgWordEl.style.fontSize=(100*scale)+"px";
  /* 中央寄せは送り幅基準なので、実描画の左端が余白8pxの位置に来るよう横へずらす */
  var shift=0.75-((target-advance*scale)/2+inkLeft*scale);
  bgWordEl.style.transform="translateY(-50%) translateX("+shift.toFixed(2)+"px)";
}
fitBgWord();
window.addEventListener("resize",fitBgWord);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitBgWord);
var transitioning=false;
function movePillTo(page,animate){
  var btn=$('#mainNav button[data-go="'+page+'"]'), pill=$("#navPill");
  if(!btn)return;
  if(!animate)pill.style.transition="none";
  pill.style.width=btn.offsetWidth+"px";
  pill.style.transform="translateX("+(btn.offsetLeft-5)+"px)";
  if(!animate)requestAnimationFrame(function(){pill.style.transition=""});
}
function movePill(animate){movePillTo(currentPage,animate)}
var ANIM_SEL=".sec-head,.hero-stage,.hero .orb,.work,.portrait,.lead,.fact,.hobby,.legend,.chips,.skill,.numbers-intro,.stat,.num-head,.num-card,.mile,.workflow,.numbers-marquee,.news,.more-btn";
function pageEls(page){
  return $$("#page-"+page+" "+ANIM_SEL.split(",").join(",#page-"+page+" "))
    .filter(function(el){return !el.classList.contains("hide")});
}
function inView(el,margin){
  var r=el.getBoundingClientRect();
  return r.bottom>-(margin||0)&&r.top<window.innerHeight+(margin||0)&&r.height>0;
}
function popExtras(el,delay){
  if(el.classList.contains("sec-head")){
    $$(".ch",el).forEach(function(ch,i){
      ch.animate([
        {opacity:0,transform:"translateY(46px) rotate(9deg)"},
        {opacity:1,transform:"translateY(-4px) rotate(-2deg)",offset:.72},
        {opacity:1,transform:"none"}
      ],{duration:680,delay:delay+i*46,easing:EASE,fill:"backwards"});
    });
    var rule=el.querySelector(".rule");
    if(rule)rule.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],
      {duration:820,delay:delay+120,easing:EASE,fill:"backwards"});
  }
  if(el.classList.contains("hobby")){
    var orb=el.querySelector(".h-orb");
    if(orb)orb.animate([
      {transform:"scale(.3) rotate(-32deg)",opacity:0},
      {transform:"scale(1.14) rotate(7deg)",opacity:1,offset:.7},
      {transform:"none",opacity:1}
    ],{duration:680,delay:delay+160,easing:EASE,fill:"backwards"});
    var ghost=el.querySelector(".h-ghost");
    if(ghost)ghost.animate([
      {transform:"translateX(-46px)",opacity:0},
      {transform:"none",opacity:1}
    ],{duration:820,delay:delay+220,easing:EASE,fill:"backwards"});
  }
  if(el.classList.contains("stat")){
    var chip=el.querySelector(".stat-chip");
    if(chip)chip.animate([
      {transform:"scale(.4) rotate(-18deg)",opacity:0},
      {transform:"scale(1.16) rotate(5deg)",opacity:1,offset:.7},
      {transform:"none",opacity:1}
    ],{duration:600,delay:delay+120,easing:EASE,fill:"backwards"});
    var lghost=el.querySelector(".stat-ghost");
    if(lghost)lghost.animate([
      {transform:"translateX(44px)",opacity:0},
      {transform:"none",opacity:1}
    ],{duration:820,delay:delay+200,easing:EASE,fill:"backwards"});
  }
  if(el.classList.contains("skill")){
    $$(".stars span",el).forEach(function(st,i){
      st.animate([
        {opacity:0,transform:"scale(0) rotate(-70deg)"},
        {opacity:1,transform:"scale(1.45) rotate(12deg)",offset:.7},
        {opacity:1,transform:"none"}
      ],{duration:480,delay:delay+220+i*90,easing:EASE,fill:"backwards"});
    });
    var ic=el.querySelector(".ic");
    if(ic)ic.animate([
      {transform:"scale(.4) rotate(-24deg)",opacity:0},
      {transform:"scale(1.12) rotate(6deg)",opacity:1,offset:.7},
      {transform:"none",opacity:1}
    ],{duration:620,delay:delay+90,easing:EASE,fill:"backwards"});
  }
}
function enterEls(els,dir){
  els.slice(0,22).forEach(function(el,i){
    var delay=Math.min(i,16)*52;
    el.classList.remove("pre"); el.dataset.done="1";
    el.animate([
      {opacity:0,translate:(dir*110)+"px 74px",rotate:(dir*3.2)+"deg",scale:".94",filter:"blur(9px)"},
      {opacity:1,translate:(dir*-8)+"px -6px",rotate:(dir*-.7)+"deg",scale:"1.008",filter:"blur(0)",offset:.74},
      {opacity:1,translate:"0px 0px",rotate:"0deg",scale:"1",filter:"blur(0)"}
    ],{duration:900,delay:delay,easing:EASE,fill:"backwards"});
    popExtras(el,delay);
  });
}
var revealIO=new IntersectionObserver(function(entries){
  var batch=entries.filter(function(en){return en.isIntersecting});
  batch.forEach(function(en,i){
    var el=en.target; revealIO.unobserve(el);
    if(el.dataset.done)return;
    el.dataset.done="1"; el.classList.remove("pre");
    if(reduced)return;
    var delay=Math.min(i,10)*70;
    el.animate([
      {opacity:0,translate:"0px 64px",rotate:(i%2?2.4:-2.4)+"deg",scale:".955",filter:"blur(7px)"},
      {opacity:1,translate:"0px -5px",rotate:(i%2?-.6:.6)+"deg",scale:"1.006",filter:"blur(0)",offset:.74},
      {opacity:1,translate:"0px 0px",rotate:"0deg",scale:"1",filter:"blur(0)"}
    ],{duration:880,delay:delay,easing:EASE,fill:"backwards"});
    popExtras(el,delay);
  });
},{threshold:.08,rootMargin:"0px 0px -6% 0px"});
function armReveals(page){
  if(reduced)return;
  pageEls(page).forEach(function(el){
    if(el.dataset.done||el.classList.contains("work"))return;
    if(inView(el,40))return;
    el.classList.add("pre");
    revealIO.observe(el);
  });
}
function activate(page){
  $$(".page").forEach(function(p){p.classList.toggle("active",p.id==="page-"+page)});
  $$("#mainNav button").forEach(function(b){b.classList.toggle("on",b.dataset.go===page)});
  currentPage=page;
  document.body.dataset.theme=page;
  /* 背景の線文字は消さずに単語だけ差し替えて、幅に合わせ直す */
  bgWordEl.textContent=PAGE_META[page][2];
  fitBgWord();
  pageEls(page).forEach(function(el){
    el.getAnimations().forEach(function(a){a.cancel()});
  });
  window.scrollTo(0,0); lastY=0;
  $("#progress").style.width="0%";
  movePill(true); collectDepth(); updateDots();
}
function go(page){
  if(page===currentPage){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});return}
  if(transitioning)return;
  if(reduced){activate(page);return}
  transitioning=true;
  var dir=PAGES.indexOf(page)>PAGES.indexOf(currentPage)?1:-1;
  movePillTo(page,true);
  $$("#mainNav button").forEach(function(b){b.classList.toggle("on",b.dataset.go===page)});
  var out=pageEls(currentPage).filter(function(el){return inView(el,60)});
  out.forEach(function(el,i){
    el.animate([
      {opacity:1,translate:"0px 0px",rotate:"0deg",scale:"1",filter:"blur(0)"},
      {opacity:0,translate:(dir*-130)+"px -54px",rotate:(dir*-3.6)+"deg",scale:".93",filter:"blur(10px)"}
    ],{duration:540,delay:Math.min(i,14)*34,easing:EASE2,fill:"forwards"});
  });
  /* 背景の線文字は遷移中も消さず常時表示する（単語の差し替えは activate 内） */
  setTimeout(function(){
    activate(page);
    var incoming=pageEls(page).filter(function(el){return inView(el,80)});
    enterEls(incoming,dir);
    armReveals(page);
    setTimeout(function(){transitioning=false},950);
  },620);
}
$$("[data-go]").forEach(function(b){
  b.addEventListener("click",function(){go(b.dataset.go)});
});
var detail=$("#detail"), sheet=$("#detailSheet"), dscroll=$("#detailScroll");
var lastTrigger=null, detailOpen=false, detailClosing=false, detailGen=0, flipCloneEl=null, flipHeroImg=null, hiddenBox=null, flipRings=[];
/* 開閉の動きはこのページのモチーフ（円形オーブ・同心円リング・奥行き）から組み立てたもの:
   開く時はカードが手前へ浮き上がり、中心からテーマ色のリングが波紋のように広がる。
   画像は緩やかな弧を描いてヒーロー位置へ滑り込み、シートは下から浮上してくる。
   閉じる時はリングがカードへ収束し、画像が元のカードへ戻って収まる */
var CALM_OUT="cubic-bezier(.25,.75,.3,1)", CALM_INOUT="cubic-bezier(.45,.05,.2,1)";
var T_LIFT=260, T_GLIDE=640;
function clearFlip(){
  if(flipCloneEl){flipCloneEl.remove();flipCloneEl=null}
  flipRings.forEach(function(r){r.remove()}); flipRings=[];
  if(flipHeroImg){flipHeroImg.style.visibility="";flipHeroImg=null}
}
function spawnRings(cx,cy,size,contract){
  [""," r2"," r3"].forEach(function(cls,i){
    var ring=document.createElement("div");
    ring.className="flip-ring"+cls; ring.setAttribute("aria-hidden","true");
    ring.style.left=(cx-size/2)+"px"; ring.style.top=(cy-size/2)+"px";
    ring.style.width=size+"px"; ring.style.height=size+"px";
    document.body.appendChild(ring); flipRings.push(ring);
    ring.animate(contract?[
      {transform:"scale(2.3) rotate(0deg)",opacity:0},
      {transform:"scale(1.25) rotate("+(i%2?-14:14)+"deg)",opacity:.5,offset:.55},
      {transform:"scale(.62) rotate("+(i%2?-24:24)+"deg)",opacity:0}
    ]:[
      {transform:"scale(.55) rotate(0deg)",opacity:.55},
      {transform:"scale(2.6) rotate("+(i%2?-20:20)+"deg)",opacity:0}
    ],{duration:contract?640:820,delay:i*110,easing:CALM_OUT,fill:"both"});
  });
}
function restoreBox(){
  if(hiddenBox){hiddenBox.style.visibility="";hiddenBox=null}
}
function triggerAngle(img){
  var btn=img.closest("button"); if(!btn)return 0;
  var cs=getComputedStyle(btn), angle=0;
  if(cs.rotate&&cs.rotate!=="none")angle+=parseFloat(cs.rotate)||0;
  if(cs.transform&&cs.transform!=="none"){
    var m=cs.transform.match(/matrix(?:3d)?\(([^)]+)\)/);
    if(m){
      var v=m[1].split(",").map(parseFloat);
      if(v.length>=2)angle+=Math.atan2(v[1],v[0])*180/Math.PI;
    }
  }
  return angle;
}
function imgScale(img){
  var t=getComputedStyle(img).transform;
  if(t&&t!=="none"){
    var m=t.match(/matrix(?:3d)?\(([^)]+)\)/);
    if(m){var v=m[1].split(",").map(parseFloat); if(v.length&&isFinite(v[0])&&v[0]>0)return v[0]}
  }
  return 1;
}
function cancelAnims(els){
  els.forEach(function(el){if(el)el.getAnimations().forEach(function(a){a.cancel()})});
}
/* 傾いたヒーロー画像の中心・実寸・角度。外接矩形ではなく回転前の寸法で着地させる */
function heroGeom(box){
  var r=box.getBoundingClientRect(), angle=0, cs=getComputedStyle(box);
  if(cs.transform&&cs.transform!=="none"){
    var m=cs.transform.match(/matrix(?:3d)?\(([^)]+)\)/);
    if(m){var v=m[1].split(",").map(parseFloat); if(v.length>=2)angle=Math.atan2(v[1],v[0])*180/Math.PI}
  }
  return {cx:r.left+r.width/2,cy:r.top+r.height/2,
    w:box.offsetWidth||r.width,h:box.offsetHeight||r.height,angle:angle,
    radius:parseFloat(cs.borderTopLeftRadius)||28};
}
function openDetail(html,triggerImg){
  var gen=++detailGen;
  lastTrigger=triggerImg; detailOpen=true; detailClosing=false;
  clearFlip(); restoreBox();
  var backdrop=$("#detail .backdrop"), closeBtn=sheet.querySelector(".close");
  var mainEl=document.querySelector("main"), headerEl=document.querySelector("header");
  cancelAnims([backdrop,sheet,closeBtn,mainEl,headerEl]);
  dscroll.innerHTML=html; dscroll.scrollTop=0;
  detail.style.display="block";
  document.body.style.overflow="hidden";
  document.body.classList.add("modal-open");
  if(reduced){
    backdrop.style.opacity=1; sheet.style.opacity=1;
    closeBtn.focus({preventScroll:true}); return;
  }
  backdrop.style.opacity=""; sheet.style.opacity="";
  var heroImg=dscroll.querySelector(".dhero img");
  /* シートを動かす前に静止状態を測る。着地位置と傾きはここで確定させる */
  var heroBox=heroImg?heroImg.closest(".dhero"):null;
  var to=heroBox?heroGeom(heroBox):null; var heroRadius=to?to.radius:28;
  backdrop.animate([{opacity:0},{opacity:1}],{duration:600,easing:"ease-out",fill:"forwards"});
  /* 背景は奥へ少し沈んで消える（ぼけは backdrop の blur が担う） */
  if(mainEl)mainEl.animate([
    {opacity:1,transform:"scale(1) translateY(0)"},
    {opacity:0,transform:"scale(.982) translateY(10px)"}
  ],{duration:520,delay:30,easing:CALM_INOUT,fill:"forwards"});
  if(headerEl)headerEl.animate([
    {opacity:1,transform:"scale(1)"},
    {opacity:0,transform:"scale(.98)"}
  ],{duration:420,easing:CALM_INOUT,fill:"forwards"});
  /* シートは下から浮上してくる。画像が滑り込む間はヒーロー部分だけ空けておく */
  sheet.animate([
    {opacity:0,transform:"translateY(38px) scale(.986)"},
    {opacity:1,transform:"translateY(0) scale(1)"}
  ],{duration:720,delay:170,easing:CALM_OUT,fill:"both"});
  if(triggerImg&&heroImg&&to&&to.w>0){
    var box=triggerImg.closest(".card")||triggerImg.closest("button")||triggerImg;
    var r=box.getBoundingClientRect();
    var sw=box.offsetWidth||r.width, sh=box.offsetHeight||r.height;
    var cx=r.left+r.width/2, cy=r.top+r.height/2;
    var angle=triggerAngle(triggerImg);
    var radius=parseFloat(getComputedStyle(box).borderTopLeftRadius)||24;
    var from={left:(cx-sw/2)+"px",top:(cy-sh/2)+"px",width:sw+"px",height:sh+"px",
      borderRadius:radius+"px"};
    var land={left:(to.cx-to.w/2)+"px",top:(to.cy-to.h/2)+"px",width:to.w+"px",height:to.h+"px",
      borderRadius:heroRadius+"px"};
    heroBox.style.visibility="hidden"; flipHeroImg=heroBox;
    box.style.visibility="hidden"; hiddenBox=box;
    var clone=document.createElement("div");
    clone.id="flipClone"; clone.setAttribute("aria-hidden","true");
    var cimg=document.createElement("img");
    cimg.src=triggerImg.src; cimg.alt="";
    var s0=imgScale(triggerImg);
    cimg.style.transform="scale("+s0+")";
    clone.appendChild(cimg);
    clone.style.left=from.left; clone.style.top=from.top;
    clone.style.width=from.width; clone.style.height=from.height;
    clone.style.borderRadius=from.borderRadius;
    document.body.appendChild(clone); flipCloneEl=clone;
    /* カード中心からリングが波紋のように広がる */
    spawnRings(cx,cy,Math.min(sw,sh)*.92,false);
    /* 浮き上がってから、緩やかな弧を描いてヒーローへ滑り込む */
    clone.animate([
      {transform:"rotate("+angle+"deg) translateY(0) scale(1)",offset:0},
      {transform:"rotate("+(angle+(to.angle-angle)*.35)+"deg) translateY(-14px) scale(1.035)",offset:T_LIFT/(T_LIFT+T_GLIDE)},
      {transform:"rotate("+(angle+(to.angle-angle)*.75)+"deg) translateY(-24px) scale(1.014)",offset:.68},
      {transform:"rotate("+to.angle+"deg) translateY(0) scale(1)",offset:1}
    ],{duration:T_LIFT+T_GLIDE,easing:CALM_INOUT,fill:"forwards"});
    clone.animate([
      {boxShadow:"0 12px 28px rgba(0,0,0,.10)"},
      {boxShadow:"0 24px 44px rgba(0,0,0,.16)",offset:.4},
      {boxShadow:"0 14px 30px rgba(0,0,0,.14),0 4px 10px rgba(0,0,0,.08)"}
    ],{duration:T_LIFT+T_GLIDE,easing:CALM_INOUT,fill:"forwards"});
    var glide=clone.animate([from,land],
      {duration:T_GLIDE,delay:T_LIFT,easing:CALM_INOUT,fill:"both"});
    /* カード内の拡大分を戻し、着地で実画像とぴったり重ねる */
    cimg.animate([{transform:"scale("+s0+")"},{transform:"scale(1)"}],
      {duration:T_GLIDE,delay:T_LIFT,easing:CALM_INOUT,fill:"both"});
    glide.onfinish=function(){if(gen===detailGen)clearFlip()};
  }
  var body=dscroll.querySelector(".behind-body");
  if(body)body.animate([
    {opacity:0,transform:"translateY(20px)"},{opacity:1,transform:"translateY(0)"}
  ],{duration:580,delay:520,easing:CALM_OUT,fill:"backwards"});
  closeBtn.animate([
    {opacity:0,transform:"scale(.82) rotate(-14deg)"},
    {opacity:1,transform:"scale(1) rotate(0deg)"}
  ],{duration:460,delay:640,easing:CALM_OUT,fill:"backwards"});
  closeBtn.focus({preventScroll:true});
}
function closeDetail(){
  if(!detailOpen)return; detailOpen=false; detailClosing=true;
  var gen=++detailGen;
  clearFlip(); restoreBox();
  var backdrop=$("#detail .backdrop");
  var mainEl=document.querySelector("main"), headerEl=document.querySelector("header");
  if(reduced){
    cancelAnims([backdrop,sheet,mainEl,headerEl]);
    backdrop.style.opacity=""; sheet.style.opacity="";
    detail.style.display="none"; detailClosing=false;
    document.body.style.overflow="";
    document.body.classList.remove("modal-open");
    return;
  }
  /* 開く途中でも現在値から戻し、跳ねさせない */
  var mo=mainEl?parseFloat(getComputedStyle(mainEl).opacity):1;
  var ho=headerEl?parseFloat(getComputedStyle(headerEl).opacity):1;
  var bo=parseFloat(getComputedStyle(backdrop).opacity);
  var so=parseFloat(getComputedStyle(sheet).opacity);
  if(!isFinite(bo))bo=1; if(!isFinite(so))so=1;
  /* アニメーションを止めても見た目が跳ねないよう、現在値をインラインへ移してから測る */
  backdrop.style.opacity=bo; sheet.style.opacity=so;
  cancelAnims([backdrop,sheet,mainEl,headerEl]);
  var heroImg=dscroll.querySelector(".dhero img");
  var box=lastTrigger?(lastTrigger.closest(".card")||lastTrigger.closest("button")):null;
  var sr=sheet.getBoundingClientRect();
  var hr=heroImg?heroImg.getBoundingClientRect():null;
  var br=box?box.getBoundingClientRect():null;
  var canFlip=!!(heroImg&&box&&hr&&br&&hr.width>0&&br.width>0
    &&hr.top>=sr.top-2&&hr.bottom<=window.innerHeight+2
    &&br.bottom>0&&br.top<window.innerHeight);
  if(mainEl)mainEl.animate([
    {opacity:mo,transform:"scale("+(1-.018*(1-mo))+") translateY("+(10*(1-mo))+"px)"},
    {opacity:1,transform:"scale(1) translateY(0)"}
  ],{duration:560,delay:110,easing:CALM_OUT,fill:"both"});
  if(headerEl)headerEl.animate([
    {opacity:ho,transform:"scale("+(1-.02*(1-ho))+")"},
    {opacity:1,transform:"scale(1)"}
  ],{duration:460,delay:130,easing:CALM_OUT,fill:"both"});
  backdrop.animate([{opacity:bo},{opacity:0}],
    {duration:560,delay:60,easing:"ease-out",fill:"both"});
  function finishClose(){
    if(gen!==detailGen)return;
    detail.style.display="none"; detailClosing=false;
    document.body.style.overflow="";
    document.body.classList.remove("modal-open");
    clearFlip(); restoreBox();
    cancelAnims([backdrop,sheet,mainEl,headerEl]);
    backdrop.style.opacity=""; sheet.style.opacity="";
  }
  if(canFlip){
    /* 画像が元のカードへ弧を描いて戻り、リングがカードへ収束する */
    var heroBox=heroImg?heroImg.closest(".dhero"):null;
    var hg=heroBox?heroGeom(heroBox):null; var heroRadius=hg?hg.radius:28;
    var sw=box.offsetWidth||br.width, sh=box.offsetHeight||br.height;
    var cx=br.left+br.width/2, cy=br.top+br.height/2;
    var angle=triggerAngle(lastTrigger);
    var radius=parseFloat(getComputedStyle(box).borderTopLeftRadius)||24;
    var from={left:(hg.cx-hg.w/2)+"px",top:(hg.cy-hg.h/2)+"px",width:hg.w+"px",height:hg.h+"px",
      borderRadius:heroRadius+"px"};
    var land={left:(cx-sw/2)+"px",top:(cy-sh/2)+"px",width:sw+"px",height:sh+"px",
      borderRadius:radius+"px"};
    heroBox.style.visibility="hidden"; flipHeroImg=heroBox;
    box.style.visibility="hidden"; hiddenBox=box;
    var clone=document.createElement("div");
    clone.id="flipClone"; clone.setAttribute("aria-hidden","true");
    var cimg=document.createElement("img");
    cimg.src=lastTrigger.src; cimg.alt="";
    clone.appendChild(cimg);
    clone.style.left=from.left; clone.style.top=from.top;
    clone.style.width=from.width; clone.style.height=from.height;
    clone.style.borderRadius=from.borderRadius;
    document.body.appendChild(clone); flipCloneEl=clone;
    spawnRings(cx,cy,Math.min(sw,sh)*.92,true);
    sheet.animate([
      {opacity:so,transform:"translateY(0) scale(1)"},
      {opacity:0,transform:"translateY(30px) scale(.988)"}
    ],{duration:540,delay:80,easing:CALM_INOUT,fill:"both"});
    clone.animate([
      {transform:"rotate("+hg.angle+"deg) translateY(0) scale(1)",offset:0},
      {transform:"rotate("+(hg.angle+(angle-hg.angle)*.65)+"deg) translateY(-20px) scale(1.018)",offset:.45},
      {transform:"rotate("+angle+"deg) translateY(0) scale(1)",offset:1}
    ],{duration:660,delay:50,easing:CALM_INOUT,fill:"both"});
    clone.animate([
      {boxShadow:"0 14px 30px rgba(0,0,0,.14),0 4px 10px rgba(0,0,0,.08)"},
      {boxShadow:"0 24px 44px rgba(0,0,0,.16)",offset:.45},
      {boxShadow:"0 12px 28px rgba(0,0,0,.10)"}
    ],{duration:660,delay:50,easing:CALM_INOUT,fill:"both"});
    var back=clone.animate([from,land],
      {duration:660,delay:50,easing:CALM_INOUT,fill:"both"});
    cimg.animate([{transform:"scale(1)"},{transform:"scale("+imgScale(lastTrigger)+")"}],
      {duration:660,delay:50,easing:CALM_INOUT,fill:"both"});
    back.onfinish=finishClose;
  }else{
    /* ヒーローが見えていない時は、シートが沈んで消えるだけにする */
    var anim=sheet.animate([
      {opacity:so,transform:"translateY(0) scale(1)"},
      {opacity:0,transform:"translateY(34px) scale(.986)"}
    ],{duration:520,easing:CALM_INOUT,fill:"both"});
    anim.onfinish=finishClose;
  }
  if(lastTrigger&&lastTrigger.closest("button"))lastTrigger.closest("button").focus({preventScroll:true});
}
$$("#detail [data-close]").forEach(function(el){el.addEventListener("click",closeDetail)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeDetail()});
$$(".work").forEach(function(b){
  b.addEventListener("click",function(){
    /* モーダルの中身は対応作品の制作過程など（WORKS と BEHIND は同順・全5件） */
    var i=+b.dataset.w, w=WORKS[i], bh=BEHIND[i];
    /* シート自体が作品カードになるため、作品色をシートにも渡す */
    sheet.style.setProperty("--bc",bh.color);
    sheet.style.setProperty("--bc2",bh.color2);
    openDetail('<div class="dhero" style="--bc:'+bh.color+';--bc2:'+bh.color2+'"><img src="'+w.img+'" alt="'+w.name+'"></div>'
      +behindBodyHTML(bh,i,"W"), b.querySelector(".card img"));
  });
});
var modeToggle=$("#modeToggle");
function syncMode(){
  var dark=document.documentElement.dataset.mode==="dark";
  modeToggle.setAttribute("aria-checked",dark?"true":"false");
  modeToggle.setAttribute("aria-label",dark?"ライトモードに切り替え":"ダークモードに切り替え");
  modeToggle.title=dark?"ライトモード":"ダークモード";
  var tc=$("#themeColor"); if(tc)tc.setAttribute("content",dark?"#0b1020":"#fbfcfe");
}
modeToggle.addEventListener("click",function(){
  var root=document.documentElement;
  root.classList.add("mode-anim");
  root.dataset.mode=root.dataset.mode==="dark"?"light":"dark";
  syncMode();
  setTimeout(function(){root.classList.remove("mode-anim")},520);
});
syncMode();
collectDepth(); movePill(false); armReveals(currentPage);
requestAnimationFrame(frame);
window.addEventListener("load",function(){movePill(false)});
setTimeout(function(){movePill(false)},600);
(function intro(){
  var loader=$("#loader");
  if(reduced){loader.remove();return}
  setTimeout(function(){
    loader.animate([
      {transform:"translateY(0) rotate(0deg)",borderRadius:"0 0 0 0"},
      {transform:"translateY(-104%) rotate(-2.4deg)",borderRadius:"0 0 46% 46%"}
    ],{duration:760,easing:EASE2,fill:"forwards"}).onfinish=function(){loader.remove()};
    setTimeout(function(){if(loader.parentNode)loader.remove()},1500);
    var stage=$("#heroStage");
    stage.animate([
      {opacity:0,scale:".86",filter:"blur(8px)"},
      {opacity:1,scale:"1",filter:"blur(0)"}
    ],{duration:900,delay:140,easing:EASE,fill:"backwards"});
    $$(".hero .orb").forEach(function(el,i){
      el.animate([{opacity:0,scale:".3"},{opacity:1,scale:"1"}],
        {duration:750,delay:300+i*110,easing:EASE,fill:"backwards"});
    });
  },520);
})();
