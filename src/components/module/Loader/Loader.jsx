"use client";
import { useEffect, useRef, useState } from 'react';
import style from './Loader.module.scss';
import { EASE2, isReducedMotion } from '../Reveal/animation.js';

// 起動時のローダー。520ms後に上へ抜けていく
export default function Loader() {
  const loaderRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (isReducedMotion()) {
      setIsVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      const loader = loaderRef.current;
      if (!loader) return;
      loader.animate(
        [
          { transform: 'translateY(0) rotate(0deg)', borderRadius: '0 0 0 0' },
          { transform: 'translateY(-104%) rotate(-2.4deg)', borderRadius: '0 0 46% 46%' },
        ],
        { duration: 760, easing: EASE2, fill: 'forwards' }
      ).onfinish = () => setIsVisible(false);
      window.setTimeout(() => setIsVisible(false), 1500);
    }, 520);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={style.loader} ref={loaderRef} aria-hidden="true">
      <div className={style.lword}>
        {'zatty'.split('').map((character, index) => (
          <span key={index} style={index ? { animationDelay: `${index * 0.06}s` } : undefined}>
            {character}
          </span>
        ))}
      </div>
      <div className={style.lsub}>FRONTEND ENGINEER</div>
    </div>
  );
}
