import DepthPage from '../components/content/DepthPage/DepthPage.jsx';
import array__allNewsData from '../components/api/notion/route.jsx';
import "../styles/global.scss";
import "../styles/depth.scss";

const siteName = "zatty's Portfolio";
const description = "フロントエンドエンジニアの「zatty」が作成したNext.jsベースのポートフォリオです。シンプル且つ素早く目的の情報にたどり着けるよう作成しました。SSGでビルドしているため、next/imageの代わりにsquooshを使ってwebpに変換してます。「News List」はNotion APIを使い、表示させています。";
const url = "https://zatty-5118.github.io/portfolio/"

export const metadata = {
  title: siteName,
  description,
  openGraph: {
    title: siteName,
    description,
    url,
    siteName,
    locale: 'ja_JP',
    type: 'website',
  },
};

export default async function Home() {
  // News は Notion から取得した配列をそのまま渡す
  return <DepthPage newsList={array__allNewsData} />;
}
