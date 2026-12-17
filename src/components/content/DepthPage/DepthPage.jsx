"use client";
// 完全再現を優先した単一コンポーネント実装。
// 後段で JSX コンポーネント分割と SCSS Modules 化へ段階的に移す前提で、
// まず本体デザインの構造・寸法・アニメーションを一枚で固定する。
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import header_logo from '/public/images/header/header_logo.svg';
import mainView_title from '/public/images/mainView/mainView_title.svg';
import profile_icon from '/public/images/aboutMe/icon/profile_icon.webp';
import { decorationPhotos } from '../../module/Decoration/data/decorationData.js';
import { workData } from '../WorkList/data/workData.js';
import { profileSummary, profileCardList, hobbyList } from '../AboutMe/data/profileData.js';
import { skillData } from '../SkillList/data/skillData.js';
import { fallbackNewsList } from '../NewsList/data/newsData.js';

// ===== reveal =====
// スクロールで画面に入ったらふわっと表示する共通部品
function Reveal({ children, className = '', delay = 0 }) {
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
      { threshold: 0.08, rootMargin: '0px 0px 12% 0px' }
    );
    observer.observe(element);
    const checkPosition = () => {
      if (element.getBoundingClientRect().top < window.innerHeight * 1.35) {
        setIsVisible(true);
      }
    };
    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    const safetyTimer = window.setTimeout(() => setIsVisible(true), 900);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkPosition);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`${'reveal-reveal'} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ===== heading =====
// 各ページ共通の見出し。「01 — WORKS」＋大きな英字＋右寄せの説明
function PageHeading({ numberLabel, title, description }) {
  return (
    <div className={'heading-page-heading'}>
      <p className={'heading-number-label'}>{numberLabel}</p>
      <div className={'heading-title-row'}>
        <h2>{title}</h2>
        <p className={'heading-description'}>{description}</p>
      </div>
      <hr className={'heading-rule'} />
    </div>
  );
}

// ===== decoration =====
// 浮かぶ円形の装飾写真。photoIndex で使う写真を選ぶ
function DecorationPhoto({ photoIndex = 0, className = '' }) {
  const photo = decorationPhotos[photoIndex % decorationPhotos.length];
  return (
    <div className={`${'decoration-orb'} ${className}`} aria-hidden="true">
      <Image loader={({ src }) => src} src={photo.src} alt={photo.alt} fill sizes="240px" />
    </div>
  );
}

// ===== header =====
// 左上に追従するロゴ、右上のライト／ダーク切替、下部中央のピル型メニュー
function Header({ pageList, currentPage, onSelectPage, mode, onToggleMode }) {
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
    <header className={'header-header'}>
      <button
        type="button"
        className={'header-logo'}
        onClick={() => onSelectPage('works')}
        aria-label="zatty's Portfolio トップへ"
      >
        <Image loader={({ src }) => src} src={header_logo} alt="ヘッダーロゴ" />
      </button>

      <button
        type="button"
        className={`${'header-mode-toggle'} ${mode === 'dark' ? 'header-dark' : ''}`}
        onClick={onToggleMode}
        aria-label={mode === 'dark' ? 'ライトモードに切り替える' : 'ダークモードに切り替える'}
      >
        <span className={'header-sun-icon'} aria-hidden="true">☀</span>
        <span className={'header-moon-icon'} aria-hidden="true">☾</span>
        <span className={'header-mode-knob'} aria-hidden="true" />
      </button>

      <nav className={'header-menu'} ref={menuRef} aria-label="ページ切り替え">
        <span className={'header-selected-pill'} style={pillStyle} aria-hidden="true" />
        {pageList.map((page) => (
          <button
            key={page.id}
            type="button"
            data-page={page.id}
            className={`${'header-menu-button'} ${currentPage === page.id ? 'header-active' : ''}`}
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

// ===== footer =====
const footerLinkList = [
  { name: 'Portfolio', url: 'https://zatty-5118.github.io/portfolio/' },
  { name: 'Blog', url: 'https://zatty-5118.github.io/blog/' },
  { name: 'Storybook', url: 'https://zatty-5118.github.io/storybook/' },
  { name: 'GitHub', url: 'https://github.com/zatty-5118/' },
];

function Footer() {
  return (
    <footer className={'footer-footer'}>
        <p className={'footer-outline-name'} aria-hidden="true">zatty</p>
        <ul className={'footer-link-list'}>
          {footerLinkList.map((link) => (
            <li key={link.name}>
              <Link href={link.url} target="_blank" className={'footer-footer-link'}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
    </footer>
  );
}

// ===== hero =====
// Works ページ冒頭のヒーロー。タイトルは3層の重なりで奥行きを出す
function MainView() {
  return (
    <section className={'hero-main-view'}>
      <DecorationPhoto photoIndex={6} className={'hero-orb-beach'} />
      <DecorationPhoto photoIndex={0} className={'hero-orb-castle'} />
      <DecorationPhoto photoIndex={2} className={'hero-orb-halloween'} />
      <DecorationPhoto photoIndex={7} className={'hero-orb-starry'} />
      <div className={'hero-title-stage'}>
        <h1 className={'hero-page-title'} aria-label="zatty's Portfolio">
          <span className={`${'hero-title-layer'} ${'hero-title-layer-back'}`} aria-hidden="true">
            <Image loader={({ src }) => src} src={mainView_title} alt="" />
          </span>
          <span className={`${'hero-title-layer'} ${'hero-title-layer-middle'}`} aria-hidden="true">
            <Image loader={({ src }) => src} src={mainView_title} alt="" />
          </span>
          <span className={`${'hero-title-layer'} ${'hero-title-layer-face'}`}>
            <Image loader={({ src }) => src} src={mainView_title} alt="zatty's Portfolio ロゴ" priority />
          </span>
        </h1>
        <p className={'hero-sub-title'}>
          フロントエンドエンジニア <span className={'hero-sub-title-mark'}>×</span> デザイン
        </p>
      </div>
      <div className={'hero-scroll-down'} aria-hidden="true">
        <span className={'hero-scroll-text'}>SCROLL</span>
        <span className={'hero-scroll-line'} />
      </div>
    </section>
  );
}

// ===== modal =====
// 作品詳細モーダル。開く時は同心円リングが波紋のように広がり、
// 画像が弧を描いてヒーローへ滑り込む。閉じる時は逆向きに戻る
function Modal({ work, onClose }) {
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
      className={`${'modal-modal'} ${isClosing ? 'modal-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      style={{ '--work-color': work.color, '--work-sub-color': work.subColor }}
    >
      <div className={'modal-overlay'} onClick={handleClose} />
      <div className={'modal-rings'} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={'modal-sheet'}>
        <button type="button" className={'modal-close-button'} onClick={handleClose} aria-label="閉じる">
          ×
        </button>
        <div className={'modal-hero'}>
          <Image loader={({ src }) => src} src={work.image} alt={work.title} fill sizes="900px" />
        </div>
        <div className={'modal-card'}>
          <span className={'modal-outline-number'} aria-hidden="true">
            {work.number.replace('W.', '')}
          </span>
          <div className={'modal-head'}>
            <span className={'modal-number-chip'}>{work.number}</span>
            <span className={'modal-category'}>{work.category}</span>
          </div>
          <h3 className={'modal-title'}>{work.buttonLabel}</h3>
          <p className={'modal-lead'}>{work.description}</p>

          <h4 className={'modal-section-title'}>制作過程</h4>
          <ol className={'modal-step-list'}>
            {work.stepList.map((step, index) => (
              <li key={step.title} className={'modal-step'}>
                <span className={'modal-step-dot'} aria-hidden="true" />
                <p className={'modal-step-number'}>STEP {String(index + 1).padStart(2, '0')}</p>
                <p className={'modal-step-title'}>{step.title}</p>
                <p className={'modal-step-text'}>{step.text}</p>
              </li>
            ))}
          </ol>

          <h4 className={'modal-section-title'}>使った技術</h4>
          <ul className={'modal-stack-list'}>
            {work.stackList.map((stack) => (
              <li key={stack}>{stack}</li>
            ))}
          </ul>

          <h4 className={'modal-section-title'}>苦労した点・工夫した点</h4>
          <div className={'modal-challenge'}>
            <p>{work.challenge}</p>
          </div>

          {work.url && (
            <a className={'modal-site-link'} href={work.url} target="_blank" rel="noreferrer">
              サイトを見る →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ===== work =====
// 各作品行の脇に置く円形写真の割り当て（photoIndex は 0 始まり）
// 行1: 夕日＋地球儀 / 行2: ハワイ海岸 / 行3: マーライオン＋ホテル / 行4: 城 / 行5: ビーチ＋星空
const rowDecorationList = [
  [
    { photoIndex: 1, className: 'orbRow1Main' },
    { photoIndex: 3, className: 'orbRow1Sub' },
  ],
  [{ photoIndex: 4, className: 'orbRow2Main' }],
  [
    { photoIndex: 5, className: 'orbRow3Main' },
    { photoIndex: 8, className: 'orbRow3Sub' },
  ],
  [{ photoIndex: 0, className: 'orbRow4Main' }],
  [
    { photoIndex: 6, className: 'orbRow5Main' },
    { photoIndex: 7, className: 'orbRow5Sub' },
  ],
];

function WorkList() {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section className={'work-work-list'}>
      <MainView />
      <div className="wrap">
        <Reveal>
          <PageHeading
            numberLabel="01 — WORKS"
            title="Works"
            description="制作物・全5件（タップで詳細）"
          />
        </Reveal>
        <ul className={'work-work-rows'}>
          {workData.map((work, index) => (
            <li
              key={work.id}
              className={`${'work-work-row'} ${index % 2 === 1 ? 'work-reverse' : ''}`}
              style={{
                '--work-color': work.color,
                '--work-sub-color': work.subColor,
                '--arrow-color': work.arrowColor,
              }}
            >
              {rowDecorationList[index].map((decoration) => (
                <DecorationPhoto
                  key={decoration.className}
                  photoIndex={decoration.photoIndex}
                  className={`work-${decoration.className.replace(/([A-Z])/g, '-$1').toLowerCase()}`}
                />
              ))}
              <Reveal className={'work-card-reveal'}>
                <div className={'work-card-wrap'}>
                  <button
                    type="button"
                    className={'work-work-card'}
                    onClick={() => setSelectedWork(work)}
                    aria-label={`${work.buttonLabel}の詳細を開く`}
                  >
                    <span className={'work-work-chip'}>
                      <strong>{work.number}</strong>
                      <span className={'work-work-chip-category'}>{work.chipLabel}</span>
                    </span>
                    <span className={'work-thumbnail'}>
                      <Image
                        loader={({ src }) => src}
                        src={work.image}
                        alt={work.title}
                        fill
                        sizes="(min-width: 861px) 660px, 80vw"
                      />
                    </span>
                    <span className={'work-arrow'} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 18L18 6M9 6h9v9" />
                      </svg>
                    </span>
                  </button>
                  <div className={'work-caption'} aria-hidden="true">
                    <span className={'work-caption-dot'} />
                    <span className={'work-caption-line'} />
                    <h3 className={'work-caption-text'}>{work.buttonLabel}</h3>
                    <span className={'work-caption-number'}>{work.number}</span>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {selectedWork && <Modal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}

// ===== about =====
// 趣味カード用の白い線画アイコン。全て同じ viewBox・線の太さで揃える
function HobbyIcon({ iconName }) {
  const commonProps = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (iconName === 'baseball') {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="22" />
        <path d="M18 16c6 5 6 27 0 32" />
        <path d="M46 16c-6 5-6 27 0 32" />
        <path d="M20 22l4 3M20 32h5M20 42l4-3M44 22l-4 3M44 32h-5M44 42l-4-3" />
      </svg>
    );
  }
  if (iconName === 'travel') {
    // 伸縮ハンドル・縦リブ・キャスター付きのキャリーケース
    return (
      <svg {...commonProps}>
        <path d="M26 8h12M26 8v10M38 8v10" />
        <rect x="17" y="18" width="30" height="34" rx="6" />
        <path d="M25 22v26M32 22v26M39 22v26" />
        <circle cx="24" cy="57" r="2.6" />
        <circle cx="40" cy="57" r="2.6" />
      </svg>
    );
  }
  if (iconName === 'tennis') {
    return (
      <svg {...commonProps}>
        <ellipse cx="27" cy="24" rx="17" ry="20" transform="rotate(-24 27 24)" />
        <path d="M18 12v24M27 6v36M36 12v24M12 18h30M11 28h32" transform="rotate(-24 27 24)" />
        <path d="M38 40l13 15M45 50l6-5" />
        <circle cx="52" cy="16" r="6" />
        <path d="M47 12c3 2 3 6 0 8M57 12c-3 2-3 6 0 8" />
      </svg>
    );
  }
  if (iconName === 'ski') {
    // 垂直・平行な板2枚。先端のシャベル、サイドカット、テール、ビンディング付き
    return (
      <svg {...commonProps}>
        <path d="M22 6c4 1 6 4 6 8l-1.4 34c-.2 4-2.2 7-4.6 7s-4.4-3-4.6-7L16 14c0-4 2-7 6-8z" />
        <path d="M42 6c4 1 6 4 6 8l-1.4 34c-.2 4-2.2 7-4.6 7s-4.4-3-4.6-7L36 14c0-4 2-7 6-8z" />
        <path d="M16.4 16h11.2M36.4 16h11.2" />
        <path d="M22 12v38M42 12v38" />
        <path d="M17.5 31h9M17.5 38h9M37.5 31h9M37.5 38h9" />
        <path d="M9 10v42M55 10v42" />
        <path d="M6 10h6M52 10h6M5 46h8M51 46h8" />
        <path d="M9 52l-2 6M55 52l2 6" />
      </svg>
    );
  }
  if (iconName === 'model') {
    return (
      <svg {...commonProps}>
        <path d="M10 44l18-24 6 6-14 20z" />
        <path d="M28 20l12-8 4 4-10 10" />
        <path d="M14 50c8 4 24 4 36-2" />
        <circle cx="48" cy="42" r="4" />
        <path d="M44 52h10" />
      </svg>
    );
  }
  return (
    <svg {...commonProps}>
      <path d="M18 22h28a10 10 0 0 1 9 14l-3 8a6 6 0 0 1-10 2l-4-5H26l-4 5a6 6 0 0 1-10-2l-3-8a10 10 0 0 1 9-14z" />
      <path d="M20 30v10M15 35h10" />
      <circle cx="42" cy="31" r="2" fill="currentColor" stroke="none" />
      <circle cx="49" cy="38" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function AboutMe() {
  return (
    <section className={'about-about-me'}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="02 — PROFILE" title="Profile" description="自己紹介" />
        </Reveal>

        <div className={'about-profile-top'}>
          <Reveal className={'about-photo-reveal'}>
            <div className={'about-profile-photo'}>
              <span className={'about-ring-outer'} aria-hidden="true" />
              <span className={'about-ring-inner'} aria-hidden="true" />
              <span className={'about-portrait'}>
                <Image loader={({ src }) => src} src={profile_icon} alt="プロフィール画像" fill sizes="400px" />
              </span>
              <DecorationPhoto photoIndex={8} className={'about-small-orb'} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={'about-summary-block'}>
              <p className={'about-summary'}>{profileSummary}</p>
            </div>
          </Reveal>
        </div>

        <ul className={'about-profile-card-list'}>
          {profileCardList.map((card, index) => (
            <li key={card.number}>
              <Reveal delay={(index % 3) * 90}>
                <article className={'about-profile-card'} style={{ '--card-color': card.color, '--card-sub-color': card.subColor }}>
                  <div className={'about-card-head'}>
                    <span className={'about-number-chip'}>{card.number}</span>
                    <span className={'about-card-label'}>{card.label}</span>
                  </div>
                  <h3>{card.title}</h3>
                  {card.lines.map((line) => (
                    <p key={line} className={'about-card-text'}>{line}</p>
                  ))}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <h3 className={'about-hobby-heading'}>趣味</h3>
        </Reveal>
        <ul className={'about-hobby-list'}>
          {hobbyList.map((hobby, index) => {
            const descriptionParts = hobby.description.split(hobby.keyword);
            return (
              <li key={hobby.number} className={`about-hobby-item${index + 1}`}>
                <Reveal delay={(index % 3) * 90}>
                  <article
                    className={'about-hobby-card'}
                    style={{
                      '--card-color': hobby.color,
                      '--card-sub-color': hobby.subColor,
                      '--card-rotation': `${hobby.rotation}deg`,
                    }}
                  >
                    <span className={'about-hobby-motif'} aria-hidden="true">
                      <HobbyIcon iconName={hobby.iconName} />
                    </span>
                    <div className={'about-hobby-body'}>
                      <span className={'about-number-chip'}>{hobby.number}</span>
                      <p className={'about-hobby-english'}>{hobby.english}</p>
                      <p className={'about-hobby-text'}>
                        {descriptionParts[0]}
                        <strong className={'about-hobby-keyword'}>{hobby.keyword}</strong>
                        {descriptionParts.slice(1).join(hobby.keyword)}
                      </p>
                    </div>
                    <div className={'about-hobby-stub'} aria-hidden="true">
                      <span className={'about-stub-title'}>{hobby.title}</span>
                      <span className={'about-barcode'} />
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ===== skill =====
// 17カテゴリを5つのグループへまとめる（5 / 6 / 13 / 8 / 6 種）
const skillGroupList = [
  { id: 'frontend', label: 'フロントエンド', sectionIdList: ['frontend'] },
  { id: 'libraryFramework', label: 'ライブラリ・フレームワーク', sectionIdList: ['library', 'framework'] },
  {
    id: 'development',
    label: '開発まわり',
    sectionIdList: ['version', 'devTool', 'package', 'execute', 'hosting', 'project', 'chatTool'],
  },
  { id: 'designCmsAi', label: 'デザイン・CMS・AI', sectionIdList: ['designTool', 'cms', 'aiTool'] },
  { id: 'other', label: 'その他', sectionIdList: ['ui', 'backend', 'baas', 'os'] },
];

const rateLabelList = [
  { stars: '☆☆☆', label: '学習予定 / 学習中' },
  { stars: '★☆☆', label: '基礎理解＋既存改修中心' },
  { stars: '★★☆', label: '実務・制作で使える' },
  { stars: '★★★', label: '設計意識＋自走できる' },
];

function StarRating({ rateNumber }) {
  return (
    <span className={'skill-stars'} aria-label={`習熟度 星${rateNumber}つ`}>
      {'★'.repeat(rateNumber)}
      <span className={'skill-empty-stars'}>{'★'.repeat(3 - rateNumber)}</span>
    </span>
  );
}

function SkillList() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  // 全スキルに通し番号 S.01〜 と所属カテゴリ名を付ける
  const allSkillList = useMemo(() => {
    let skillIndex = 0;
    return skillData.flatMap((section) =>
      section.items.map((item) => {
        skillIndex += 1;
        const group = skillGroupList.find((candidate) =>
          candidate.sectionIdList.includes(section.id)
        );
        return {
          ...item,
          number: `S.${String(skillIndex).padStart(2, '0')}`,
          categoryLabel: section.heading,
          groupId: group ? group.id : 'other',
        };
      })
    );
  }, []);

  const visibleSkillList =
    selectedGroup === 'all'
      ? allSkillList
      : allSkillList.filter((item) => item.groupId === selectedGroup);

  return (
    <section className={'skill-skill-list'}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="03 — SKILLS" title="Skills" description="スキル一覧・全38種" />
        </Reveal>

        <Reveal>
          <ul className={'skill-rate-guide'}>
            {rateLabelList.map((rateItem) => (
              <li key={rateItem.label}>
                <span className={'skill-stars'}>{rateItem.stars}</span>
                <span>{rateItem.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={'skill-filter-list'} role="group" aria-label="グループで絞り込む">
          <button
            type="button"
            className={`${'skill-filter-button'} ${selectedGroup === 'all' ? 'skill-active' : ''}`}
            onClick={() => setSelectedGroup('all')}
          >
            すべて
          </button>
          {skillGroupList.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`${'skill-filter-button'} ${selectedGroup === group.id ? 'skill-active' : ''}`}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <ul className={'skill-skill-grid'}>
          {visibleSkillList.map((item, index) => (
            <li key={item.key}>
              <Reveal delay={(index % 2) * 70} className={'skill-card-reveal'}>
                <article className={'skill-skill-card'}>
                  <span className={'skill-skill-number'}>{item.number}</span>
                  <span className={'skill-category-chip'}>{item.categoryLabel}</span>
                  <div className={'skill-skill-head'}>
                    <span className={'skill-icon-frame'}>
                      <Image loader={({ src }) => src} src={item.icon} alt={item.alt} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <StarRating rateNumber={Number(item.rate)} />
                    </div>
                  </div>
                  {item.description && <p className={'skill-description'}>{item.description}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== numbers =====
// 画面に入ったら数字をカウントアップする
function CountUpNumber({ targetNumber }) {
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayNumber(targetNumber);
      return;
    }
    let animationFrameId;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const startTime = performance.now();
        const duration = 1400;
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setDisplayNumber(Math.round(targetNumber * easedProgress));
          if (progress < 1) animationFrameId = requestAnimationFrame(tick);
        };
        animationFrameId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetNumber]);

  return <span ref={numberRef}>{displayNumber}</span>;
}

const processList = [
  { title: 'デザインカンプ', text: 'Adobe XDやFigmaでレイアウトを組み、Illustrator・Photoshopで素材を整えるところから始めます。' },
  { title: 'コーディング', text: 'HTML・CSS・Sass・JavaScriptを土台に、ReactやAstro.js、Next.jsでページを組み立てます。' },
  { title: 'テスト', text: 'レスポンシブ表示や動作を確認し、見た目と使い勝手のずれを潰してから公開に進みます。' },
  { title: '公開・運用', text: 'GitHub PagesやCloudflare Pagesで公開し、更新履歴を残しながら少しずつ育てていきます。' },
];

const milestoneList = [
  { date: '2024.04', title: 'ポートフォリオとブログを開設', text: 'ポートフォリオは2024年4月10日、ブログは2024年4月15日に開設しました。' },
  { date: '2024.09', title: '両サイトのデザインをリニューアル', text: 'ブログは9月27日、ポートフォリオは9月30日にデザインを刷新しました。' },
  { date: '2025.03', title: '両サイトのデザインを再びリニューアル', text: 'ブログは3月16日、ポートフォリオは3月18日に刷新。デザインリニューアルは合計4回です。' },
  { date: '2025.07', title: 'Storybookを公開', text: 'Vite × React × StorybookのUIカタログを2025年7月31日に公開しました。' },
  { date: '2025.08', title: 'ブログに記事検索機能を追加', text: '記事が増えてきたタイミングで、過去記事を探せる検索機能を2025年8月7日に追加しました。' },
  { date: '2026.12.03', title: '最新の更新', text: 'Newsページに記録された最新の更新は、Blogの「ANAフライングホヌでハワイへ！ワイキキを満喫した初日を投稿しました。」です。' },
];

// ニュースが取得できない時の内訳（記録済みの32件分）
const fallbackCategoryList = [
  { category: 'Blog', count: 20, color: '#1d9bf0' },
  { category: 'Portfolio', count: 11, color: '#141414' },
  { category: 'Storybook', count: 1, color: '#ff4785' },
];
const fallbackYearList = [
  { year: 2024, count: 13 },
  { year: 2025, count: 18 },
  { year: 2026, count: 1 },
];

const categoryColorMap = {
  Blog: '#1d9bf0',
  Portfolio: '#141414',
  Storybook: '#ff4785',
};

function Numbers({ newsList = [] }) {
  const skillItemList = useMemo(() => skillData.flatMap((section) => section.items), []);
  const hasNewsData = newsList.length > 0;
  const newsCount = hasNewsData ? newsList.length : 32;

  const rateLabelMap = {
    3: '★★★ 設計意識＋自走できる',
    2: '★★☆ 実務・制作で使える',
    1: '★☆☆ 基礎理解＋既存改修中心',
    0: '☆☆☆ 学習予定 / 学習中',
  };
  const rateCountList = useMemo(() => {
    return [3, 2, 1, 0].map((rate) => ({
      rate,
      label: rateLabelMap[rate],
      count: skillItemList.filter((item) => Number(item.rate) === rate).length,
    }));
  }, [skillItemList]);

  const groupCountList = useMemo(() => {
    return skillGroupList.map((group) => ({
      label: group.label,
      count: skillData
        .filter((section) => group.sectionIdList.includes(section.id))
        .reduce((total, section) => total + section.items.length, 0),
    }));
  }, []);

  const categoryCountList = useMemo(() => {
    if (!hasNewsData) return fallbackCategoryList;
    const categoryMap = new Map();
    newsList.forEach((news) => {
      categoryMap.set(news.category, (categoryMap.get(news.category) || 0) + 1);
    });
    return Array.from(categoryMap.entries()).map(([category, count]) => ({
      category,
      count,
      color: categoryColorMap[category] || '#7050f0',
    }));
  }, [newsList, hasNewsData]);

  const yearCountList = useMemo(() => {
    if (!hasNewsData) return fallbackYearList;
    const yearMap = new Map();
    newsList.forEach((news) => {
      const year = new Date(news.date).getFullYear();
      if (!Number.isNaN(year)) yearMap.set(year, (yearMap.get(year) || 0) + 1);
    });
    return Array.from(yearMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([year, count]) => ({ year, count }));
  }, [newsList, hasNewsData]);

  const maxRateCount = Math.max(...rateCountList.map((item) => item.count), 1);
  const maxGroupCount = Math.max(...groupCountList.map((item) => item.count), 1);
  const maxYearCount = Math.max(...yearCountList.map((item) => item.count), 1);
  const categoryTotal = categoryCountList.reduce((total, item) => total + item.count, 0);

  const bigNumberList = [
    {
      number: 'N.01',
      value: 5,
      unit: '件',
      english: 'WORKS',
      label: '制作物',
      note: 'Worksページに掲載している制作物です。うち3件（ポートフォリオ／ブログ／Storybook）は公開中で、リンクから実際に見られます。',
      color: '#2b3a55',
      subColor: '#1d9bf0',
      rotation: -1.1,
      spanClass: 'statSpan5',
      ghost: '5',
    },
    {
      number: 'N.02',
      value: skillItemList.length,
      unit: '種',
      english: 'SKILLS',
      label: 'スキル',
      note: '17カテゴリに分類して掲載しています。自己評価が最も高い★★★（設計意識＋自走できる）は12種です。',
      color: '#7050f0',
      subColor: '#1d9bf0',
      rotation: 0.8,
      spanClass: 'statSpan7',
      ghost: '38',
    },
    {
      number: 'N.03',
      value: newsCount,
      unit: '件',
      english: 'UPDATES',
      label: '更新履歴',
      note: '2024年4月10日のポートフォリオ開設から、2026年12月3日の最新更新までをNewsページに記録しています。',
      color: '#ff4785',
      subColor: '#f5a623',
      rotation: -0.7,
      spanClass: 'statSpan5',
      ghost: '32',
    },
    {
      number: 'N.04',
      value: 300,
      unit: 'ページ規模',
      english: 'PAGES',
      label: '静的サイト構築',
      note: 'Astro.jsで0から構築した静的サイトの規模です。SkillsページのAstro.jsの説明に記載しています。',
      color: '#10a070',
      subColor: '#0ea5b7',
      rotation: 1,
      spanClass: 'statSpan7',
      ghost: '300',
    },
  ];

  const marqueeText = '5 WORKS — 38 SKILLS — 32 UPDATES — 17 CATEGORIES — 4 RENEWALS — ';

  return (
    <section className={'numbers-numbers'}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="04 — NUMBERS" title="Numbers" description="数字で見る実績" />
        </Reveal>

        <Reveal>
          <p className={'numbers-intro'}>
            制作物・スキル・更新履歴など、このサイトに掲載している情報から数えられる数字だけをまとめました。
          </p>
        </Reveal>

        <ul className={'numbers-stat-grid'}>
          {bigNumberList.map((item, index) => (
            <li key={item.number} className={`numbers-${item.spanClass.replace(/([A-Z])/g, '-$1').toLowerCase()}`}>
              <Reveal delay={index * 90} className={'numbers-card-reveal'}>
                <article
                  className={'numbers-stat-card'}
                  style={{
                    '--card-color': item.color,
                    '--card-sub-color': item.subColor,
                    '--card-rotation': `${item.rotation}deg`,
                  }}
                >
                  <span className={'numbers-stat-ghost'} aria-hidden="true">{item.ghost}</span>
                  <span className={'numbers-number-chip'}>{item.number}</span>
                  <p className={'numbers-stat-english'}>{item.english}</p>
                  <p className={'numbers-stat-number'}>
                    <CountUpNumber targetNumber={item.value} />
                    <span className={'numbers-stat-unit'}>{item.unit}</span>
                  </p>
                  <p className={'numbers-stat-label'}>{item.label}</p>
                  <p className={'numbers-stat-note'}>{item.note}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className={'numbers-block-heading'}>
            <p className={'numbers-block-number'}>N.05 — SKILLS</p>
            <h3>スキルの内訳</h3>
            <p className={'numbers-block-right'}>全38種・17カテゴリ</p>
          </div>
        </Reveal>
        <div className={'numbers-bar-grid'}>
          <Reveal>
            <article className={'numbers-bar-card'}>
              <h3>習熟度別</h3>
              <p className={'numbers-bar-description'}>Skillsページの自己評価（★の数）で分けた内訳です。</p>
              <ul>
                {rateCountList.map((item) => (
                  <li key={item.rate}>
                    <span className={'numbers-bar-label'}>{item.label}</span>
                    <span className={'numbers-bar-track'}>
                      <span className={'numbers-bar-fill'} style={{ width: `${(item.count / maxRateCount) * 100}%` }} />
                    </span>
                    <span className={'numbers-bar-count'}>{item.count}種・{Math.round((item.count / skillItemList.length) * 100)}%</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={'numbers-bar-card'}>
              <h3>分野別</h3>
              <p className={'numbers-bar-description'}>Skillsページの絞り込みと同じ5分野で分けた内訳です。</p>
              <ul>
                {groupCountList.map((item) => (
                  <li key={item.label}>
                    <span className={'numbers-bar-label'}>{item.label}</span>
                    <span className={'numbers-bar-track'}>
                      <span className={'numbers-bar-fill'} style={{ width: `${(item.count / maxGroupCount) * 100}%` }} />
                    </span>
                    <span className={'numbers-bar-count'}>{item.count}種</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className={'numbers-bar-card'}>
              <h3>更新履歴の内訳</h3>
              <p className={'numbers-bar-description'}>Newsページに記録された更新を、対象サイト別に分けた内訳です。</p>
              <div className={'numbers-stacked-bar'} aria-hidden="true">
                {categoryCountList.map((item) => (
                  <span
                    key={item.category}
                    className={'numbers-stacked-segment'}
                    style={{
                      width: `${(item.count / categoryTotal) * 100}%`,
                      background: item.color,
                    }}
                  />
                ))}
              </div>
              <ul className={'numbers-legend-list'}>
                {categoryCountList.map((item) => (
                  <li key={item.category}>
                    <span className={'numbers-legend-dot'} style={{ background: item.color }} />
                    {item.category}
                    <strong>{item.count}件</strong>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={'numbers-bar-card'}>
              <h3>年別の更新件数</h3>
              <p className={'numbers-bar-description'}>Newsページの記録を年ごとに数えた件数です。</p>
              <ul>
                {yearCountList.map((item) => (
                  <li key={item.year}>
                    <span className={'numbers-bar-label'}>{item.year}年</span>
                    <span className={'numbers-bar-track'}>
                      <span className={'numbers-bar-fill'} style={{ width: `${(item.count / maxYearCount) * 100}%` }} />
                    </span>
                    <span className={'numbers-bar-count'}>{item.count}件</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <div className={'numbers-block-heading'}>
            <p className={'numbers-block-number'}>N.06 — UPDATES</p>
            <h3>更新の記録</h3>
            <p className={'numbers-block-right'}>全32件（2024.04.10 — 2026.12.03）</p>
          </div>
        </Reveal>
        <ol className={'numbers-milestone-list'}>
          {milestoneList.map((milestone, index) => (
            <li key={milestone.title}>
              <Reveal delay={(index % 3) * 80} className={'numbers-card-reveal'}>
                <article className={'numbers-milestone-card'}>
                  <p className={'numbers-milestone-date'}>{milestone.date}</p>
                  <h4>{milestone.title}</h4>
                  <p className={'numbers-milestone-text'}>{milestone.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className={'numbers-block-heading'}>
            <p className={'numbers-block-number'}>N.07 — PROCESS</p>
            <h3>一貫して担当する4工程</h3>
            <p className={'numbers-block-right'}>デザインから公開まで</p>
          </div>
        </Reveal>
        <ol className={'numbers-process-list'}>
          {processList.map((process, index) => (
            <li key={process.title}>
              <Reveal delay={index * 90} className={'numbers-card-reveal'}>
                <article className={'numbers-process-card'}>
                  <span className={'numbers-process-number'}>{String(index + 1).padStart(2, '0')}</span>
                  <h4>{process.title}</h4>
                  <p>{process.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className={'numbers-marquee'} aria-hidden="true">
        <div className={'numbers-marquee-track'}>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
    </section>
  );
}

// ===== news =====
const pageSize = 10;

const categoryClassMap = {
  Portfolio: 'portfolio',
  Blog: 'blog',
  Storybook: 'storybook',
};

function formatDate(dateText) {
  const date = new Date(dateText);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

// newsList はサーバー側（page.jsx）で Notion から取得した配列
function NewsList({ newsList: notionNewsList = [] }) {
  const newsList = notionNewsList.length > 0 ? notionNewsList : fallbackNewsList;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const categoryList = useMemo(() => {
    const categorySet = new Set(newsList.map((news) => news.category));
    return Array.from(categorySet);
  }, [newsList]);

  const filteredNewsList = useMemo(() => {
    if (selectedCategory === 'all') return newsList;
    return newsList.filter((news) => news.category === selectedCategory);
  }, [newsList, selectedCategory]);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setVisibleCount(pageSize);
  };

  return (
    <section className={'news-news-list'}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="05 — NEWS" title="News" description="更新履歴" />
        </Reveal>

        <div className={'news-filter-list'} role="group" aria-label="カテゴリで絞り込む">
          <button
            type="button"
            className={`${'news-filter-button'} ${selectedCategory === 'all' ? 'news-active' : ''}`}
            onClick={() => handleSelectCategory('all')}
          >
            すべて
          </button>
          {categoryList.map((category) => (
            <button
              key={category}
              type="button"
              className={`${'news-filter-button'} ${selectedCategory === category ? 'news-active' : ''}`}
              onClick={() => handleSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredNewsList.length === 0 ? (
          <p className={'news-empty'}>表示できるニュースがありません。</p>
        ) : (
          <ul className={'news-news-rows'}>
            {filteredNewsList.slice(0, visibleCount).map((news, index) => (
              <li key={`${news.date}-${news.title}-${index}`}>
                <Reveal delay={(index % 5) * 60}>
                  <article className={'news-news-row'}>
                    <time dateTime={news.date}>{formatDate(news.date)}</time>
                    <span className={`${'news-category'} ${`news-${categoryClassMap[news.category] || 'other'}`}`}>
                      {news.category}
                    </span>
                    <p className={'news-title'}>{news.title}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {visibleCount < filteredNewsList.length && (
          <div className={'news-more-wrap'}>
            <button
              type="button"
              className={'news-more-button'}
              onClick={() => setVisibleCount((count) => count + pageSize)}
            >
              もっと見る
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ===== app =====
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
function DepthPage({ newsList = [] }) {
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
      className={`${'app-portfolio-app'} ${mode === 'dark' ? 'app-dark' : ''}`}
      data-mode={mode}
      onMouseMove={(event) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        event.currentTarget.style.setProperty('--mouse-x', x.toFixed(3));
        event.currentTarget.style.setProperty('--mouse-y', y.toFixed(3));
      }}
      style={{
        '--accent': theme.accent,
        '--accent2': theme.accent2,
        '--tint': theme.tint,
        '--tint2': theme.tint2,
        '--scroll-depth': scrollDepth,
      }}
    >
      {!isLoaderGone && (
        <div className={`${'app-loader'} ${isLoaderLeaving ? 'app-loader-leaving' : ''}`} aria-hidden="true">
          <p className={'app-loader-name'}>
            {'zatty'.split('').map((letter, index) => (
              <span key={index} style={{ animationDelay: `${index * 60}ms` }}>{letter}</span>
            ))}
          </p>
          <p className="depth-loader-sub">FRONTEND ENGINEER</p>
        </div>
      )}

      <div className={'app-background'} aria-hidden="true">
        <span className={`${'app-blob'} ${'app-blob-top'}`} />
        <span className={`${'app-blob'} ${'app-blob-bottom'}`} />
        <span className={'app-dot-grid'} />
        <span className={'app-vertical-rules'} />
        <span className="depth-shape depth-shape-ring-large" />
        <span className="depth-shape depth-shape-ring-small" />
        <span className="depth-shape depth-shape-arch" />
        <span className="depth-shape depth-shape-plus depth-shape-plus-a" />
        <span className="depth-shape depth-shape-plus depth-shape-plus-b" />
        <span className="depth-shape depth-shape-triangle" />
        <span className="depth-shape depth-shape-band" />
        <span className="depth-grain" />
        <span
          ref={outlineWordRef}
          className={'app-outline-word'}
          style={{ fontSize: `${outlineFontSize}px` }}
        >
          {activePage.outlineWord}
        </span>
        <span className={'app-progress-bar'} style={{ transform: `scaleX(${scrollDepth})` }} />
      </div>

      <Header
        pageList={pageList}
        currentPage={currentPage}
        onSelectPage={handleSelectPage}
        mode={mode}
        onToggleMode={() => setMode((previousMode) => (previousMode === 'light' ? 'dark' : 'light'))}
      />

      <main
        className={`${'app-page-main'} ${
          transitionPhase === 'leaving'
            ? 'app-page-leaving'
            : transitionPhase === 'entering'
              ? 'app-page-entering'
              : ''
        }`}
      >
        {renderPage()}
        <Footer />
      </main>
    </div>
  );
}

export default DepthPage;
