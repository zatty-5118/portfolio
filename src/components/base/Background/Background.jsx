"use client";
import { useEffect, useRef } from 'react';
import style from './Background.module.scss';

// 背景の線文字を、画面幅から左右8pxずつ空けた幅いっぱいに収める。
// 単語ごとに文字数が違う（NEWS〜PROFILE）ため、実測してフォントサイズを合わせる
function fitBackgroundWord(wordElement) {
  const target = wordElement.clientWidth;
  const text = wordElement.textContent;
  if (!target || !text) return;
  wordElement.style.fontSize = '100px';
  wordElement.style.transform = 'translateY(-50%)';
  const range = document.createRange();
  range.selectNodeContents(wordElement);
  const advance = range.getBoundingClientRect().width;
  if (range.detach) range.detach();
  if (!(advance > 0)) return;
  // 文字の送り幅ではなく、線が実際に描かれる幅（左右の余白を除いた実描画幅）で合わせる。
  // 線の太さ1.5pxが外側へ半分ずつはみ出す分を差し引き、線の外端が左右8pxに収まるようにする
  const measureContext = document.createElement('canvas').getContext('2d');
  measureContext.font = '900 100px Archivo,sans-serif';
  if ('letterSpacing' in measureContext) measureContext.letterSpacing = '0px';
  const metrics = measureContext.measureText(text);
  if (typeof metrics.actualBoundingBoxLeft !== 'number' || typeof metrics.actualBoundingBoxRight !== 'number') {
    wordElement.style.fontSize = `${100 * ((target - 2) / advance)}px`;
    return;
  }
  const inkLeft = -metrics.actualBoundingBoxLeft;
  // canvas側で字間が効かない環境では、実測の送り幅との差分だけ右端を補正する
  const inkRight = metrics.actualBoundingBoxRight + (advance - metrics.width);
  const inkWidth = inkRight - inkLeft;
  if (!(inkWidth > 0)) return;
  const scale = (target - 1.5) / inkWidth;
  wordElement.style.fontSize = `${100 * scale}px`;
  // 中央寄せは送り幅基準なので、実描画の左端が余白8pxの位置に来るよう横へずらす
  const shift = 0.75 - ((target - advance * scale) / 2 + inkLeft * scale);
  wordElement.style.transform = `translateY(-50%) translateX(${shift.toFixed(2)}px)`;
}

// 固定背景（線・格子・図形・にじみ・輪郭文字）とスクロール進捗バー
// マウスパララックスは PortfolioApp のフレームループが data-mdepth を見て動かす
export default function Background({ word, isModalOpen, progressRef }) {
  const wordRef = useRef(null);

  useEffect(() => {
    const wordElement = wordRef.current;
    if (!wordElement) return;
    const fit = () => fitBackgroundWord(wordElement);
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, [word]);

  return (
    <>
      <div className={style.progress} ref={progressRef} aria-hidden="true"></div>
      <div
        className={`${style.background} ${isModalOpen ? style.isModalOpen : ''}`}
        aria-hidden="true"
      >
        <div className={style.bgLines}></div>
        <div className={style.bgGrid} data-bg-depth="6"></div>
        <div className={`${style.shape} ${style.band}`} style={{ top: '12%', left: '-8%' }} data-bg-depth="8"></div>
        <div
          className={`${style.shape} ${style.ring} ${style.dash}`}
          style={{ width: '340px', height: '340px', top: '-120px', left: '-90px' }}
          data-bg-depth="12"
        ></div>
        <div
          className={`${style.shape} ${style.ring}`}
          style={{ width: '150px', height: '150px', bottom: '12%', right: '4%' }}
          data-bg-depth="20"
        ></div>
        <div
          className={`${style.shape} ${style.arch}`}
          style={{ width: '220px', height: '300px', bottom: '-40px', left: '6%' }}
          data-bg-depth="9"
        ></div>
        <div className={`${style.shape} ${style.plus}`} style={{ top: '22%', right: '12%' }} data-bg-depth="26"></div>
        <div
          className={`${style.shape} ${style.plus}`}
          style={{ bottom: '26%', left: '10%', animationDelay: '-3s' }}
          data-bg-depth="18"
        ></div>
        <div className={`${style.shape} ${style.tri}`} style={{ top: '64%', right: '16%' }} data-bg-depth="22"></div>
        <div className={style.bgGrain}></div>
        <div className={`${style.blob} ${style.b1}`} data-bg-depth="14"></div>
        <div className={`${style.blob} ${style.b2}`} data-bg-depth="10"></div>
        <div className={`${style.blob} ${style.b3}`} data-bg-depth="18"></div>
        <div className={style.bgWord} ref={wordRef}>{word}</div>
      </div>
    </>
  );
}
