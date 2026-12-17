"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import style from './Header.module.scss';

const pageList = [
  { id: 'works', label: 'Works' },
  { id: 'profile', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'news', label: 'News' },
];

function SunIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" />
    </svg>
  );
}

function MoonIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" />
    </svg>
  );
}

// 左上のロゴ、右上のライト／ダーク切替、下部中央のピル型メニュー
// navPage は遷移開始時点で先に切り替わり、選択ピルだけ先に滑る
export default function Header({ headerRef, navPage, onSelectPage, isDark, onToggleMode }) {
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const isFirstMoveRef = useRef(true);

  useEffect(() => {
    const movePill = (animate) => {
      const nav = navRef.current;
      const pill = pillRef.current;
      if (!nav || !pill) return;
      const button = nav.querySelector(`[data-page="${navPage}"]`);
      if (!button) return;
      if (!animate) pill.style.transition = 'none';
      pill.style.width = `${button.offsetWidth}px`;
      pill.style.transform = `translateX(${button.offsetLeft - 5}px)`;
      if (!animate) {
        requestAnimationFrame(() => {
          pill.style.transition = '';
        });
      }
    };
    movePill(!isFirstMoveRef.current);
    isFirstMoveRef.current = false;
    const handleResize = () => movePill(false);
    const handleLoad = () => movePill(false);
    const timer = window.setTimeout(() => movePill(false), 600);
    window.addEventListener('resize', handleResize);
    window.addEventListener('load', handleLoad);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
    };
  }, [navPage]);

  return (
    <header className={style.header} ref={headerRef}>
      <button
        type="button"
        className={style.logo}
        onClick={() => onSelectPage('works')}
        aria-label="zatty's Portfolio トップへ"
      >
        <Image
          loader={({ src }) => src}
          src="images/header/header_logo_blue.svg"
          alt="zatty's Portfolio ヘッダーロゴ"
          width={182}
          height={66}
        />
      </button>
      <button
        type="button"
        className={style.modeToggle}
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
        title={isDark ? 'ライトモード' : 'ダークモード'}
        onClick={onToggleMode}
      >
        <SunIcon className={`${style.mtIcon} ${style.mtSun}`} />
        <MoonIcon className={`${style.mtIcon} ${style.mtMoon}`} />
        <span className={style.mtKnob} data-mode-knob aria-hidden="true">
          <SunIcon className={style.kSun} />
          <MoonIcon className={style.kMoon} />
        </span>
      </button>
      <nav className={style.nav} ref={navRef} aria-label="ページ">
        <span className={style.pill} ref={pillRef}></span>
        {pageList.map((page) => (
          <button
            key={page.id}
            type="button"
            data-page={page.id}
            className={navPage === page.id ? style.isOn : ''}
            onClick={() => onSelectPage(page.id)}
          >
            {page.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
