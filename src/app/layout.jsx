import { Archivo, Zen_Kaku_Gothic_New } from "next/font/google";
import GoogleTagManager from '../components/base/GoogleTagManager/GoogleTagManager.jsx';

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
    <html lang="ja" className={`${archivo.variable} ${zenKakuGothicNew.variable}`}>
      <head>
        <link rel="icon" href="favicon.ico" />
        <meta name="theme-color" content="#fbfcfe" />
        <meta property="og:image" content="https://raw.githubusercontent.com/zatty-5118/portfolio/main/public/images/ogImage.jpg" />
        <GoogleTagManager />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
