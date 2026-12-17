"use client";
import Link from 'next/link';
import style from './Footer.module.scss';

const footerLinkList = [
  { name: 'Portfolio', url: 'https://zatty-5118.github.io/portfolio/' },
  { name: 'Blog', url: 'https://zatty-5118.github.io/blog/' },
  { name: 'Storybook', url: 'https://zatty-5118.github.io/storybook/' },
  { name: 'GitHub', url: 'https://github.com/zatty-5118/' },
];

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className="inner">
        <p className={style.outlineName} aria-hidden="true">zatty</p>
        <ul className={style.linkList}>
          {footerLinkList.map((link) => (
            <li key={link.name}>
              <Link href={link.url} target="_blank" className={style.footerLink}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
