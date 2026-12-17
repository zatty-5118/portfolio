import GoogleTagManager from '../components/base/GoogleTagManager/GoogleTagManager.jsx';
import '../styles/global.scss';

export default function RootLayout({ children }) {
  return (
    <html
      lang="ja"
      data-mode="light"
    >
      <head>
        <link rel="icon" href="favicon.ico" />
        <meta name="theme-color" id="themeColor" content="#fbfcfe" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap" rel="stylesheet" />
        <title>zatty's Portfolio</title>
        <meta name="description" content="フロントエンドエンジニア zatty のポートフォリオ。制作物・プロフィール・スキル・更新履歴を紹介しています。" />
        <meta property="og:title" content="zatty's Portfolio" />
        <meta property="og:description" content="フロントエンドエンジニア × デザイン。zatty のポートフォリオです。" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://zatty-5118.github.io/portfolio/" />
        <meta property="og:image" content="https://zatty-5118.github.io/portfolio/images/ogImage.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <GoogleTagManager />
      </head>
      <body data-theme="works">
        {children}
      </body>
    </html>
  );
}
