"use client";
import Image from 'next/image';
import style from './AboutMe.module.scss';
import appStyle from '../PortfolioApp/PortfolioApp.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import { profileSummary, profileCardList, hobbyList } from './data/profileData.js';

// 趣味カード用の白い線画アイコン
const hobbyMotifs = {
  baseball: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><circle cx="32" cy="32" r="23"/><path d="M19 14c7 9 7 27 0 36M45 14c-7 9-7 27 0 36" strokeDasharray="1 6"/></svg>
  ),
  travel: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M27 19V11M37 19V11" strokeWidth="2.6"/><path d="M22.5 9.5h19" strokeWidth="4.6"/><rect x="14" y="19" width="36" height="33" rx="6"/><path d="M23 19v33M32 19v33M41 19v33" strokeWidth="2" opacity=".6"/><circle cx="21.5" cy="56.5" r="3" fill="currentColor" stroke="none"/><circle cx="42.5" cy="56.5" r="3" fill="currentColor" stroke="none"/></svg>
  ),
  tennis: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><ellipse cx="27" cy="25" rx="16" ry="20" transform="rotate(-18 27 25)"/><path d="M20 9v32M27 6v38M34 9v32M13 18h28M12 27h30M15 36h24" strokeWidth="1.6" opacity=".75"/><path d="M38 41l13 15M45 48l6 8"/><circle cx="52" cy="14" r="7"/><path d="M47 9c4 3 4 7 0 10" strokeWidth="2"/></svg>
  ),
  ski: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.8 11.2C4.6 11 3.8 16.8 7.4 19.4M55.2 11.2c4.2-.2 5 5.6 1.4 8.2" strokeWidth="2.1"/><path d="M8.8 19v37M55.2 19v37" strokeWidth="2.4"/><path d="M8.8 11v8M55.2 11v8" strokeWidth="4.2"/><path d="M5.1 49.5h7.4M51.5 49.5h7.4" strokeWidth="2.6"/><path d="M20.3 7.1Q24 5.5 27.7 7.1c1.9 1 2.3 3.8 2.2 7.4-.1 7.5-1.4 15.5-1.4 23.5 0 8 .7 13.2.7 17.2 0 2-1.5 3-3.2 3h-4c-1.7 0-3.2-1-3.2-3 0-4 .7-9.2.7-17.2 0-8-1.3-16-1.4-23.5-.1-3.6.3-6.4 2.2-7.4Z"/><path d="M36.3 7.1Q40 5.5 43.7 7.1c1.9 1 2.3 3.8 2.2 7.4-.1 7.5-1.4 15.5-1.4 23.5 0 8 .7 13.2.7 17.2 0 2-1.5 3-3.2 3h-4c-1.7 0-3.2-1-3.2-3 0-4 .7-9.2.7-17.2 0-8-1.3-16-1.4-23.5-.1-3.6.3-6.4 2.2-7.4Z"/><path d="M18.6 15Q24 18.2 29.4 15M34.6 15Q40 18.2 45.4 15" strokeWidth="2" opacity=".65"/><path d="M24 18.6v11M40 18.6v11M24 45.6v9.4M40 45.6v9.4" strokeWidth="2.1" opacity=".8"/><rect x="20.7" y="30.6" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="36.7" y="30.6" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="20.7" y="39.2" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><rect x="36.7" y="39.2" width="6.6" height="5" rx="1.4" fill="currentColor" stroke="none"/><path d="M24 35.6v3.6M40 35.6v3.6" strokeWidth="2.8"/></svg>
  ),
  model: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M30 14l19 10v21L30 55 11 45V24Z"/><path d="M11 24l19 10 19-10M30 34v21"/><circle cx="52" cy="11" r="4" fill="currentColor" stroke="none"/><path d="M44 15l-4 5M52 19l-2 6" strokeWidth="2.2"/></svg>
  ),
  game: (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 21h22a15 15 0 0 1 14 19l-2 6a6.5 6.5 0 0 1-11 2.4L40 43H24l-4 5.4A6.5 6.5 0 0 1 9 46l-2-6a15 15 0 0 1 14-19Z"/><path d="M19 29v11M13.5 34.5h11"/><circle cx="45" cy="30" r="2.4" fill="currentColor" stroke="none"/><circle cx="51" cy="36" r="2.4" fill="currentColor" stroke="none"/><circle cx="39" cy="36" r="2.4" fill="currentColor" stroke="none"/></svg>
  ),
};

// 自己紹介。プロフィール写真・情報カード・趣味のチケット風カード
export default function AboutMe() {
  return (
    <div className={appStyle.wrap}>
      <PageHeading numberLabel="02 — PROFILE" title="Profile" description="自己紹介" />
      <div className={style.profileGrid}>
        <div className={`${style.portrait} rise`} data-anim>
          <span className={`${style.ring} ${style.r2}`}></span>
          <span className={`${style.ring} ${style.r1}`}></span>
          <div className={style.porb}>
            <Image
              loader={({ src }) => src}
              src="images/aboutMe/icon/profile_icon.webp"
              alt="zatty"
              width={600}
              height={600}
            />
          </div>
          <DecorationPhoto
            className={style.mini}
            src="images/decoration/photo_9.webp"
            alt="青空とビーチ、ホテル群"
            floatPhase={0.4}
          />
        </div>
        <div>
          <p className={`${style.lead} rise`} data-anim>{profileSummary}</p>
          <dl className={style.facts}>
            {profileCardList.map((card) => (
              <div key={card.number} className={`${style.fact} rise`} data-anim>
                <dt>
                  <span className={style.factNo}>{card.number}</span>
                  <span className={style.factLabel}>{card.title}</span>
                  <span className={style.factEn}>{card.label}</span>
                </dt>
                <dd>{card.lines.join('')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={style.hobbies}>
        <h3 className="rise">Hobbies</h3>
        <div className={style.hobbyGrid}>
          {hobbyList.map((hobby) => (
            <article
              key={hobby.number}
              className={`${style.hobby} rise`}
              data-anim
              data-pop="hobby"
              style={{
                '--hc': hobby.color,
                '--hc2': hobby.subColor,
                '--rot': `${hobby.rotation}deg`,
              }}
            >
              <div className={style.hIn}>
                <div className={style.hClip} aria-hidden="true">
                  <span className={style.hArc}></span>
                  <span className={style.hGhost} data-pop-target="hobbyGhost">{hobby.english}</span>
                </div>
                <div className={style.hStub} aria-hidden="true">
                  <span className={style.en}>{hobby.english}</span>
                  <span className={style.hBar}></span>
                </div>
                <div className={style.hOrb} data-pop-target="hobbyOrb" aria-hidden="true">
                  {hobbyMotifs[hobby.iconName]}
                </div>
                <div className={style.hBody}>
                  <h4 className={style.hTitle}>{hobby.title}</h4>
                  <div className={style.hMain}>
                    <div className={style.hMeta}>
                      <span className={style.hNo}>{hobby.number}</span>
                      <span className={style.hEn}>{hobby.english}</span>
                    </div>
                    <p>{hobby.description}</p>
                    <span className={style.hKey}>{hobby.keyword}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
