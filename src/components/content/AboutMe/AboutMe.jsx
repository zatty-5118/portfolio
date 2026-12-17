"use client";
import Image from 'next/image';
import style from './AboutMe.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import { profileSummary, profileCardList, hobbyList } from './data/profileData.js';
import profile_icon from '/public/images/aboutMe/icon/profile_icon.webp';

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

export default function AboutMe() {
  return (
    <section className={style.aboutMe}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="02 — PROFILE" title="Profile" description="自己紹介" />
        </Reveal>

        <div className={style.profileTop}>
          <Reveal className={style.photoReveal}>
            <div className={style.profilePhoto}>
              <span className={style.ringOuter} aria-hidden="true" />
              <span className={style.ringInner} aria-hidden="true" />
              <span className={style.portrait}>
                <Image loader={({ src }) => src} src={profile_icon} alt="プロフィール画像" fill sizes="400px" />
              </span>
              <DecorationPhoto photoIndex={8} className={style.smallOrb} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={style.summaryBlock}>
              <p className={style.summary}>{profileSummary}</p>
            </div>
          </Reveal>
        </div>

        <ul className={style.profileCardList}>
          {profileCardList.map((card, index) => (
            <li key={card.number}>
              <Reveal delay={(index % 3) * 90}>
                <article className={style.profileCard} style={{ '--card-color': card.color, '--card-sub-color': card.subColor }}>
                  <div className={style.cardHead}>
                    <span className={style.numberChip}>{card.number}</span>
                    <span className={style.cardLabel}>{card.label}</span>
                  </div>
                  <h3>{card.title}</h3>
                  {card.lines.map((line) => (
                    <p key={line} className={style.cardText}>{line}</p>
                  ))}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <h3 className={style.hobbyHeading}>趣味</h3>
        </Reveal>
        <ul className={style.hobbyList}>
          {hobbyList.map((hobby, index) => {
            const descriptionParts = hobby.description.split(hobby.keyword);
            return (
              <li key={hobby.number} className={style[`hobbyItem${index + 1}`]}>
                <Reveal delay={(index % 3) * 90}>
                  <article
                    className={style.hobbyCard}
                    style={{
                      '--card-color': hobby.color,
                      '--card-sub-color': hobby.subColor,
                      '--card-rotation': `${hobby.rotation}deg`,
                    }}
                  >
                    <span className={style.hobbyMotif} aria-hidden="true">
                      <HobbyIcon iconName={hobby.iconName} />
                    </span>
                    <div className={style.hobbyBody}>
                      <span className={style.numberChip}>{hobby.number}</span>
                      <p className={style.hobbyEnglish}>{hobby.english}</p>
                      <p className={style.hobbyText}>
                        {descriptionParts[0]}
                        <strong className={style.hobbyKeyword}>{hobby.keyword}</strong>
                        {descriptionParts.slice(1).join(hobby.keyword)}
                      </p>
                    </div>
                    <div className={style.hobbyStub} aria-hidden="true">
                      <span className={style.stubTitle}>{hobby.title}</span>
                      <span className={style.barcode} />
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
