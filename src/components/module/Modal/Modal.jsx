"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import style from './Modal.module.scss';

// 作品詳細モーダル。開く時は同心円リングが波紋のように広がり、
// 画像が弧を描いてヒーローへ滑り込む。閉じる時は逆向きに戻る
export default function Modal({ work, onClose }) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    document.body.classList.add('hidden');
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(onClose, 380);
  };

  if (!work) return null;

  return (
    <div
      className={`${style.modal} ${isClosing ? style.closing : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      style={{ '--work-color': work.color, '--work-sub-color': work.subColor }}
    >
      <div className={style.overlay} onClick={handleClose} />
      <div className={style.rings} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={style.sheet}>
        <button type="button" className={style.closeButton} onClick={handleClose} aria-label="閉じる">
          ×
        </button>
        <div className={style.hero}>
          <Image loader={({ src }) => src} src={work.image} alt={work.title} fill sizes="900px" />
        </div>
        <div className={style.card}>
          <span className={style.outlineNumber} aria-hidden="true">
            {work.number.replace('W.', '')}
          </span>
          <div className={style.head}>
            <span className={style.numberChip}>{work.number}</span>
            <span className={style.category}>{work.category}</span>
          </div>
          <h3 className={style.title}>{work.buttonLabel}</h3>
          <p className={style.lead}>{work.description}</p>

          <h4 className={style.sectionTitle}>制作過程</h4>
          <ol className={style.stepList}>
            {work.stepList.map((step, index) => (
              <li key={step.title} className={style.step}>
                <span className={style.stepDot} aria-hidden="true" />
                <p className={style.stepNumber}>STEP {String(index + 1).padStart(2, '0')}</p>
                <p className={style.stepTitle}>{step.title}</p>
                <p className={style.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>

          <h4 className={style.sectionTitle}>使った技術</h4>
          <ul className={style.stackList}>
            {work.stackList.map((stack) => (
              <li key={stack}>{stack}</li>
            ))}
          </ul>
          <p className={style.period}>制作期間：{work.period}</p>

          <h4 className={style.sectionTitle}>苦労した点・工夫した点</h4>
          <div className={style.challenge}>
            <p>{work.challenge}</p>
          </div>

          {work.status === 'open' ? (
            <a className={style.siteLink} href={work.url} target="_blank" rel="noreferrer">
              サイトを見る
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className={style.siteLinkDisabled}>Coming Soon</span>
          )}
        </div>
      </div>
    </div>
  );
}
