import portfolio from '/public/images/workList/thumbnail/portfolio.jpg';
import blog from '/public/images/workList/thumbnail/blog.jpg';
import gptdoc from '/public/images/workList/thumbnail/gptdoc.jpg';
import storybook from '/public/images/workList/thumbnail/storybook.jpg';
import sentchat from '/public/images/workList/thumbnail/sentchat.jpg';

// 作品データ。文言は本体デザインの記載どおり
export const workData = [
  {
    id: 'portfolio',
    chipLabel: 'Web site, Next.js',
    arrowColor: '#111111',
    number: 'W.01',
    buttonLabel: 'ポートフォリオ',
    category: 'PORTFOLIO — WEB SITE',
    title: "zatty's Portfolio",
    image: portfolio,
    color: '#2b3a55',
    subColor: '#1d9bf0',
    description: 'このサイトの原点です。制作物・スキル・ニュースをまとめた、Next.jsベースのポートフォリオとして2024年4月に開設しました。',
    stackList: ['Next.js', 'SSG', 'GitHub'],
    url: 'https://zatty-5118.github.io/portfolio/',
    status: 'open',
    stepList: [
      {
        title: '開設と土台づくり',
        text: 'Next.jsの環境構築から、SSGで静的ページを生成する構成で開設しました。',
      },
      {
        title: '情報の整理',
        text: 'Work Listに制作期間を追加するなど、作品の見せ方と情報量のバランスを調整しました。',
      },
      {
        title: 'リニューアルと更新',
        text: '2024年9月と2025年3月にデザインをリニューアルし、スキルと制作物を継続して更新しています。',
      },
    ],
    challenge: '制作物・スキル・ニュースと情報が増えるほど、一覧の見通しと更新のしやすさの両立が難しくなります。スキルは自己評価の粒度を揃え、初めて見る人にも伝わる形に整えることを意識しました。',
  },
  {
    id: 'blog',
    chipLabel: 'Blog, Astro.js',
    arrowColor: '#1d9bf0',
    number: 'W.02',
    buttonLabel: 'ブログ',
    category: 'BLOG — BLOG',
    title: "zatty's Blog",
    image: blog,
    color: '#1d9bf0',
    subColor: '#10a070',
    description: 'Astro.jsとNotion APIを活用したブログです。2024年4月に開設し、旅行記や技術記事を投稿しています。',
    stackList: ['Astro.js', 'Notion API', '記事検索'],
    url: 'https://zatty-5118.github.io/blog/',
    status: 'open',
    stepList: [
      {
        title: 'Notionを記事管理に',
        text: '記事はNotionで書き、Notion API経由で取得してAstro.jsで静的ページを生成する構成にしました。',
      },
      {
        title: 'デザインリニューアル',
        text: '2024年9月と2025年3月にデザインを刷新し、写真の多い旅行記でも読みやすいレイアウトにしました。',
      },
      {
        title: '記事検索の追加',
        text: '記事が増えてきた2025年8月に検索機能を追加し、過去記事を探しやすくしました。',
      },
    ],
    challenge: 'Notionのデータ構造をブログ表示用に整える変換と、写真の多い旅行記でも表示が重くならない工夫に苦労しました。更新が面倒にならない仕組みにすることが、続けるための一番の設計でした。',
  },
  {
    id: 'gptdoc',
    chipLabel: 'AI, ChatGPT',
    arrowColor: '#10a070',
    number: 'W.03',
    buttonLabel: 'GPT出力制御プロジェクト',
    category: 'GPT CONTROL — AI PROJECT',
    title: "GPT出力制御プロジェクト",
    image: gptdoc,
    color: '#10a070',
    subColor: '#0ea5b7',
    description: 'GPTの出力制御に取り組んだプロジェクトです。再現性の高いプロンプト設計や、出力特性を理解した制御手法を扱っています。',
    stackList: ['ChatGPT', 'プロンプト設計', 'AI'],
    status: 'closed',
    stepList: [
      {
        title: '出力特性の把握',
        text: '同じ指示でも出力が揺れる条件を洗い出し、どこが不安定なのかを切り分けました。',
      },
      {
        title: 'プロンプト設計',
        text: '条件を言語化し、意図した形式で返ってくるようプロンプトの構造を組み立てました。',
      },
      {
        title: '再現性の検証',
        text: '繰り返し実行して結果のばらつきを確認し、安定するまで調整を重ねました。',
      },
    ],
    challenge: '相手が確率的に動くぶん、「たまたま上手くいった」と「再現できる」の区別が難しく、検証の回し方そのものを設計する必要がありました。出力特性を理解したうえで制御する姿勢が、業務効率化にも活きています。',
  },
  {
    id: 'storybook',
    chipLabel: 'UI catalog, React',
    arrowColor: '#ff4785',
    number: 'W.04',
    buttonLabel: 'Storybook',
    category: 'STORYBOOK — UI CATALOG',
    title: "zatty's Storybook",
    image: storybook,
    color: '#ff4785',
    subColor: '#f5a623',
    description: 'Vite × React × Storybookで作成したUIカタログ集です。2025年7月に公開しました。',
    stackList: ['Vite', 'React', 'Storybook'],
    url: 'https://zatty-5118.github.io/storybook/',
    status: 'open',
    stepList: [
      {
        title: 'コンポーネントの切り出し',
        text: 'UIを再利用できる単位に切り分け、Reactコンポーネントとして整理しました。',
      },
      {
        title: 'カタログ化',
        text: 'Storybookに状態のバリエーションを並べ、見た目を確認しながら開発できる形にしました。',
      },
      {
        title: '公開と振り返り',
        text: '2025年7月に公開し、整備の過程はブログ記事「個人開発でUIカタログを整備した話」にもまとめました。',
      },
    ],
    challenge: '切り分ける粒度が細かすぎると管理が煩雑になり、粗すぎると再利用できません。実装とカタログの内容がずれないよう、コンポーネントの責務を意識して設計しました。',
  },
  {
    id: 'sentchat',
    chipLabel: 'Web app',
    arrowColor: '#7050f0',
    number: 'W.05',
    buttonLabel: 'SentChat',
    category: 'SENTCHAT — WEB APP',
    title: "SentChat",
    image: sentchat,
    color: '#7050f0',
    subColor: '#1d9bf0',
    description: 'チャットをテーマにしたWebアプリケーションです。会話の流れを中心に据えたUIづくりに取り組みました。',
    stackList: ['Webアプリ', 'UI設計', 'JavaScript'],
    status: 'closed',
    stepList: [
      {
        title: 'チャットUIの設計',
        text: 'メッセージの流れが一目で追えるレイアウトと、入力まわりの導線を設計しました。',
      },
      {
        title: '送受信の実装',
        text: '送信から表示までの流れを実装し、会話が途切れない操作感を目指しました。',
      },
      {
        title: '表示の調整',
        text: '長い文章や連続した投稿でも崩れないよう、吹き出しと余白のバランスを整えました。',
      },
    ],
    challenge: 'チャットは単純に見えて、入力・表示・スクロール位置の連携が少しずれるだけで使いにくくなります。会話のリズムを邪魔しない細部——余白や行間、送信直後の見え方——の調整に時間をかけました。',
  },
];
