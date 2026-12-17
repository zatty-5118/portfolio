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
        <meta property="og:image" content="https://raw.githubusercontent.com/zatty-5118/portfolio/main/public/images/ogImage.jpg" />
        <GoogleTagManager />
      </head>
      <body data-theme="works">
        {children}
      </body>
    </html>
  );
}
