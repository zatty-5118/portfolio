"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import style from './PortfolioApp.module.scss';
import Header from '../../base/Header/Header.jsx';
import Footer from '../../base/Footer/Footer.jsx';
import Background from '../../base/Background/Background.jsx';
import Loader from '../../module/Loader/Loader.jsx';
import Modal from '../../module/Modal/Modal.jsx';
import WorkList from '../WorkList/WorkList.jsx';
import AboutMe from '../AboutMe/AboutMe.jsx';
import SkillList from '../SkillList/SkillList.jsx';
import Numbers from '../Numbers/Numbers.jsx';
import NewsList from '../NewsList/NewsList.jsx';
import { fallbackNewsList } from '../NewsList/data/newsData.js';
import {
  EASE,
  EASE2,
  isFinePointer,
  isReducedMotion,
  popExtras,
} from '../../module/Reveal/animation.js';

const pageIdList = ['works', 'profile', 'skills', 'numbers', 'news'];
const pageBackgroundWord = {
  works: 'WORKS',
  profile: 'PROFILE',
  skills: 'SKILLS',
  numbers: 'NUMBERS',
  news: 'NEWS',
};

// Notion の日付（YYYY-MM-DD）を表示形式（YYYY/MM/DD）に揃える
function normalizeNewsList(newsList) {
  if (!newsList || newsList.length === 0) return fallbackNewsList;
  return newsList.map((news) => ({
    date: String(news.date).replace(/-/g, '/'),
    category: news.category,
    title: news.title,
  }));
}

function isInView(element, margin = 0) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > -margin && rect.top < window.innerHeight + margin && rect.height > 0;
}

// サイト全体の統括。ページ切替・背景・出現アニメーション・モーダルを束ねる
export default function PortfolioApp({ newsList: notionNewsList }) {
  const newsList = useMemo(() => normalizeNewsList(notionNewsList), [notionNewsList]);
  const [currentPage, setCurrentPage] = useState('works');
  const [navPage, setNavPage] = useState('works');
  const [isDark, setIsDark] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const rootRef = useRef(null);
  const mainRef = useRef(null);
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const scrollHintRef = useRef(null);
  const sectionRefs = useRef({});
  const currentPageRef = useRef('works');
  const isTransitioningRef = useRef(false);
  const isModalOpenRef = useRef(false);
  const revealObserverRef = useRef(null);

  const pageElements = useCallback((page) => {
    const section = sectionRefs.current[page];
    if (!section) return [];
    return Array.from(section.querySelectorAll('[data-anim]')).filter(
      (element) => getComputedStyle(element).display !== 'none'
    );
  }, []);

  // 画面外の要素は隠しておき、入ってきたら出現させる
  const armReveals = useCallback(
    (page) => {
      if (isReducedMotion() || !revealObserverRef.current) return;
      pageElements(page).forEach((element) => {
        if (element.dataset.done || element.hasAttribute('data-work-card-anim')) return;
        if (isInView(element, 40)) return;
        element.classList.add('pre');
        revealObserverRef.current.observe(element);
      });
    },
    [pageElements]
  );

  const activatePage = useCallback(
    (page) => {
      currentPageRef.current = page;
      // 直後に要素の位置を測るため、表示切替を同期的に反映する
      flushSync(() => setCurrentPage(page));
      document.body.dataset.theme = page;
      pageElements(page).forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel());
      });
      window.scrollTo(0, 0);
      if (progressRef.current) progressRef.current.style.width = '0%';
    },
    [pageElements]
  );

  const goToPage = useCallback(
    (page) => {
      if (page === currentPageRef.current) {
        window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      if (isTransitioningRef.current) return;
      setNavPage(page);
      if (isReducedMotion()) {
        activatePage(page);
        return;
      }
      isTransitioningRef.current = true;
      const direction =
        pageIdList.indexOf(page) > pageIdList.indexOf(currentPageRef.current) ? 1 : -1;
      const outgoing = pageElements(currentPageRef.current).filter((element) =>
        isInView(element, 60)
      );
      outgoing.forEach((element, index) => {
        element.animate(
          [
            { opacity: 1, translate: '0px 0px', rotate: '0deg', scale: '1', filter: 'blur(0)' },
            {
              opacity: 0,
              translate: `${direction * -130}px -54px`,
              rotate: `${direction * -3.6}deg`,
              scale: '.93',
              filter: 'blur(10px)',
            },
          ],
          {
            duration: 540,
            delay: Math.min(index, 14) * 34,
            easing: EASE2,
            fill: 'forwards',
          }
        );
      });
      // 背景の線文字は遷移中も消さず常時表示する（単語の差し替えは activate 内）
      window.setTimeout(() => {
        activatePage(page);
        const incoming = pageElements(page).filter((element) => isInView(element, 80));
        incoming.slice(0, 22).forEach((element, index) => {
          const delay = Math.min(index, 16) * 52;
          element.classList.remove('pre');
          element.dataset.done = '1';
          element.animate(
            [
              {
                opacity: 0,
                translate: `${direction * 110}px 74px`,
                rotate: `${direction * 3.2}deg`,
                scale: '.94',
                filter: 'blur(9px)',
              },
              {
                opacity: 1,
                translate: `${direction * -8}px -6px`,
                rotate: `${direction * -0.7}deg`,
                scale: '1.008',
                filter: 'blur(0)',
                offset: 0.74,
              },
              { opacity: 1, translate: '0px 0px', rotate: '0deg', scale: '1', filter: 'blur(0)' },
            ],
            { duration: 900, delay, easing: EASE, fill: 'backwards' }
          );
          popExtras(element, delay);
        });
        armReveals(page);
        window.setTimeout(() => {
          isTransitioningRef.current = false;
        }, 950);
      }, 620);
    },
    [activatePage, armReveals, pageElements]
  );

  const handleToggleMode = useCallback(() => {
    setIsDark((previous) => {
      const next = !previous;
      const root = document.documentElement;
      root.classList.add('mode-anim');
      root.dataset.mode = next ? 'dark' : 'light';
      const themeColor = document.getElementById('themeColor');
      if (themeColor) themeColor.setAttribute('content', next ? '#0b1020' : '#fbfcfe');
      window.setTimeout(() => root.classList.remove('mode-anim'), 520);
      return next;
    });
  }, []);

  const handleOpenWork = useCallback((work, index, triggerImage) => {
    setSelectedWork({ work, index, triggerImage });
  }, []);

  const handleModalOpenChange = useCallback((isOpen) => {
    isModalOpenRef.current = isOpen;
    setIsModalOpen(isOpen);
  }, []);

  // 初期化: テーマ・出現オブザーバ・イントロ・フレームループ
  useEffect(() => {
    document.documentElement.dataset.mode = 'light';
    document.body.dataset.theme = 'works';
    const reduced = isReducedMotion();
    const fine = isFinePointer();

    revealObserverRef.current = new IntersectionObserver(
      (entries) => {
        const batch = entries.filter((entry) => entry.isIntersecting);
        batch.forEach((entry, index) => {
          const element = entry.target;
          revealObserverRef.current.unobserve(element);
          if (element.dataset.done) return;
          element.dataset.done = '1';
          element.classList.remove('pre');
          if (reduced) return;
          const delay = Math.min(index, 10) * 70;
          element.animate(
            [
              {
                opacity: 0,
                translate: '0px 64px',
                rotate: `${index % 2 ? 2.4 : -2.4}deg`,
                scale: '.955',
                filter: 'blur(7px)',
              },
              {
                opacity: 1,
                translate: '0px -5px',
                rotate: `${index % 2 ? -0.6 : 0.6}deg`,
                scale: '1.006',
                filter: 'blur(0)',
                offset: 0.74,
              },
              { opacity: 1, translate: '0px 0px', rotate: '0deg', scale: '1', filter: 'blur(0)' },
            ],
            { duration: 880, delay, easing: EASE, fill: 'backwards' }
          );
          popExtras(element, delay);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    armReveals('works');

    // ローダーが抜けるタイミングでヒーローを出す
    let introTimer;
    if (!reduced) {
      introTimer = window.setTimeout(() => {
        const root = rootRef.current;
        if (!root) return;
        const stage = root.querySelector('[data-hero-stage]');
        if (stage) {
          stage.animate(
            [
              { opacity: 0, scale: '.86', filter: 'blur(8px)' },
              { opacity: 1, scale: '1', filter: 'blur(0)' },
            ],
            { duration: 900, delay: 140, easing: EASE, fill: 'backwards' }
          );
        }
        root.querySelectorAll('[data-hero-orb]').forEach((element, index) => {
          element.animate(
            [
              { opacity: 0, scale: '.3' },
              { opacity: 1, scale: '1' },
            ],
            { duration: 750, delay: 300 + index * 110, easing: EASE, fill: 'backwards' }
          );
        });
      }, 520);
    }

    // マウス位置（パララックス用）
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    const handleMouseMove = (event) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !reduced) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const handleScroll = () => {
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = window.scrollY > 90 ? '0' : '1';
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // フレームループ: 背景の濃さ・パララックス・浮遊・画像の視差
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let deepCurrent = 0;
    let deepShown = -1;
    let frameId;
    const frame = (time) => {
      frameId = requestAnimationFrame(frame);
      if (isModalOpenRef.current) {
        lastScrollY = window.scrollY;
        return;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const deepTarget = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      deepCurrent = reduced ? deepTarget : deepCurrent + (deepTarget - deepCurrent) * 0.085;
      if (Math.abs(deepTarget - deepCurrent) < 0.0015) deepCurrent = deepTarget;
      if (
        Math.abs(deepCurrent - deepShown) >= 0.004 ||
        (deepCurrent === deepTarget && deepShown !== deepCurrent)
      ) {
        deepShown = deepCurrent;
        document.documentElement.style.setProperty('--deep', deepCurrent.toFixed(4));
      }
      mouseX += (targetMouseX - mouseX) * 0.055;
      mouseY += (targetMouseY - mouseY) * 0.055;
      if (reduced) return;
      const deltaY = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      velocity += (Math.max(-1, Math.min(1, deltaY / 46)) - velocity) * 0.09;
      if (Math.abs(velocity) < 0.002) velocity = 0;
      document.documentElement.style.setProperty('--vel', velocity.toFixed(3));

      const root = rootRef.current;
      if (!root) return;
      root.querySelectorAll('[data-bg-depth]').forEach((element) => {
        const depth = Number(element.dataset.bgDepth);
        element.style.transform = `translate3d(${-mouseX * depth}px, ${-mouseY * depth * 0.7}px, 0)`;
      });
      const section = sectionRefs.current[currentPageRef.current];
      if (!section) return;
      if (currentPageRef.current === 'works' && window.scrollY < window.innerHeight * 1.2) {
        const stage = section.querySelector('[data-hero-stage]');
        if (stage) {
          stage.style.transform = `rotateY(${mouseX * 7}deg) rotateX(${-mouseY * 6}deg) translate3d(${mouseX * 16}px, ${mouseY * 12}px, 0)`;
        }
        section.querySelectorAll('[data-hero-orb]').forEach((element, index) => {
          const depth = Number(element.dataset.mdepth);
          const float = Math.sin(time / 1400 + index * 1.7) * 9;
          element.style.transform = `translate3d(${mouseX * depth}px, ${mouseY * depth * 0.75 + float}px, 0)`;
        });
      }
      const floatValues = new Map();
      section.querySelectorAll('[data-float]').forEach((element) => {
        floatValues.set(
          element,
          Math.sin(time / 1600 + Number(element.dataset.float) * 2.1) * 8
        );
      });
      const viewportHeight = window.innerHeight;
      section.querySelectorAll('[data-depth]').forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -240 || rect.top > viewportHeight + 240) return;
        const offset =
          (rect.top + rect.height / 2 - viewportHeight / 2) * Number(element.dataset.depth);
        const floatY = floatValues.get(element) || 0;
        element.style.transform = `translate3d(0, ${offset + floatY}px, 0)`;
      });
      section.querySelectorAll('[data-work-image]').forEach((image) => {
        const card = image.closest('[data-work-card]');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;
        const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
        image.style.transform = `scale(1.1) translateY(${progress * -20}px)`;
      });
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(introTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frameId);
      if (revealObserverRef.current) revealObserverRef.current.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sectionClassName = (page) =>
    `${style.page} ${currentPage === page ? style.isActive : ''}`;
  const setSectionRef = (page) => (element) => {
    sectionRefs.current[page] = element;
  };

  return (
    <div ref={rootRef}>
      <Loader />
      <Background
        word={pageBackgroundWord[currentPage]}
        isModalOpen={isModalOpen}
        progressRef={progressRef}
      />
      <Header
        headerRef={headerRef}
        navPage={navPage}
        onSelectPage={goToPage}
        isDark={isDark}
        onToggleMode={handleToggleMode}
      />
      <main className={style.main} ref={mainRef}>
        {currentPage === 'works' && (
          <section className={sectionClassName('works')} ref={setSectionRef('works')}>
            <WorkList isActive onOpenWork={handleOpenWork} scrollHintRef={scrollHintRef} />
          </section>
        )}
        {currentPage === 'profile' && (
          <section className={sectionClassName('profile')} ref={setSectionRef('profile')}>
            <AboutMe />
          </section>
        )}
        {currentPage === 'skills' && (
          <section className={sectionClassName('skills')} ref={setSectionRef('skills')}>
            <SkillList />
          </section>
        )}
        {currentPage === 'numbers' && (
          <section className={sectionClassName('numbers')} ref={setSectionRef('numbers')}>
            <Numbers newsList={newsList} />
          </section>
        )}
        {currentPage === 'news' && (
          <section className={sectionClassName('news')} ref={setSectionRef('news')}>
            <NewsList newsList={newsList} />
          </section>
        )}
      </main>
      <Footer />
      <Modal
        selected={selectedWork}
        onClose={() => setSelectedWork(null)}
        onOpenChange={handleModalOpenChange}
        mainRef={mainRef}
        headerRef={headerRef}
      />
    </div>
  );
}
