"use client";
import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import style from './Modal.module.scss';
import { isReducedMotion } from '../Reveal/animation.js';

// 開閉の動きはこのページのモチーフ（円形オーブ・同心円リング・奥行き）から組み立てたもの:
// 開く時はカードが手前へ浮き上がり、中心からテーマ色のリングが波紋のように広がる。
// 画像は緩やかな弧を描いてヒーロー位置へ滑り込み、シートは下から浮上してくる。
// 閉じる時はリングがカードへ収束し、画像が元のカードへ戻って収まる
const CALM_OUT = 'cubic-bezier(.25,.75,.3,1)';
const CALM_INOUT = 'cubic-bezier(.45,.05,.2,1)';
const T_LIFT = 260;
const T_GLIDE = 640;

function cancelAnimations(elements) {
  elements.forEach((element) => {
    if (element) element.getAnimations().forEach((animation) => animation.cancel());
  });
}

// 傾いたヒーロー画像の中心・実寸・角度。外接矩形ではなく回転前の寸法で着地させる
function heroGeometry(box) {
  const rect = box.getBoundingClientRect();
  let angle = 0;
  const computed = getComputedStyle(box);
  if (computed.transform && computed.transform !== 'none') {
    const match = computed.transform.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (match) {
      const values = match[1].split(',').map(parseFloat);
      if (values.length >= 2) angle = (Math.atan2(values[1], values[0]) * 180) / Math.PI;
    }
  }
  return {
    centerX: rect.left + rect.width / 2,
    centerY: rect.top + rect.height / 2,
    width: box.offsetWidth || rect.width,
    height: box.offsetHeight || rect.height,
    angle,
    radius: parseFloat(computed.borderTopLeftRadius) || 28,
  };
}

function triggerAngle(image) {
  const button = image.closest('button');
  if (!button) return 0;
  const computed = getComputedStyle(button);
  let angle = 0;
  if (computed.rotate && computed.rotate !== 'none') angle += parseFloat(computed.rotate) || 0;
  if (computed.transform && computed.transform !== 'none') {
    const match = computed.transform.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (match) {
      const values = match[1].split(',').map(parseFloat);
      if (values.length >= 2) angle += (Math.atan2(values[1], values[0]) * 180) / Math.PI;
    }
  }
  return angle;
}

function imageScale(image) {
  const transform = getComputedStyle(image).transform;
  if (transform && transform !== 'none') {
    const match = transform.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (match) {
      const values = match[1].split(',').map(parseFloat);
      if (values.length && isFinite(values[0]) && values[0] > 0) return values[0];
    }
  }
  return 1;
}

// 作品詳細モーダル。selected が入ったら開き、閉じ終わってから onClose を呼ぶ
export default function Modal({ selected, onClose, onOpenChange, mainRef, headerRef }) {
  const backdropRef = useRef(null);
  const sheetRef = useRef(null);
  const scrollRef = useRef(null);
  const closeButtonRef = useRef(null);
  const heroBoxRef = useRef(null);
  const bodyRef = useRef(null);
  const stateRef = useRef({
    isOpen: false,
    isClosing: false,
    generation: 0,
    cloneElement: null,
    ringElements: [],
    hiddenHeroBox: null,
    hiddenCardBox: null,
  });

  const clearFlip = useCallback(() => {
    const state = stateRef.current;
    if (state.cloneElement) {
      state.cloneElement.remove();
      state.cloneElement = null;
    }
    state.ringElements.forEach((ring) => ring.remove());
    state.ringElements = [];
    if (state.hiddenHeroBox) {
      state.hiddenHeroBox.style.visibility = '';
      state.hiddenHeroBox = null;
    }
  }, []);

  const restoreCardBox = useCallback(() => {
    const state = stateRef.current;
    if (state.hiddenCardBox) {
      state.hiddenCardBox.style.visibility = '';
      state.hiddenCardBox = null;
    }
  }, []);

  const spawnRings = useCallback((centerX, centerY, size, contract) => {
    const state = stateRef.current;
    ['', style.r2, style.r3].forEach((extraClass, index) => {
      const ring = document.createElement('div');
      ring.className = `${style.flipRing} ${extraClass}`;
      ring.setAttribute('aria-hidden', 'true');
      ring.style.left = `${centerX - size / 2}px`;
      ring.style.top = `${centerY - size / 2}px`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      document.body.appendChild(ring);
      state.ringElements.push(ring);
      ring.animate(
        contract
          ? [
              { transform: 'scale(2.3) rotate(0deg)', opacity: 0 },
              {
                transform: `scale(1.25) rotate(${index % 2 ? -14 : 14}deg)`,
                opacity: 0.5,
                offset: 0.55,
              },
              { transform: `scale(.62) rotate(${index % 2 ? -24 : 24}deg)`, opacity: 0 },
            ]
          : [
              { transform: 'scale(.55) rotate(0deg)', opacity: 0.55 },
              { transform: `scale(2.6) rotate(${index % 2 ? -20 : 20}deg)`, opacity: 0 },
            ],
        { duration: contract ? 640 : 820, delay: index * 110, easing: CALM_OUT, fill: 'both' }
      );
    });
  }, []);

  const createClone = useCallback((imageSrc, from) => {
    const clone = document.createElement('div');
    clone.className = style.flipClone;
    clone.setAttribute('aria-hidden', 'true');
    const cloneImage = document.createElement('img');
    cloneImage.src = imageSrc;
    cloneImage.alt = '';
    clone.appendChild(cloneImage);
    clone.style.left = from.left;
    clone.style.top = from.top;
    clone.style.width = from.width;
    clone.style.height = from.height;
    clone.style.borderRadius = from.borderRadius;
    document.body.appendChild(clone);
    stateRef.current.cloneElement = clone;
    return { clone, cloneImage };
  }, []);

  // 開く
  useEffect(() => {
    if (!selected) return;
    const state = stateRef.current;
    const generation = ++state.generation;
    state.isOpen = true;
    state.isClosing = false;
    clearFlip();
    restoreCardBox();
    const backdrop = backdropRef.current;
    const sheet = sheetRef.current;
    const closeButton = closeButtonRef.current;
    const scrollElement = scrollRef.current;
    const mainElement = mainRef.current;
    const headerElement = headerRef.current;
    if (!backdrop || !sheet || !closeButton || !scrollElement) return;
    cancelAnimations([backdrop, sheet, closeButton, mainElement, headerElement]);
    scrollElement.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    onOpenChange(true);
    if (isReducedMotion()) {
      backdrop.style.opacity = '1';
      sheet.style.opacity = '1';
      closeButton.focus({ preventScroll: true });
      return;
    }
    backdrop.style.opacity = '';
    sheet.style.opacity = '';
    const heroBox = heroBoxRef.current;
    const heroImage = heroBox ? heroBox.querySelector('img') : null;
    // シートを動かす前に静止状態を測る。着地位置と傾きはここで確定させる
    const destination = heroBox ? heroGeometry(heroBox) : null;
    const heroRadius = destination ? destination.radius : 28;
    backdrop.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 600,
      easing: 'ease-out',
      fill: 'forwards',
    });
    // 背景は奥へ少し沈んで消える（ぼけは backdrop の blur が担う）
    if (mainElement) {
      mainElement.animate(
        [
          { opacity: 1, transform: 'scale(1) translateY(0)' },
          { opacity: 0, transform: 'scale(.982) translateY(10px)' },
        ],
        { duration: 520, delay: 30, easing: CALM_INOUT, fill: 'forwards' }
      );
    }
    if (headerElement) {
      headerElement.animate(
        [
          { opacity: 1, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(.98)' },
        ],
        { duration: 420, easing: CALM_INOUT, fill: 'forwards' }
      );
    }
    // シートは下から浮上してくる。画像が滑り込む間はヒーロー部分だけ空けておく
    sheet.animate(
      [
        { opacity: 0, transform: 'translateY(38px) scale(.986)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ],
      { duration: 720, delay: 170, easing: CALM_OUT, fill: 'both' }
    );
    const triggerImage = selected.triggerImage;
    if (triggerImage && heroImage && destination && destination.width > 0) {
      const box =
        triggerImage.closest('[data-work-card]') ||
        triggerImage.closest('button') ||
        triggerImage;
      const rect = box.getBoundingClientRect();
      const startWidth = box.offsetWidth || rect.width;
      const startHeight = box.offsetHeight || rect.height;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = triggerAngle(triggerImage);
      const radius = parseFloat(getComputedStyle(box).borderTopLeftRadius) || 24;
      const from = {
        left: `${centerX - startWidth / 2}px`,
        top: `${centerY - startHeight / 2}px`,
        width: `${startWidth}px`,
        height: `${startHeight}px`,
        borderRadius: `${radius}px`,
      };
      const land = {
        left: `${destination.centerX - destination.width / 2}px`,
        top: `${destination.centerY - destination.height / 2}px`,
        width: `${destination.width}px`,
        height: `${destination.height}px`,
        borderRadius: `${heroRadius}px`,
      };
      heroBox.style.visibility = 'hidden';
      state.hiddenHeroBox = heroBox;
      box.style.visibility = 'hidden';
      state.hiddenCardBox = box;
      const { clone, cloneImage } = createClone(triggerImage.src, from);
      const startScale = imageScale(triggerImage);
      cloneImage.style.transform = `scale(${startScale})`;
      // カード中心からリングが波紋のように広がる
      spawnRings(centerX, centerY, Math.min(startWidth, startHeight) * 0.92, false);
      // 浮き上がってから、緩やかな弧を描いてヒーローへ滑り込む
      clone.animate(
        [
          { transform: `rotate(${angle}deg) translateY(0) scale(1)`, offset: 0 },
          {
            transform: `rotate(${angle + (destination.angle - angle) * 0.35}deg) translateY(-14px) scale(1.035)`,
            offset: T_LIFT / (T_LIFT + T_GLIDE),
          },
          {
            transform: `rotate(${angle + (destination.angle - angle) * 0.75}deg) translateY(-24px) scale(1.014)`,
            offset: 0.68,
          },
          { transform: `rotate(${destination.angle}deg) translateY(0) scale(1)`, offset: 1 },
        ],
        { duration: T_LIFT + T_GLIDE, easing: CALM_INOUT, fill: 'forwards' }
      );
      clone.animate(
        [
          { boxShadow: '0 12px 28px rgba(0,0,0,.10)' },
          { boxShadow: '0 24px 44px rgba(0,0,0,.16)', offset: 0.4 },
          { boxShadow: '0 14px 30px rgba(0,0,0,.14),0 4px 10px rgba(0,0,0,.08)' },
        ],
        { duration: T_LIFT + T_GLIDE, easing: CALM_INOUT, fill: 'forwards' }
      );
      const glide = clone.animate([from, land], {
        duration: T_GLIDE,
        delay: T_LIFT,
        easing: CALM_INOUT,
        fill: 'both',
      });
      // カード内の拡大分を戻し、着地で実画像とぴったり重ねる
      cloneImage.animate(
        [{ transform: `scale(${startScale})` }, { transform: 'scale(1)' }],
        { duration: T_GLIDE, delay: T_LIFT, easing: CALM_INOUT, fill: 'both' }
      );
      glide.onfinish = () => {
        if (generation === state.generation) {
          clearFlip();
          restoreCardBox();
        }
      };
    }
    if (bodyRef.current) {
      bodyRef.current.animate(
        [
          { opacity: 0, transform: 'translateY(20px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 580, delay: 520, easing: CALM_OUT, fill: 'backwards' }
      );
    }
    closeButton.animate(
      [
        { opacity: 0, transform: 'scale(.82) rotate(-14deg)' },
        { opacity: 1, transform: 'scale(1) rotate(0deg)' },
      ],
      { duration: 460, delay: 640, easing: CALM_OUT, fill: 'backwards' }
    );
    closeButton.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const handleClose = useCallback(() => {
    const state = stateRef.current;
    if (!state.isOpen || !selected) return;
    state.isOpen = false;
    state.isClosing = true;
    const generation = ++state.generation;
    clearFlip();
    restoreCardBox();
    const backdrop = backdropRef.current;
    const sheet = sheetRef.current;
    const mainElement = mainRef.current;
    const headerElement = headerRef.current;
    const finishClose = () => {
      if (generation !== state.generation) return;
      state.isClosing = false;
      document.body.style.overflow = '';
      onOpenChange(false);
      clearFlip();
      restoreCardBox();
      cancelAnimations([backdrop, sheet, mainElement, headerElement]);
      if (backdrop) backdrop.style.opacity = '';
      if (sheet) sheet.style.opacity = '';
      onClose();
    };
    if (isReducedMotion()) {
      cancelAnimations([backdrop, sheet, mainElement, headerElement]);
      if (backdrop) backdrop.style.opacity = '';
      if (sheet) sheet.style.opacity = '';
      finishClose();
      return;
    }
    // 開く途中でも現在値から戻し、跳ねさせない
    const mainOpacity = mainElement ? parseFloat(getComputedStyle(mainElement).opacity) : 1;
    const headerOpacity = headerElement ? parseFloat(getComputedStyle(headerElement).opacity) : 1;
    let backdropOpacity = backdrop ? parseFloat(getComputedStyle(backdrop).opacity) : 1;
    let sheetOpacity = sheet ? parseFloat(getComputedStyle(sheet).opacity) : 1;
    if (!isFinite(backdropOpacity)) backdropOpacity = 1;
    if (!isFinite(sheetOpacity)) sheetOpacity = 1;
    // アニメーションを止めても見た目が跳ねないよう、現在値をインラインへ移してから測る
    if (backdrop) backdrop.style.opacity = backdropOpacity;
    if (sheet) sheet.style.opacity = sheetOpacity;
    cancelAnimations([backdrop, sheet, mainElement, headerElement]);
    const heroBox = heroBoxRef.current;
    const heroImage = heroBox ? heroBox.querySelector('img') : null;
    const triggerImage = selected.triggerImage;
    const box = triggerImage
      ? triggerImage.closest('[data-work-card]') || triggerImage.closest('button')
      : null;
    const sheetRect = sheet ? sheet.getBoundingClientRect() : null;
    const heroRect = heroImage ? heroImage.getBoundingClientRect() : null;
    const boxRect = box ? box.getBoundingClientRect() : null;
    const canFlip = !!(
      heroImage &&
      box &&
      heroRect &&
      boxRect &&
      sheetRect &&
      heroRect.width > 0 &&
      boxRect.width > 0 &&
      heroRect.top >= sheetRect.top - 2 &&
      heroRect.bottom <= window.innerHeight + 2 &&
      boxRect.bottom > 0 &&
      boxRect.top < window.innerHeight
    );
    if (mainElement) {
      mainElement.animate(
        [
          {
            opacity: mainOpacity,
            transform: `scale(${1 - 0.018 * (1 - mainOpacity)}) translateY(${10 * (1 - mainOpacity)}px)`,
          },
          { opacity: 1, transform: 'scale(1) translateY(0)' },
        ],
        { duration: 560, delay: 110, easing: CALM_OUT, fill: 'both' }
      );
    }
    if (headerElement) {
      headerElement.animate(
        [
          { opacity: headerOpacity, transform: `scale(${1 - 0.02 * (1 - headerOpacity)})` },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 460, delay: 130, easing: CALM_OUT, fill: 'both' }
      );
    }
    if (backdrop) {
      backdrop.animate([{ opacity: backdropOpacity }, { opacity: 0 }], {
        duration: 560,
        delay: 60,
        easing: 'ease-out',
        fill: 'both',
      });
    }
    if (canFlip) {
      // 画像が元のカードへ弧を描いて戻り、リングがカードへ収束する
      const geometry = heroGeometry(heroBox);
      const heroRadius = geometry.radius;
      const startWidth = box.offsetWidth || boxRect.width;
      const startHeight = box.offsetHeight || boxRect.height;
      const centerX = boxRect.left + boxRect.width / 2;
      const centerY = boxRect.top + boxRect.height / 2;
      const angle = triggerAngle(triggerImage);
      const radius = parseFloat(getComputedStyle(box).borderTopLeftRadius) || 24;
      const from = {
        left: `${geometry.centerX - geometry.width / 2}px`,
        top: `${geometry.centerY - geometry.height / 2}px`,
        width: `${geometry.width}px`,
        height: `${geometry.height}px`,
        borderRadius: `${heroRadius}px`,
      };
      const land = {
        left: `${centerX - startWidth / 2}px`,
        top: `${centerY - startHeight / 2}px`,
        width: `${startWidth}px`,
        height: `${startHeight}px`,
        borderRadius: `${radius}px`,
      };
      heroBox.style.visibility = 'hidden';
      state.hiddenHeroBox = heroBox;
      box.style.visibility = 'hidden';
      state.hiddenCardBox = box;
      const { clone, cloneImage } = createClone(triggerImage.src, from);
      spawnRings(centerX, centerY, Math.min(startWidth, startHeight) * 0.92, true);
      sheet.animate(
        [
          { opacity: sheetOpacity, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(30px) scale(.988)' },
        ],
        { duration: 540, delay: 80, easing: CALM_INOUT, fill: 'both' }
      );
      clone.animate(
        [
          { transform: `rotate(${geometry.angle}deg) translateY(0) scale(1)`, offset: 0 },
          {
            transform: `rotate(${geometry.angle + (angle - geometry.angle) * 0.65}deg) translateY(-20px) scale(1.018)`,
            offset: 0.45,
          },
          { transform: `rotate(${angle}deg) translateY(0) scale(1)`, offset: 1 },
        ],
        { duration: 660, delay: 50, easing: CALM_INOUT, fill: 'both' }
      );
      clone.animate(
        [
          { boxShadow: '0 14px 30px rgba(0,0,0,.14),0 4px 10px rgba(0,0,0,.08)' },
          { boxShadow: '0 24px 44px rgba(0,0,0,.16)', offset: 0.45 },
          { boxShadow: '0 12px 28px rgba(0,0,0,.10)' },
        ],
        { duration: 660, delay: 50, easing: CALM_INOUT, fill: 'both' }
      );
      const back = clone.animate([from, land], {
        duration: 660,
        delay: 50,
        easing: CALM_INOUT,
        fill: 'both',
      });
      cloneImage.animate(
        [{ transform: 'scale(1)' }, { transform: `scale(${imageScale(triggerImage)})` }],
        { duration: 660, delay: 50, easing: CALM_INOUT, fill: 'both' }
      );
      back.onfinish = finishClose;
    } else {
      // ヒーローが見えていない時は、シートが沈んで消えるだけにする
      const animation = sheet.animate(
        [
          { opacity: sheetOpacity, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(34px) scale(.986)' },
        ],
        { duration: 520, easing: CALM_INOUT, fill: 'both' }
      );
      animation.onfinish = finishClose;
    }
    if (triggerImage && triggerImage.closest('button')) {
      triggerImage.closest('button').focus({ preventScroll: true });
    }
  }, [selected, onClose, onOpenChange, mainRef, headerRef, clearFlip, restoreCardBox, spawnRings, createClone]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleClose]);

  if (!selected) return null;

  const { work, index } = selected;
  const detail = work.detail;
  const number = `0${index + 1}`.slice(-2);

  return (
    <div className={style.detail} style={{ display: 'block' }} role="dialog" aria-modal="true" aria-label="詳細">
      <div className={style.backdrop} ref={backdropRef} onClick={handleClose}></div>
      <div
        className={style.sheet}
        ref={sheetRef}
        style={{ '--bc': detail.color, '--bc2': detail.subColor }}
      >
        <button
          type="button"
          className={style.close}
          ref={closeButtonRef}
          aria-label="閉じる"
          onClick={handleClose}
        >
          ×
        </button>
        <div className={style.sheetScroll} ref={scrollRef}>
          <div
            className={style.dhero}
            ref={heroBoxRef}
            style={{ '--bc': detail.color, '--bc2': detail.subColor }}
          >
            <Image loader={({ src }) => src} src={work.image} alt={work.name} />
          </div>
          <div
            className={style.behindBody}
            ref={bodyRef}
            style={{ '--bc': detail.color, '--bc2': detail.subColor }}
          >
            <span className={style.behindGhost} aria-hidden="true">
              {number}
            </span>
            <div className={style.behindHead}>
              <span className={style.behindChip}>W.{number}</span>
              <span className={style.behindEn}>
                {detail.english} — {detail.category}
              </span>
            </div>
            <h3>{detail.title}</h3>
            <p className={style.behindLead}>{detail.lead}</p>
            <p className={style.behindLabel}>制作過程</p>
            <ol className={style.process}>
              {detail.processList.map((step, stepIndex) => (
                <li key={step.title}>
                  <span className={style.pNo}>STEP {`0${stepIndex + 1}`.slice(-2)}</span>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className={style.behindTech}>
              <span className={style.tLabel}>使った技術</span>
              {detail.techList.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className={style.struggle}>
              <span className={style.sLabel}>苦労した点・工夫した点</span>
              <p>{detail.struggle}</p>
            </div>
            {detail.url && (
              <a
                className={style.behindLink}
                href={detail.url}
                target="_blank"
                rel="noopener"
              >
                サイトを見る →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
