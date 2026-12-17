import html5 from "/public/images/skillList/icon/html-5.svg";
import css3 from "/public/images/skillList/icon/css-3.svg";
import sass from "/public/images/skillList/icon/sass.svg";
import javascript from "/public/images/skillList/icon/javascript.svg";
import typescript from "/public/images/skillList/icon/typescript.svg";
import react from "/public/images/skillList/icon/react.svg";
import vue from "/public/images/skillList/icon/vue.svg";
import partytown from "/public/images/skillList/icon/partytown.svg";
import astro from "/public/images/skillList/icon/astro.svg";
import nextjs from "/public/images/skillList/icon/nextjs.svg";
import nuxt from "/public/images/skillList/icon/nuxt.svg";
import git from "/public/images/skillList/icon/git.svg";
import github from "/public/images/skillList/icon/github.svg";
import bitbucket from "/public/images/skillList/icon/bitbucket.svg";
import sourcetree from "/public/images/skillList/icon/sourcetree.svg";
import visualStudioCode from "/public/images/skillList/icon/visual-studio-code.svg";
import vite from "/public/images/skillList/icon/vite.svg";
import npm from "/public/images/skillList/icon/npm.svg";
import nodejs from "/public/images/skillList/icon/nodejs.svg";
import cloudflare from "/public/images/skillList/icon/cloudflare.svg";
import java from "/public/images/skillList/icon/java.svg";
import thymeleaf from "/public/images/skillList/icon/thymeleaf.svg";
import firebase from "/public/images/skillList/icon/firebase.svg";
import storybookIcon from "/public/images/skillList/icon/storybook-icon.svg";
import adobeIllustrator from "/public/images/skillList/icon/adobe-illustrator.svg";
import adobePhotoshop from "/public/images/skillList/icon/adobe-photoshop.svg";
import adobeXd from "/public/images/skillList/icon/adobe-xd.svg";
import figma from "/public/images/skillList/icon/figma.svg";
import microcms from "/public/images/skillList/icon/microcms.svg";
import notion from "/public/images/skillList/icon/notion.svg";
import wordpress from "/public/images/skillList/icon/wordpress.svg";
import gpt from "/public/images/skillList/icon/gpt.svg";
import microsoftWindows from "/public/images/skillList/icon/microsoft-windows.svg";
import apple from "/public/images/skillList/icon/apple.svg";
import jira from "/public/images/skillList/icon/jira.svg";
import confluence from "/public/images/skillList/icon/confluence.svg";
import microsoftTeams from "/public/images/skillList/icon/microsoft-teams.svg";
import slack from "/public/images/skillList/icon/slack.svg";

// スキルデータ。順序・文言・レベル（1〜4、表示はレベル-1個の★）は本体デザインの記載どおり
export const skillData = [
  { category: "フロントエンド", name: "HTML-5", level: 4, icon: html5, description: "セマンティックHTMLを意識し、構造設計・アクセシビリティ・SEOを考慮したマークアップが可能" },
  { category: "フロントエンド", name: "CSS-3", level: 4, icon: css3, description: "レイアウト設計からレスポンシブ対応まで対応でき、保守性を意識したスタイル設計が可能" },
  { category: "フロントエンド", name: "Sass (SCSS)", level: 4, icon: sass, description: "@mixin・@function・変数管理を活用し、再利用性と可読性の高いスタイル設計が可能" },
  { category: "フロントエンド", name: "JavaScript", level: 4, icon: javascript, description: "UI制御や非同期処理を理解し、fetchを用いたAPI連携や動的機能の実装が可能" },
  { category: "フロントエンド", name: "TypeScript", level: 1, icon: typescript, description: "型安全な開発手法を習得予定で、JavaScriptからの段階的移行を視野に学習中" },
  { category: "ライブラリ", name: "React", level: 4, icon: react, description: "コンポーネント設計を理解し、0からのUI構築や検索機能・モーダル実装が可能" },
  { category: "ライブラリ", name: "Vue", level: 1, icon: vue, description: "基本文法とコンポーネント設計を中心に、実装力向上を目的として学習中" },
  { category: "ライブラリ", name: "partytown", level: 3, icon: partytown, description: "サードパーティスクリプトをWeb Workerで実行し、パフォーマンス改善に対応可能" },
  { category: "フレームワーク", name: "Astro.js", level: 4, icon: astro, description: "設計思想を理解し、300ページ規模の静的サイトを0から構築した実務経験あり" },
  { category: "フレームワーク", name: "Next.js", level: 4, icon: nextjs, description: "環境構築からSSGを用いたページ実装まで対応可能で、実践的な利用経験あり" },
  { category: "フレームワーク", name: "Nuxt.js", level: 1, icon: nuxt, description: "Vueベースのフレームワークとして今後の実務活用を想定し学習予定" },
  { category: "バージョン管理", name: "Git", level: 3, icon: git, description: "チーム開発での実務経験があり、履歴管理を含むGit運用やリバート・スタッシュ操作が可能" },
  { category: "バージョン管理", name: "Github", level: 3, icon: github, description: "PagesやActionsを活用し、CI/CDを含めた静的サイトの公開・運用が可能" },
  { category: "バージョン管理", name: "Bitbucket", level: 3, icon: bitbucket, description: "PRベースの開発フローを理解し、レビュー・マージ対応が可能" },
  { category: "バージョン管理", name: "sourcetree", level: 2, icon: sourcetree, description: "GUIを活用したGit操作により、安定したバージョン管理が可能" },
  { category: "開発環境", name: "Visual Studio Code", level: 4, icon: visualStudioCode, description: "拡張機能を活用し、生産性を高めた開発環境構築と共同作業が可能" },
  { category: "開発環境", name: "Vite", level: 4, icon: vite, description: "高速な開発環境を構築でき、用途に応じた設定調整が可能" },
  { category: "パッケージ管理", name: "npm", level: 3, icon: npm, description: "依存関係管理やscript運用を行い、開発・ビルド環境の制御が可能" },
  { category: "実行環境", name: "Node.js", level: 4, icon: nodejs, description: "Node.js環境での実務経験があり、スクレイピングや画像変換処理を行うスクリプトを実装可能" },
  { category: "ホスティング", name: "cloudflare", level: 3, icon: cloudflare, description: "Pagesを用いた自動デプロイ環境を構築し、CMS連携を含めた運用が可能" },
  { category: "バックエンド", name: "Java", level: 2, icon: java, description: "基本文法を理解し、既存システムのコード修正や簡単な機能追加が可能" },
  { category: "バックエンド", name: "Thymeleaf", level: 2, icon: thymeleaf, description: "テンプレートエンジンを理解し、条件分岐や繰り返し処理の実装が可能" },
  { category: "BaaS", name: "firebase", level: 3, icon: firebase, description: "認証機能とFirestoreを活用し、データ連携を含むWebアプリ構築が可能" },
  { category: "UIツール", name: "Storybook", level: 3, icon: storybookIcon, description: "UIコンポーネントの切り出しと管理を行い、再利用性向上に貢献可能" },
  { category: "デザインツール", name: "illustrator", level: 3, icon: adobeIllustrator, description: "ベクターデザインを理解し、地図や装飾要素などの制作が可能" },
  { category: "デザインツール", name: "Photoshop", level: 3, icon: adobePhotoshop, description: "画像編集・加工を行い、Web制作向け素材の作成が可能" },
  { category: "デザインツール", name: "Adobe XD", level: 3, icon: adobeXd, description: "LPデザインを中心に、UI設計からデザインカンプ作成まで対応可能" },
  { category: "デザインツール", name: "Figma", level: 3, icon: figma, description: "デザインと開発の橋渡しを意識し、開発モードを活用した実装が可能" },
  { category: "CMS", name: "microCMS", level: 4, icon: microcms, description: "実務での導入経験があり、API設計から自動ビルド連携まで対応したJamstack構成の運用が可能" },
  { category: "CMS", name: "Notion", level: 3, icon: notion, description: "データベース設計とインテグレーション活用による情報管理が可能" },
  { category: "CMS", name: "WordPress", level: 2, icon: wordpress, description: "基本操作を理解し、既存テーマを用いた記事作成・更新が可能" },
  { category: "AIツール", name: "Chat GPT", level: 4, icon: gpt, description: "出力特性を理解し、再現性の高いプロンプト設計や業務効率化に活用可能" },
  { category: "OS", name: "Windows", level: 3, icon: microsoftWindows, description: "実務での利用経験があり、開発環境構築や設定変更を含めて安定して対応可能" },
  { category: "OS", name: "Mac", level: 3, icon: apple, description: "実務での利用経験があり、基本操作から開発環境構築まで対応でき、Web制作に対応可能" },
  { category: "プロジェクト管理", name: "JIRA", level: 3, icon: jira, description: "チケット作成、ステータスによる進捗管理、カンバンボードによるタスク管理が可能" },
  { category: "プロジェクト管理", name: "confluence", level: 3, icon: confluence, description: "ドキュメント管理を通じて、ナレッジ共有と情報整理が可能" },
  { category: "チャットツール", name: "Microsoft teams", level: 3, icon: microsoftTeams, description: "チーム内コミュニケーションや情報共有を円滑に行うことが可能" },
  { category: "チャットツール", name: "slack", level: 3, icon: slack, description: "タスク管理やハドルを活用し、非同期・同期コミュニケーションが可能" },
];

// 絞り込みグループ（categories が null のものは全件表示）
export const skillGroups = [
  { label: "すべて", categories: null },
  { label: "フロントエンド", categories: ["フロントエンド", "ライブラリ", "フレームワーク", "UIツール"] },
  { label: "デザイン", categories: ["デザインツール"] },
  { label: "開発まわり", categories: ["バージョン管理", "開発環境", "パッケージ管理", "実行環境", "ホスティング", "BaaS"] },
  { label: "バックエンド", categories: ["バックエンド"] },
  { label: "CMS", categories: ["CMS"] },
  { label: "AI", categories: ["AIツール"] },
  { label: "その他", categories: ["OS", "プロジェクト管理", "チャットツール"] },
];

// カテゴリごとの色
export const skillCategoryColors = {
  "フロントエンド": "#1d9bf0",
  "ライブラリ": "#10a070",
  "フレームワーク": "#7050f0",
  "バージョン管理": "#f08a1d",
  "開発環境": "#0ea5b7",
  "パッケージ管理": "#e05252",
  "実行環境": "#3d9970",
  "ホスティング": "#f5a623",
  "バックエンド": "#8a5a2b",
  "BaaS": "#ff8a00",
  "UIツール": "#ff4785",
  "デザインツール": "#d6336c",
  "CMS": "#2f9e44",
  "AIツール": "#5f3dc4",
  "OS": "#495057",
  "プロジェクト管理": "#1971c2",
  "チャットツール": "#e8590c",
};
