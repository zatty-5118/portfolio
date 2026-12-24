import portfolio from '/public/images/workList/thumbnail/portfolio.jpg';
import blog from '/public/images/workList/thumbnail/blog.jpg';
import gptdoc from '/public/images/workList/thumbnail/gptdoc.jpg';
import storybook from '/public/images/workList/thumbnail/storybook.jpg';
import sentchat from '/public/images/workList/thumbnail/sentchat.jpg';
import genshin from '/public/images/workList/thumbnail/genshin.jpg';
import genshinCardDuel from '/public/images/workList/thumbnail/genshin-card-duel.jpg';

// 制作物データ。文言・色は本体デザインの記載どおり
// detail はモーダル（制作過程・使った技術・苦労した点）の内容
export const workData = [
  {
    name: "ポートフォリオ",
    image: portfolio,
    categoryLabel: "Web site, Next.js",
    color: "#111111",
    url: "https://zatty-5118.github.io/portfolio/",
    detail: {
      title: "ポートフォリオ",
      english: "PORTFOLIO",
      category: "WEB SITE",
      color: "#2b3a55",
      subColor: "#1d9bf0",
      url: "https://zatty-5118.github.io/portfolio/",
      lead: "このサイトの原点です。制作物・スキル・ニュースをまとめた、Next.jsベースのポートフォリオとして2024年4月に開設しました。",
      processList: [
        { title: "開設と土台づくり", text: "Next.jsの環境構築から、SSGで静的ページを生成する構成で開設しました。" },
        { title: "情報の整理", text: "Work Listに制作期間を追加するなど、作品の見せ方と情報量のバランスを調整しました。" },
        { title: "リニューアルと更新", text: "2024年9月と2025年3月にデザインをリニューアルし、スキルと制作物を継続して更新しています。" },
      ],
      techList: ["Next.js", "SSG", "GitHub"],
      struggle: "制作物・スキル・ニュースと情報が増えるほど、一覧の見通しと更新のしやすさの両立が難しくなります。スキルは自己評価の粒度を揃え、初めて見る人にも伝わる形に整えることを意識しました。",
    },
  },
  {
    name: "ブログ",
    image: blog,
    categoryLabel: "Blog, Astro.js",
    color: "#1d9bf0",
    url: "https://zatty-5118.github.io/blog/",
    detail: {
      title: "ブログ",
      english: "BLOG",
      category: "BLOG",
      color: "#1d9bf0",
      subColor: "#10a070",
      url: "https://zatty-5118.github.io/blog/",
      lead: "Astro.jsとNotion APIを活用したブログです。2024年4月に開設し、旅行記や技術記事を投稿しています。",
      processList: [
        { title: "Notionを記事管理に", text: "記事はNotionで書き、Notion API経由で取得してAstro.jsで静的ページを生成する構成にしました。" },
        { title: "デザインリニューアル", text: "2024年9月と2025年3月にデザインを刷新し、写真の多い旅行記でも読みやすいレイアウトにしました。" },
        { title: "記事検索の追加", text: "記事が増えてきた2025年8月に検索機能を追加し、過去記事を探しやすくしました。" },
      ],
      techList: ["Astro.js", "Notion API", "記事検索"],
      struggle: "Notionのデータ構造をブログ表示用に整える変換と、写真の多い旅行記でも表示が重くならない工夫に苦労しました。更新が面倒にならない仕組みにすることが、続けるための一番の設計でした。",
    },
  },
  {
    name: "GPT出力制御プロジェクト",
    image: gptdoc,
    categoryLabel: "AI, ChatGPT",
    color: "#10a070",
    detail: {
      title: "GPT出力制御プロジェクト",
      english: "GPT CONTROL",
      category: "AI PROJECT",
      color: "#10a070",
      subColor: "#0ea5b7",
      lead: "GPTの出力制御に取り組んだプロジェクトです。再現性の高いプロンプト設計や、出力特性を理解した制御手法を扱っています。",
      processList: [
        { title: "出力特性の把握", text: "同じ指示でも出力が揺れる条件を洗い出し、どこが不安定なのかを切り分けました。" },
        { title: "プロンプト設計", text: "条件を言語化し、意図した形式で返ってくるようプロンプトの構造を組み立てました。" },
        { title: "再現性の検証", text: "繰り返し実行して結果のばらつきを確認し、安定するまで調整を重ねました。" },
      ],
      techList: ["ChatGPT", "プロンプト設計", "AI"],
      struggle: "相手が確率的に動くぶん、「たまたま上手くいった」と「再現できる」の区別が難しく、検証の回し方そのものを設計する必要がありました。出力特性を理解したうえで制御する姿勢が、業務効率化にも活きています。",
    },
  },
  {
    name: "Storybook",
    image: storybook,
    categoryLabel: "UI catalog, React",
    color: "#ff4785",
    url: "https://zatty-5118.github.io/storybook/",
    detail: {
      title: "Storybook",
      english: "STORYBOOK",
      category: "UI CATALOG",
      color: "#ff4785",
      subColor: "#f5a623",
      url: "https://zatty-5118.github.io/storybook/",
      lead: "Vite × React × Storybookで作成したUIカタログ集です。2025年7月に公開しました。",
      processList: [
        { title: "コンポーネントの切り出し", text: "UIを再利用できる単位に切り分け、Reactコンポーネントとして整理しました。" },
        { title: "カタログ化", text: "Storybookに状態のバリエーションを並べ、見た目を確認しながら開発できる形にしました。" },
        { title: "公開と振り返り", text: "2025年7月に公開し、整備の過程はブログ記事「個人開発でUIカタログを整備した話」にもまとめました。" },
      ],
      techList: ["Vite", "React", "Storybook"],
      struggle: "切り分ける粒度が細かすぎると管理が煩雑になり、粗すぎると再利用できません。実装とカタログの内容がずれないよう、コンポーネントの責務を意識して設計しました。",
    },
  },
  {
    name: "SentChat",
    image: sentchat,
    categoryLabel: "Web app",
    color: "#7050f0",
    detail: {
      title: "SentChat",
      english: "SENTCHAT",
      category: "WEB APP",
      color: "#7050f0",
      subColor: "#1d9bf0",
      lead: "チャットをテーマにしたWebアプリケーションです。会話の流れを中心に据えたUIづくりに取り組みました。",
      processList: [
        { title: "チャットUIの設計", text: "メッセージの流れが一目で追えるレイアウトと、入力まわりの導線を設計しました。" },
        { title: "送受信の実装", text: "送信から表示までの流れを実装し、会話が途切れない操作感を目指しました。" },
        { title: "表示の調整", text: "長い文章や連続した投稿でも崩れないよう、吹き出しと余白のバランスを整えました。" },
      ],
      techList: ["Webアプリ", "UI設計", "JavaScript"],
      struggle: "チャットは単純に見えて、入力・表示・スクロール位置の連携が少しずれるだけで使いにくくなります。会話のリズムを邪魔しない細部——余白や行間、送信直後の見え方——の調整に時間をかけました。",
    },
  },
  {
    name: "原神管理アプリ",
    image: genshin,
    categoryLabel: "Web app, Cloudflare",
    color: "#2b4acb",
    detail: {
      title: "原神管理アプリ",
      english: "GENSHIN APP",
      category: "WEB APP",
      color: "#1b2a6b",
      subColor: "#f5a623",
      lead: "原神の育成キャラや編成を登録・管理できるWebアプリです。キャラの育成状況やパーティー編成、編成ごとのDPSに加え、幻想シアターや幽境の激戦への適性まで一元管理できます。",
      processList: [
        { title: "キャラと編成の管理", text: "キャラの登録・編集・削除に対応し、レベルや凸数、天賦、武器、聖遺物、育成優先度まで記録できるようにしました。登録したキャラからパーティーを作成・編集でき、編成の並び替えやキャラ名での絞り込みにも対応しています。" },
        { title: "DPSシミュレーションとコンテンツ判定", text: "編成ごとにローテーションを組み、全体DPSや個人DPS、行動別・元素反応別の内訳を確認できます。バフやデバフの持続時間、元素付着、裏からの継続攻撃まで時刻ごとに処理し、実測値と照合しながら編成ごとにシミュレーションを重ねて計算の正確性を高めました。今月・来月の幻想シアターの挑戦可否や、幽境の激戦のボスごとに使える編成の判定にも対応しています。" },
        { title: "Cloudflare構成とデータ保存", text: "Cloudflare PagesとPages Functionsで構築し、登録データはCloudflare D1、画像はWorkers KVへ保存しています。画像は内容ハッシュで差分だけを更新し、D1の台帳と認証付きAPI、長期ブラウザキャッシュで配信します。ログインはCloudflare Accessで制限し、個人利用のデータを安全に扱える構成にしました。" },
      ],
      techList: ["React", "Cloudflare Pages", "Pages Functions", "Cloudflare D1", "Workers KV"],
      struggle: "最も苦労したのはDPS計算です。同じ編成でも、行動の順番やバフの重なり、元素反応の発生タイミングで結果が大きく変わります。編成ごとにローテーションを再現し、最大ダメージやキャラ別の割合、反応回数まで実測と照合しながら、計算の仕組みそのものを見直し続けました。保存先は、個人利用の規模と無料枠超過時に従量課金ではなく停止する点を重視してD1とWorkers KVを選び、認証やキャッシュまで含めて構成しています。",
    },
  },
  {
    name: "原神 カードデュエル",
    image: genshinCardDuel,
    categoryLabel: "Web game, Next.js",
    color: "#c9a227",
    url: "https://genshin-card-duel.pages.dev/",
    detail: {
      title: "原神 カードデュエル",
      english: "CARD DUEL",
      category: "WEB GAME",
      color: "#151a2e",
      subColor: "#d8b45a",
      url: "https://genshin-card-duel.pages.dev/",
      lead: "原神の七聖召喚をモチーフにした、ブラウザで遊べるカードゲームです。キャラカード3枚とアクションカード20枚でデッキを組み、CPUと対戦できます。",
      processList: [
        { title: "デッキ構築", text: "本家に実装されているキャラ110人と、使えるアクションカード452種からデッキを組めるようにしました。" },
        { title: "対戦ルールの実装", text: "元素ダイス、元素反応、交代、スキルと爆発、CPUの行動まで、ターン制バトルの流れを実装しました。" },
        { title: "公開と調整", text: "Next.js版をCloudflare Pagesへ公開し、スマホとPCの両方でカードの大きさや進行の分かりやすさを調整しました。" },
      ],
      techList: ["Next.js", "React", "Sass", "Cloudflare Pages"],
      struggle: "カードと効果の種類が多いため、状態管理とルール判定の整合性を保つことに苦労しました。地脈異常や反応連鎖のような独自要素も、元の読み合いを複雑にしすぎない形で取り入れています。",
    },
  },
];

// 作品行の装飾写真（位置・大きさ・浮遊の位相）
export const workRowOrbs = [
  [
    { src: "images/decoration/photo_2.webp", alt: "桟橋とヤシの木に沈む夕陽", size: 270, floatPhase: 0.2, style: { right: "5%", top: "4%" } },
    { src: "images/decoration/photo_4.webp", alt: "地球儀と船のオブジェ", size: 140, floatPhase: 1.4, style: { left: "1%", bottom: "8%" } },
  ],
  [
    { src: "images/decoration/photo_5.webp", alt: "青い海と海岸の町並み", size: 300, floatPhase: 0.7, style: { left: "3%", top: "6%" } },
  ],
  [
    { src: "images/decoration/photo_6.webp", alt: "シンガポール・マーライオン", size: 180, floatPhase: 1.9, style: { right: "7%", bottom: "9%" } },
    { src: "images/decoration/photo_9.webp", alt: "青空とビーチ、ホテル群", size: 132, floatPhase: 0.4, style: { right: "27%", top: "2%" } },
  ],
  [
    { src: "images/decoration/photo_1.webp", alt: "夜にライトアップされた城", size: 210, floatPhase: 1.2, style: { left: "5%", bottom: "11%" } },
  ],
  [
    { src: "images/decoration/photo_7.webp", alt: "波打ち際と青い海", size: 200, floatPhase: 0.9, style: { right: "9%", top: "5%" } },
    { src: "images/decoration/photo_8.webp", alt: "満天の星空と天の川", size: 145, floatPhase: 0.3, style: { left: "2%", top: "13%" } },
  ],
  [
    { src: "images/decoration/photo_3.webp", alt: "ハロウィンのカボチャ", size: 180, floatPhase: 1.6, style: { right: "6%", top: "6%" } },
  ],
  [
    { src: "images/decoration/photo_4.webp", alt: "地球儀と船のオブジェ", size: 220, floatPhase: 0.5, style: { right: "6%", top: "5%" } },
    { src: "images/decoration/photo_9.webp", alt: "青空とビーチ、ホテル群", size: 130, floatPhase: 1.1, style: { left: "2%", bottom: "10%" } },
  ],
];
