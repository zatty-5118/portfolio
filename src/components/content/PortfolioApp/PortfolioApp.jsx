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

// ページごとのテーマ色。ライト／ダークでアクセントが切り替わる
const pageList = [
  {
    id: 'works',
    label: 'Works',
    outlineWord: 'WORKS',
    light: { accent: '#1d9bf0', accent2: '#ff4785', tint: '#e8f4fe', tint2: '#ffeef5' },
    dark: { accent: '#38b6ff', accent2: '#ff6fa5', tint: '#12283d', tint2: '#33182a' },
  },
  {
    id: 'profile',
    label: 'Profile',
    outlineWord: 'PROFILE',
    light: { accent: '#10a070', accent2: '#1d9bf0', tint: '#e6f7ef', tint2: '#eef6ff' },
    dark: { accent: '#2fd598', accent2: '#38b6ff', tint: '#0f2b22', tint2: '#12283d' },
  },
  {
    id: 'skills',
    label: 'Skills',
    outlineWord: 'SKILLS',
    light: { accent: '#7050f0', accent2: '#1d9bf0', tint: '#efeaff', tint2: '#e8f4fe' },
    dark: { accent: '#9a7bff', accent2: '#38b6ff', tint: '#211a3d', tint2: '#12283d' },
  },
  {
    id: 'numbers',
    label: 'Numbers',
    outlineWord: 'NUMBERS',
    light: { accent: '#f08a1d', accent2: '#7050f0', tint: '#fff3e2', tint2: '#efeaff' },
    dark: { accent: '#ffb04d', accent2: '#9a7bff', tint: '#33220f', tint2: '#211a3d' },
  },
  {
    id: 'news',
    label: 'News',
    outlineWord: 'NEWS',
    light: { accent: '#ff4785', accent2: '#f5a623', tint: '#ffeef5', tint2: '#fff6e0' },
    dark: { accent: '#ff6fa5', accent2: '#ffc04d', tint: '#33182a', tint2: '#33270f' },
  },
];

// ページ切り替え・背景・テーマをまとめて管理する
export default function PortfolioApp({ newsList = [] }) {
  const [currentPage, setCurrentPage] = useState('works');
  const [transitionPhase, setTransitionPhase] = useState('idle');
  // 初期表示はシステム設定によらずライト固定
  const [mode, setMode] = useState('light');
  const [scrollDepth, setScrollDepth] = useState(0);
  const [outlineFontSize, setOutlineFontSize] = useState(120);
  const [isLoaderLeaving, setIsLoaderLeaving] = useState(false);
  const [isLoaderGone, setIsLoaderGone] = useState(false);
  const outlineWordRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const scrollDepthRef = useRef(0);

  const activePage = pageList.find((page) => page.id === currentPage) || pageList[0];
  const theme = mode === 'dark' ? activePage.dark : activePage.light;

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

  // オープニングのローダー。少し見せてから上へ抜ける
  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setIsLoaderLeaving(true), 520);
    const goneTimer = window.setTimeout(() => setIsLoaderGone(true), 520 + 760);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  // スクロール量で背景の濃さを変える。値はなめらかに追従させる
  useEffect(() => {
    let animationFrameId;
    const updateScrollDepth = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const targetDepth = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
      const currentDepth = scrollDepthRef.current;
      const nextDepth = currentDepth + (targetDepth - currentDepth) * 0.12;
      scrollDepthRef.current = Math.abs(targetDepth - nextDepth) < 0.001 ? targetDepth : nextDepth;
      setScrollDepth(scrollDepthRef.current);
      animationFrameId = requestAnimationFrame(updateScrollDepth);
    };
    animationFrameId = requestAnimationFrame(updateScrollDepth);
    return () => cancelAnimationFrame(animationFrameId);
  }, [currentPage]);

  useEffect(() => {
    document.documentElement.style.setProperty('--scrollbar-color', theme.accent);
  }, [theme.accent]);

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
        '--accent': theme.accent,
        '--accent2': theme.accent2,
        '--tint': theme.tint,
        '--tint2': theme.tint2,
        '--scroll-depth': scrollDepth,
      }}
    >
      {!isLoaderGone && (
        <div className={`${style.loader} ${isLoaderLeaving ? style.loaderLeaving : ''}`} aria-hidden="true">
          <p className={style.loaderName}>
            {'zatty'.split('').map((letter, index) => (
              <span key={index} style={{ animationDelay: `${index * 60}ms` }}>{letter}</span>
            ))}
          </p>
        </div>
      )}

      <div className={style.background} aria-hidden="true">
        <span className={`${style.blob} ${style.blobTop}`} />
        <span className={`${style.blob} ${style.blobBottom}`} />
        <span className={style.dotGrid} />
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
