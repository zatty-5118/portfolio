import { Archivo, Zen_Kaku_Gothic_New } from "next/font/google";
import GoogleTagManager from '../components/base/GoogleTagManager/GoogleTagManager.jsx';
import '../styles/global.scss';

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-archivo",
});
const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-zen-kaku",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="ja"
      data-mode="light"
      className={`${archivo.variable} ${zenKakuGothicNew.variable}`}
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
