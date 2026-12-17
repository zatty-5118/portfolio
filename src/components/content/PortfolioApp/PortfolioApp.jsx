"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import style from './PortfolioApp.module.scss';
import Header from '../../base/Header/Header.jsx';
import Footer from '../../base/Footer/Footer.jsx';
import WorkList from '../WorkList/WorkList.jsx';
import AboutMe from '../AboutMe/AboutMe.jsx';
import SkillList from '../SkillList/SkillList.jsx';
import Numbers from '../Numbers/Numbers.jsx';
import NewsList from '../NewsList/NewsList.jsx';

const pageList = [
  { id: 'works', label: 'Works', outlineWord: 'WORKS', themeColor: '#4a7dd6', subColor: '#ef8fb5' },
  { id: 'profile', label: 'Profile', outlineWord: 'PROFILE', themeColor: '#3f9e7a', subColor: '#5b8def' },
  { id: 'skills', label: 'Skills', outlineWord: 'SKILLS', themeColor: '#8a63d2', subColor: '#5b8def' },
  { id: 'numbers', label: 'Numbers', outlineWord: 'NUMBERS', themeColor: '#e08a3c', subColor: '#d65f8e' },
  { id: 'news', label: 'News', outlineWord: 'NEWS', themeColor: '#d65f8e', subColor: '#e08a3c' },
];

// ページ切り替え・背景・テーマをまとめて管理する
export default function PortfolioApp({ newsList = [] }) {
  const [currentPage, setCurrentPage] = useState('works');
  const [transitionPhase, setTransitionPhase] = useState('idle');
  const [mode, setMode] = useState('light');
  const [scrollDepth, setScrollDepth] = useState(0);
  const [outlineFontSize, setOutlineFontSize] = useState(120);
  const outlineWordRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const activePage = pageList.find((page) => page.id === currentPage) || pageList[0];

  const handleSelectPage = useCallback(
    (nextPage) => {
      if (nextPage === currentPage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        setCurrentPage(nextPage);
        window.scrollTo(0, 0);
        return;
      }
      window.clearTimeout(transitionTimerRef.current);
      setTransitionPhase('leaving');
      transitionTimerRef.current = window.setTimeout(() => {
        setCurrentPage(nextPage);
        window.scrollTo(0, 0);
        setTransitionPhase('entering');
        transitionTimerRef.current = window.setTimeout(() => setTransitionPhase('idle'), 650);
      }, 360);
    },
    [currentPage]
  );

  // スクロール量で背景の濃さとスクロールバーの色を変える
  useEffect(() => {
    let ticking = false;
    const updateScrollDepth = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const depth = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
      setScrollDepth(depth);
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollDepth);
      }
    };
    updateScrollDepth();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  useEffect(() => {
    document.documentElement.style.setProperty('--scrollbar-color', activePage.themeColor);
  }, [activePage.themeColor, scrollDepth]);

  // 背景の線文字を画面幅から左右8pxずつ空けた幅いっぱいに合わせる
  useEffect(() => {
    const fitOutlineWord = () => {
      const element = outlineWordRef.current;
      if (!element) return;
      const targetWidth = window.innerWidth - 16;
      const currentWidth = element.scrollWidth;
      if (currentWidth > 0) {
        setOutlineFontSize((previousSize) => {
          const nextSize = Math.floor((previousSize * targetWidth) / currentWidth);
          return Math.max(Math.min(nextSize, 420), 40);
        });
      }
    };
    fitOutlineWord();
    const timerId = window.setTimeout(fitOutlineWord, 60);
    window.addEventListener('resize', fitOutlineWord);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitOutlineWord);
    }
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('resize', fitOutlineWord);
    };
  }, [currentPage, outlineFontSize]);

  const renderPage = () => {
    if (currentPage === 'profile') return <AboutMe />;
    if (currentPage === 'skills') return <SkillList />;
    if (currentPage === 'numbers') return <Numbers newsList={newsList} />;
    if (currentPage === 'news') return <NewsList newsList={newsList} />;
    return <WorkList />;
  };

  return (
    <div
      className={`${style.portfolioApp} ${mode === 'dark' ? style.dark : ''}`}
      data-mode={mode}
      style={{
        '--theme-color': activePage.themeColor,
        '--theme-sub-color': activePage.subColor,
        '--scroll-depth': scrollDepth,
      }}
    >
      <div className={style.background} aria-hidden="true">
        <span className={`${style.colorBleed} ${style.bleedTop}`} />
        <span className={`${style.colorBleed} ${style.bleedBottom}`} />
        <span className={style.dotPattern} />
        <span className={`${style.ring} ${style.ringLarge}`} />
        <span className={`${style.ring} ${style.ringSmall}`} />
        <span className={style.verticalRules} />
        <span
          ref={outlineWordRef}
          className={style.outlineWord}
          style={{ fontSize: `${outlineFontSize}px` }}
        >
          {activePage.outlineWord}
        </span>
        <span className={style.progressBar} style={{ transform: `scaleX(${scrollDepth})` }} />
      </div>

      <Header
        pageList={pageList}
        currentPage={currentPage}
        onSelectPage={handleSelectPage}
        mode={mode}
        onToggleMode={() => setMode((previousMode) => (previousMode === 'light' ? 'dark' : 'light'))}
      />

      <main
        className={`${style.pageMain} ${
          transitionPhase === 'leaving'
            ? style.pageLeaving
            : transitionPhase === 'entering'
              ? style.pageEntering
              : ''
        }`}
      >
        {renderPage()}
        <Footer />
      </main>
    </div>
  );
}
