import style from './Footer.module.scss';

const footerLinkList = [
  { name: 'Portfolio', url: 'https://zatty-5118.github.io/portfolio/' },
  { name: 'Blog', url: 'https://zatty-5118.github.io/blog/' },
  { name: 'Storybook', url: 'https://zatty-5118.github.io/storybook/' },
  { name: 'GitHub', url: 'https://github.com/zatty-5118/' },
];

// 大きな輪郭文字と外部リンク
export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.fbig} aria-hidden="true">zatty</div>
      <div className={style.flinks}>
        {footerLinkList.map((link) => (
          <a key={link.name} href={link.url} target="_blank" rel="noopener">
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
