"use client";
import { useEffect, useRef, useState } from 'react';
import style from './Reveal.module.scss';

// スクロールで画面に入ったらふわっと表示する共通部品
export default function Reveal({ children, className = '', delay = 0 }) {
  const wrapperRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 12% 0px' }
    );
    observer.observe(element);
    const checkPosition = () => {
      if (element.getBoundingClientRect().top < window.innerHeight * 1.15) {
        setIsVisible(true);
      }
    };
    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    const safetyTimer = window.setTimeout(() => setIsVisible(true), 2500);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkPosition);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`${style.reveal} ${isVisible ? style.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
