"use client";
import { useEffect, useRef, useState } from 'react';
import style from './Header.module.scss';
import Image from 'next/image';
import header_logo from '/public/images/header/header_logo.svg';

// 左上に追従するロゴ、右上のライト／ダーク切替、下部中央のピル型メニュー
export default function Header({ pageList, currentPage, onSelectPage, mode, onToggleMode }) {
  const menuRef = useRef(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  // 選択中ピルをタップしたタブへ滑らせる
  useEffect(() => {
    const movePill = () => {
      const menu = menuRef.current;
      if (!menu) return;
      const activeButton = menu.querySelector(`[data-page="${currentPage}"]`);
      if (!activeButton) return;
      setPillStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
        opacity: 1,
      });
    };
    movePill();
    window.addEventListener('resize', movePill);
    return () => window.removeEventListener('resize', movePill);
  }, [currentPage]);

  return (
    <header className={style.header}>
      <button
        type="button"
        className={style.logo}
        onClick={() => onSelectPage('works')}
        aria-label="zatty's Portfolio トップへ"
      >
        <Image loader={({ src }) => src} src={header_logo} alt="ヘッダーロゴ" />
      </button>

      <button
        type="button"
        className={`${style.modeToggle} ${mode === 'dark' ? style.dark : ''}`}
        onClick={onToggleMode}
        aria-label={mode === 'dark' ? 'ライトモードに切り替える' : 'ダークモードに切り替える'}
      >
        <span className={style.sunIcon} aria-hidden="true">☀</span>
        <span className={style.moonIcon} aria-hidden="true">☾</span>
        <span className={style.modeKnob} aria-hidden="true" />
      </button>

      <nav className={style.menu} ref={menuRef} aria-label="ページ切り替え">
        <span className={style.selectedPill} style={pillStyle} aria-hidden="true" />
        {pageList.map((page) => (
          <button
            key={page.id}
            type="button"
            data-page={page.id}
            className={`${style.menuButton} ${currentPage === page.id ? style.active : ''}`}
            onClick={() => onSelectPage(page.id)}
            aria-current={currentPage === page.id ? 'page' : undefined}
          >
            {page.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
