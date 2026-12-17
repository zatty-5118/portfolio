"use client";
import Link from 'next/link';
import Image from 'next/image';
import footer_portfolio_logo from '/public/images/footer/footer_portfolio_logo.svg';
import footer_blog_logo from '/public/images/footer/footer_blog_logo.svg';
import footer_sb_logo from '/public/images/footer/footer_sb_logo.svg';
import style from './Footer.module.scss';

const myContentList = [
  {
    name: "zatty's Portfolio",
    logo: footer_portfolio_logo,
    url: 'https://zatty-5118.github.io/portfolio/',
    description: 'フロントエンドエンジニアの「zatty」が制作したNext.jsベースのポートフォリオです。',
  },
  {
    name: "zatty's Blog",
    logo: footer_blog_logo,
    url: 'https://zatty-5118.github.io/blog/',
    description: 'フロントエンドエンジニアの「zatty」が制作したAstro.jsとNotion APIを活用したブログです。',
  },
  {
    name: "zatty's Storybook",
    logo: footer_sb_logo,
    url: 'https://zatty-5118.github.io/storybook/',
    description: 'フロントエンドエンジニアの「zatty」が制作したVite×React×Storybookで作成したUIカタログ集です。',
  },
];

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className="inner">
        <p className={style.title}>My Contents</p>
        <ul className={style.contentList}>
          {myContentList.map((content) => (
            <li key={content.name}>
              <Link href={content.url} target="_blank" className={style.contentLink}>
                <span className={style.logo}>
                  <Image loader={({ src }) => src} src={content.logo} alt={content.name} />
                </span>
                <span className={style.description}>{content.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={style.copyRight}>&copy;2024 zatty's Portfolio</p>
      </div>
    </footer>
  );
}
