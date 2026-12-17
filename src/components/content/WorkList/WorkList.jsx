"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import style from './WorkList.module.scss';
import appStyle from '../PortfolioApp/PortfolioApp.module.scss';
import MainView from '../MainView/MainView.jsx';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import { workData, workRowOrbs } from './data/workData.js';
import { EASE, isFinePointer, isReducedMotion } from '../../module/Reveal/animation.js';

// 制作物一覧。カードは傾いて置かれ、ホバーで3Dに傾きグレアが走る
export default function WorkList({ isActive, onOpenWork, scrollHintRef }) {
  const rowRefs = useRef([]);
  const cardRefs = useRef([]);
  const [dotsState, setDotsState] = useState({ isShown: false, bestIndex: 0 });

  // カードの出現（画面に入ったら奥から浮かび上がる）
  useEffect(() => {
    const reduced = isReducedMotion();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          observer.unobserve(element);
          if (!reduced) {
            const rotation = element.dataset.rot ? Number(element.dataset.rot) : 0;
            element.animate(
              [
                {
                  opacity: 0,
                  transform: `perspective(1300px) translateZ(-420px) translateY(130px) rotateX(24deg) rotate(${rotation}deg)`,
                  filter: 'blur(10px)',
                },
                {
                  opacity: 1,
                  transform: `perspective(1300px) translateZ(0) translateY(0) rotateX(0deg) rotate(${rotation}deg)`,
                  filter: 'blur(0)',
                },
              ],
              { duration: 1150, easing: EASE, fill: 'backwards' }
            );
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -10% 0px' }
    );
    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });
    return () => observer.disconnect();
  }, []);

  // 右端のドットナビゲーション（Worksをスクロールしている間だけ表示）
  useEffect(() => {
    const updateDots = () => {
      const isShown = isActive && window.scrollY > window.innerHeight * 0.55;
      if (!isShown) {
        setDotsState((previous) =>
          previous.isShown ? { ...previous, isShown: false } : previous
        );
        return;
      }
      const viewportHeight = window.innerHeight;
      let bestIndex = 0;
      let bestDistance = Infinity;
      rowRefs.current.forEach((row, index) => {
        if (!row) return;
        const rect = row.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - viewportHeight / 2);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      setDotsState((previous) =>
        previous.isShown && previous.bestIndex === bestIndex
          ? previous
          : { isShown: true, bestIndex }
      );
    };
    updateDots();
    window.addEventListener('scroll', updateDots, { passive: true });
    return () => window.removeEventListener('scroll', updateDots);
  }, [isActive]);

  const handleCardMouseMove = (event, rotation) => {
    if (!isFinePointer() || isReducedMotion()) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const positionX = (event.clientX - rect.left) / rect.width;
    const positionY = (event.clientY - rect.top) / rect.height;
    card.style.transition = 'transform .18s ease-out';
    card.style.transform = `rotate(${rotation * 0.35}deg) rotateY(${(positionX - 0.5) * 15}deg) rotateX(${(0.5 - positionY) * 13}deg) translateZ(26px) scale(1.02)`;
    card.style.setProperty('--gx', `${positionX * 100}%`);
    card.style.setProperty('--gy', `${positionY * 100}%`);
    const arrow = card.querySelector('[data-arrow]');
    if (arrow) arrow.style.translate = `${(positionX - 0.5) * 26}px ${(positionY - 0.5) * 22}px`;
  };

  const handleCardMouseLeave = (event, rotation) => {
    if (!isFinePointer() || isReducedMotion()) return;
    const card = event.currentTarget;
    card.style.transition = `transform .8s ${EASE}`;
    card.style.transform = `rotate(${rotation}deg)`;
    const arrow = card.querySelector('[data-arrow]');
    if (arrow) arrow.style.translate = '';
  };

  const handleDotClick = (index) => {
    const row = rowRefs.current[index];
    if (row) {
      row.scrollIntoView({
        behavior: isReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <>
      <MainView scrollHintRef={scrollHintRef} />
      <div className={`${appStyle.wrap} ${style.worksWrap}`}>
        <PageHeading
          numberLabel="01 — WORKS"
          title="Works"
          description="制作物・全6件（タップで詳細）"
        />
        <div>
          {workData.map((work, index) => {
            const number = `0${index + 1}`.slice(-2);
            const rotation = index % 2 ? 4.5 : -4.5;
            return (
              <div
                key={work.name}
                className={style.workRow}
                data-work-row
                ref={(element) => {
                  rowRefs.current[index] = element;
                }}
              >
                {workRowOrbs[index].map((orb) => (
                  <DecorationPhoto
                    key={orb.src + orb.alt}
                    className={style.rowOrb}
                    src={orb.src}
                    alt={orb.alt}
                    depth={0.1 + orb.floatPhase * 0.05}
                    floatPhase={orb.floatPhase}
                    loading="lazy"
                    style={{ ...orb.style, width: `${orb.size}px`, height: `${orb.size}px` }}
                  />
                ))}
                <button
                  type="button"
                  className={style.work}
                  data-anim
                  data-work-card-anim
                  data-rot={rotation}
                  aria-label={`${work.name} の詳細`}
                  style={{ transform: `rotate(${rotation}deg)` }}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  onMouseMove={(event) => handleCardMouseMove(event, rotation)}
                  onMouseLeave={(event) => handleCardMouseLeave(event, rotation)}
                  onClick={(event) =>
                    onOpenWork(work, index, event.currentTarget.querySelector('[data-work-image]'))
                  }
                >
                  <span className={style.wlabel}>
                    <b>W.{number}</b>
                    <span className={style.wcat}>{work.categoryLabel}</span>
                  </span>
                  <span className={style.card} data-work-card>
                    <Image
                      loader={({ src }) => src}
                      src={work.image}
                      alt={work.name}
                      data-work-image
                    />
                    <span className={style.glare}></span>
                  </span>
                  <span className={style.meta} style={{ '--wc': work.color }}>
                    <span className={style.mDot} aria-hidden="true"></span>
                    <h3>{work.name}</h3>
                    <span className={style.mLine} aria-hidden="true"></span>
                  </span>
                  <span className={style.arrow} data-arrow style={{ background: work.color }}>
                    →
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={`${style.workDots} ${dotsState.isShown ? style.isShown : ''}`}
        aria-label="制作物ナビゲーション"
      >
        {workData.map((work, index) => (
          <button
            key={work.name}
            type="button"
            className={dotsState.bestIndex === index ? style.isOn : ''}
            aria-label={`${work.name} へ`}
            onClick={() => handleDotClick(index)}
          >
            <i></i>
          </button>
        ))}
      </div>
    </>
  );
}
