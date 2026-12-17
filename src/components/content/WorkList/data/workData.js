import portfolio from '/public/images/workList/thumbnail/portfolio.jpg';
import blog from '/public/images/workList/thumbnail/blog.jpg';
import gptdoc from '/public/images/workList/thumbnail/gptdoc.jpg';
import storybook from '/public/images/workList/thumbnail/storybook.jpg';
import sentchat from '/public/images/workList/thumbnail/sentchat.jpg';

// 作品データ。説明文・期間・技術は既存の WorkList の記載を引き継いでいる
export const workData = [
  {
    id: 'portfolio',
    chipLabel: 'Web site, Next.js',
    arrowColor: '#171a21',
    number: 'W.01',
    buttonLabel: 'ポートフォリオ',
    category: 'PORTFOLIO — WEB SITE',
    title: "zatty's Portfolio",
    image: portfolio,
    color: '#4a7dd6',
    subColor: '#ef8fb5',
    description:
      'このサイトの原点です。制作物・スキル・ニュースをまとめた、Next.jsベースのポートフォリオとして2024年4月に開設しました。業務では使っていないNext.jsをアウトプットするために使用しました。シンプル且つ素早く目的の情報にたどり着けるよう作成しました。SSGでビルドしているため、next/imageの代わりにsquooshを使ってwebpに変換してます。「News List」はNotion APIを使い、表示させています。',
    period: '2024/4/3～2024/4/10',
    stackList: ['HTML', 'Sass(SCSS)', 'Next.js', 'Swiper', 'notion'],
    url: 'https://zatty-5118.github.io/portfolio/',
    status: 'open',
    stepList: [
      {
        title: '開設と土台づくり',
        text: 'Next.jsの環境構築から、SSGで静的ページを生成する構成で開設しました。',
      },
      {
        title: 'コンテンツの実装',
        text: '制作物・スキル・ニュースの各セクションをコンポーネント分割して実装し、ニュースはNotion APIから取得する形にしました。',
      },
      {
        title: '公開と継続的な更新',
        text: 'GitHub Pagesへ公開し、その後も作品やスキルの追加に合わせて更新を続けています。',
      },
    ],
    challenge:
      'SSG構成のため画像最適化をそのまま使えず、squooshでwebpへ変換して軽量化する運用にしました。目的の情報へ素早くたどり着ける導線を意識しています。',
  },
  {
    id: 'blog',
    chipLabel: 'Web site, Astro.js',
    arrowColor: '#2f6fd0',
    number: 'W.02',
    buttonLabel: 'ブログ',
    category: 'BLOG — WEB SITE',
    title: "zatty's Blog",
    image: blog,
    color: '#3f9e7a',
    subColor: '#5b8def',
    description:
      '日々の出来事を気ままに発信するブログです。ブログの記事はmicroCMSで書いています。フロントエンド周りはAstro.jsを使い、API経由でブログの記事を取得して表示させています。',
    period: '2024/4/5～2024/4/15',
    stackList: ['HTML', 'Sass(SCSS)', 'JavaScript', 'Astro.js', 'microCMS', 'notion'],
    url: 'https://zatty-5118.github.io/blog/',
    status: 'open',
    stepList: [
      {
        title: '技術選定',
        text: '記事管理はmicroCMS、フロントエンドはAstro.jsという組み合わせで構成を決めました。',
      },
      {
        title: '記事取得と表示の実装',
        text: 'API経由で記事を取得し、一覧と記事ページを静的生成する形で実装しました。',
      },
      {
        title: '公開と運用',
        text: '公開後は記事の追加に合わせて、表示や導線の調整を続けています。',
      },
    ],
    challenge:
      'CMSとフロントエンドを分離した構成のため、APIレスポンスの形に合わせたデータ整形と、記事が増えても破綻しない一覧の作りに気を配りました。',
  },
  {
    id: 'gptdoc',
    chipLabel: 'Document, HTML/CSS',
    arrowColor: '#2e9e6b',
    number: 'W.03',
    buttonLabel: 'GPT出力制御プロジェクト',
    category: 'DOCUMENT — WEB SITE',
    title: 'GPT出力制御プロジェクト',
    image: gptdoc,
    color: '#8a63d2',
    subColor: '#ef8fb5',
    description:
      '本ページは、ChatGPTを用いた創作出力の制御構造を設計・検証した記録をまとめたものです。出力内容の再現性を高めるため、独自のテンプレート制御・照合ルール・ループ構造を設計し、実際のプロンプト例や比較結果を通じて、構造設計の効果を可視化しています。',
    period: '2025/4/1～2025/4/20',
    stackList: ['HTML', 'CSS', 'Javascript'],
    url: 'https://zatty-5118.github.io/gpt-doc/',
    status: 'open',
    stepList: [
      {
        title: '制御構造の設計',
        text: '出力の再現性を高めるため、テンプレート制御・照合ルール・ループ構造を設計しました。',
      },
      {
        title: '検証と比較',
        text: '実際のプロンプト例を用いて、構造を入れた場合と入れない場合の出力を比較しました。',
      },
      {
        title: '記録の公開',
        text: '設計と検証結果を読み物としてまとめ、ページとして公開しました。',
      },
    ],
    challenge:
      '抽象的な制御の考え方を、プロンプト例と比較結果で具体的に伝える構成にすることが難所でした。',
  },
  {
    id: 'storybook',
    chipLabel: 'UI catalog, React',
    arrowColor: '#e05a8a',
    number: 'W.04',
    buttonLabel: 'Storybook',
    category: 'UI CATALOG — WEB SITE',
    title: "zatty's Storybook",
    image: storybook,
    color: '#e08a3c',
    subColor: '#d65f8e',
    description:
      'Vite×React×Storybookで作成したUIコンポーネントのカタログ集です。開発やデザインの効率化を目的として、ViteとReact、Storybookを活用して開発された再利用可能なUIコンポーネントを一覧で紹介しています。各コンポーネントは用途や動作が視覚的に確認できます。',
    period: '2025/7/11～2025/7/30',
    stackList: ['HTML', 'Sass(SCSS)', 'JavaScript', 'React', 'Vite', 'Storybook'],
    url: 'https://zatty-5118.github.io/storybook/',
    status: 'open',
    stepList: [
      {
        title: '環境構築',
        text: 'ViteとReact、Storybookを組み合わせた開発環境を構築しました。',
      },
      {
        title: 'コンポーネントの実装',
        text: '再利用可能なUIコンポーネントを実装し、Storybook上で用途や動作を確認できる形にしました。',
      },
      {
        title: 'カタログとして公開',
        text: 'コンポーネントの一覧として公開し、開発やデザインの効率化に使える形にまとめました。',
      },
    ],
    challenge:
      'コンポーネント単体で完結する設計と、状態の違いを視覚的に確認できるストーリーの用意に気を配りました。',
  },
  {
    id: 'sentchat',
    chipLabel: 'Chat app, Firebase',
    arrowColor: '#7c4dff',
    number: 'W.05',
    buttonLabel: 'SentChat',
    category: 'CHAT APP — WEB APP',
    title: 'SentChat',
    image: sentchat,
    color: '#d65f8e',
    subColor: '#e08a3c',
    description:
      'LINE風UIで選択式のやり取りができるチャットアプリです。Firebase認証（Google/GitHub対応）とFirestoreを活用し、Cloudflareでデプロイしています。マイページでは回答履歴をグラフ化し、自分の傾向を直感的に把握できます。',
    period: '2025/8/10～2025/9/12',
    stackList: ['HTML', 'Sass(SCSS)', 'JavaScript', 'Next.js', 'Firebase', 'Firestore', 'Cloudflare'],
    url: 'https://sentchat-app.pages.dev/login',
    status: 'open',
    stepList: [
      {
        title: '認証とデータ基盤',
        text: 'Firebase認証（Google/GitHub対応）とFirestoreで、ログインとデータ保存の土台を作りました。',
      },
      {
        title: 'チャットUIの実装',
        text: 'LINE風UIで選択式のやり取りができる画面を実装しました。',
      },
      {
        title: 'グラフ化とデプロイ',
        text: 'マイページで回答履歴をグラフ化し、Cloudflareへデプロイして公開しました。',
      },
    ],
    challenge:
      '認証・データ保存・画面遷移が絡むアプリのため、ログイン状態に応じた表示の切り替えと、回答履歴の集計方法に気を配りました。',
  },
];
