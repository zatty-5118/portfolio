"use client";
import { useEffect, useRef, useState } from 'react';
import style from './Numbers.module.scss';
import appStyle from '../PortfolioApp/PortfolioApp.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Stars from '../../module/Stars/Stars.jsx';
import { workData } from '../WorkList/data/workData.js';
import { skillData, skillGroups } from '../SkillList/data/skillData.js';
import { newsCategoryColors } from '../NewsList/data/newsData.js';
import { isReducedMotion } from '../../module/Reveal/animation.js';

// 画面に入ったら一度だけ played クラスを付け、バーとカウントアップを動かす
function usePlayedOnView() {
  const elementRef = useRef(null);
  const [isPlayed, setIsPlayed] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (!('IntersectionObserver' in window) || isReducedMotion()) {
      setIsPlayed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPlayed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [elementRef, isPlayed];
}

// 数字のカウントアップ（1150ms、easeOutCubic）
function CountUp({ target, unit, isPlayed }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isPlayed) return;
    if (isReducedMotion()) {
      setDisplayValue(target);
      return;
    }
    let startTime = null;
    let frameId;
    const step = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min(1, (time - startTime) / 1150);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPlayed, target]);

  return (
    <span className={style.count} aria-label={`${target}${unit}`}>
      {displayValue}
    </span>
  );
}

function BarRow({ label, count, total, color, unit, showPercent = true }) {
  const percent = Math.round((count / total) * 100);
  return (
    <div className={style.barRow}>
      <div className={style.barLabel}>{label}</div>
      <div className={style.barTrack}>
        <div
          className={style.barFill}
          style={{ '--bc': color, '--w': `${((count / total) * 100).toFixed(1)}%` }}
        ></div>
      </div>
      <div className={style.barVal}>
        {count}
        <small>
          {unit}
          {showPercent ? `・${percent}%` : ''}
        </small>
      </div>
    </div>
  );
}

function formatJapaneseDate(dateText) {
  const [year, month, day] = dateText.split('/');
  return `${year}年${Number(month)}月${Number(day)}日`;
}

const workflowList = [
  {
    number: '01',
    title: 'デザインカンプ',
    text: 'Adobe XDやFigmaでレイアウトを組み、Illustrator・Photoshopで素材を整えるところから始めます。',
  },
  {
    number: '02',
    title: 'コーディング',
    text: 'HTML・CSS・Sass・JavaScriptを土台に、ReactやAstro.js、Next.jsでページを組み立てます。',
  },
  {
    number: '03',
    title: 'テスト',
    text: 'レスポンシブ表示や動作を確認し、見た目と使い勝手のずれを潰してから公開に進みます。',
  },
  {
    number: '04',
    title: '公開・運用',
    text: 'GitHub PagesやCloudflare Pagesで公開し、更新履歴を残しながら少しずつ育てていきます。',
  },
];

// 数字で見る実績。数字はすべてサイト内の既存データから集計する
export default function Numbers({ newsList }) {
  const [statGridRef, isStatGridPlayed] = usePlayedOnView();
  const [skillLevelRef, isSkillLevelPlayed] = usePlayedOnView();
  const [skillCategoryRef, isSkillCategoryPlayed] = usePlayedOnView();
  const [newsSegmentRef, isNewsSegmentPlayed] = usePlayedOnView();
  const [newsYearRef, isNewsYearPlayed] = usePlayedOnView();

  const publicWorks = workData.filter((work) => work.url);
  const skillCategoryCount = new Set(skillData.map((skill) => skill.category)).size;
  const starThreeCount = skillData.filter((skill) => skill.level === 4).length;
  const astroSkill = skillData.find((skill) => skill.name === 'Astro.js');
  const astroPages = astroSkill
    ? Number((astroSkill.description.match(/(\d+)ページ/) || [])[1])
    : 0;
  const oldestNews = newsList[newsList.length - 1];
  const latestNews = newsList[0];
  const renewalCount = newsList.filter((news) => news.title.includes('リニューアル')).length;

  const statList = [
    {
      english: 'WORKS',
      ghost: 'WORKS',
      count: workData.length,
      unit: '件',
      title: '制作物',
      color: '#2b3a55',
      subColor: '#1d9bf0',
      rotation: -1.1,
      note: `Worksページに掲載している制作物です。うち${publicWorks.length}件（${publicWorks
        .map((work) => work.name)
        .join('／')}）は公開中で、リンクから実際に見られます。`,
      dots: [workData.length, publicWorks.length],
    },
    {
      english: 'SKILLS',
      ghost: 'SKILLS',
      count: skillData.length,
      unit: '種',
      title: 'スキル',
      color: '#7050f0',
      subColor: '#1d9bf0',
      rotation: 0.8,
      note: `${skillCategoryCount}カテゴリに分類して掲載しています。自己評価が最も高い★★★（設計意識＋自走できる）は${starThreeCount}種です。`,
    },
    {
      english: 'UPDATES',
      ghost: 'UPDATES',
      count: newsList.length,
      unit: '件',
      title: '更新履歴',
      color: '#ff4785',
      subColor: '#f5a623',
      rotation: -0.7,
      note: `${formatJapaneseDate(oldestNews.date)}のポートフォリオ開設から、${formatJapaneseDate(
        latestNews.date
      )}の最新更新までをNewsページに記録しています。`,
    },
    {
      english: 'PAGES',
      ghost: 'PAGES',
      count: astroPages,
      unit: 'ページ規模',
      title: '静的サイト構築',
      isPages: true,
      color: '#10a070',
      subColor: '#0ea5b7',
      rotation: 1,
      note: 'Astro.jsで0から構築した静的サイトの規模です。SkillsページのAstro.jsの説明に記載しています。',
    },
  ];

  const levelList = [
    { rawLevel: 4, stars: 3, label: '設計意識＋自走できる', color: '#f5a623' },
    { rawLevel: 3, stars: 2, label: '実務・制作で使える', color: '#7050f0' },
    { rawLevel: 2, stars: 1, label: '基礎理解＋既存改修中心', color: '#1d9bf0' },
    { rawLevel: 1, stars: 0, label: '学習予定 / 学習中', color: '#10a070' },
  ];

  const groupColors = ['#1d9bf0', '#7050f0', '#f08a1d', '#ff4785', '#10a070'];
  const groupCounts = skillGroups.slice(1).map((group) => ({
    name: group.label,
    count: skillData.filter((skill) => group.categories.includes(skill.category)).length,
  }));
  const groupMax = Math.max(...groupCounts.map((group) => group.count));

  const segmentCounts = ['Blog', 'Portfolio', 'Storybook'].map((category) => ({
    name: category,
    count: newsList.filter((news) => news.category === category).length,
    color: newsCategoryColors[category] || '#666',
  }));

  const yearCounts = {};
  newsList.forEach((news) => {
    const year = news.date.slice(0, 4);
    yearCounts[year] = (yearCounts[year] || 0) + 1;
  });
  const yearList = Object.keys(yearCounts).sort();
  const yearMax = Math.max(...yearList.map((year) => yearCounts[year]));
  const yearColors = ['#1d9bf0', '#ff4785', '#f5a623', '#10a070'];

  const milestoneList = [
    {
      date: '2024.04',
      title: 'ポートフォリオとブログを開設',
      text: 'ポートフォリオは2024年4月10日、ブログは2024年4月15日に開設しました。',
    },
    {
      date: '2024.09',
      title: '両サイトのデザインをリニューアル',
      text: 'ブログは9月27日、ポートフォリオは9月30日にデザインを刷新しました。',
    },
    {
      date: '2025.03',
      title: '両サイトのデザインを再びリニューアル',
      text: `ブログは3月16日、ポートフォリオは3月18日に刷新。デザインリニューアルは合計${renewalCount}回です。`,
    },
    {
      date: '2025.07',
      title: 'Storybookを公開',
      text: 'Vite × React × StorybookのUIカタログを2025年7月31日に公開しました。',
    },
    {
      date: '2025.08',
      title: 'ブログに記事検索機能を追加',
      text: '記事が増えてきたタイミングで、過去記事を探せる検索機能を2025年8月7日に追加しました。',
    },
    {
      date: latestNews.date.replace(/\//g, '.'),
      title: '最新の更新',
      text: `Newsページに記録された最新の更新は、${latestNews.category}の「${latestNews.title}」です。`,
    },
  ];

  const marqueeText = `${workData.length} WORKS — ${skillData.length} SKILLS — ${newsList.length} UPDATES — ${skillCategoryCount} CATEGORIES — ${renewalCount} RENEWALS — `;

  return (
    <div className={appStyle.wrap}>
      <PageHeading
        numberLabel="04 — NUMBERS"
        title="Numbers"
        description="数字で見る実績"
      />
      <p className={`${style.numbersIntro} rise`} data-anim>
        制作物・スキル・更新履歴など、このサイトに掲載している情報から数えられる数字だけをまとめました。
      </p>
      <div
        className={`${style.statGrid} ${isStatGridPlayed ? style.isPlayed : ''}`}
        ref={statGridRef}
      >
        {statList.map((stat, index) => (
          <article
            key={stat.english}
            className={`${style.stat} rise ${stat.isPages ? style.statPages : ''}`}
            data-anim
            data-pop="stat"
            style={{
              '--sc': stat.color,
              '--sc2': stat.subColor,
              '--rot': `${stat.rotation}deg`,
            }}
          >
            <span className={style.statGhost} data-pop-target="statGhost" aria-hidden="true">
              {stat.ghost}
            </span>
            <div className={style.statHead}>
              <span className={style.statChip} data-pop-target="statChip">
                N.0{index + 1}
              </span>
              <span className={style.statEn}>{stat.english}</span>
            </div>
            <div className={style.statNum}>
              <CountUp target={stat.count} unit={stat.unit} isPlayed={isStatGridPlayed} />
              <span className={style.unit}>{stat.unit}</span>
            </div>
            <h3>{stat.title}</h3>
            <p>{stat.note}</p>
            {stat.dots && (
              <div className={style.statDots} aria-hidden="true">
                {Array.from({ length: stat.dots[0] }).map((_, dotIndex) => (
                  <i key={dotIndex} className={dotIndex < stat.dots[1] ? style.isOn : ''}></i>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className={style.numBlock}>
        <div className={`${style.numHead} rise`} data-anim>
          <span className={style.nNo}>N.05 — SKILLS</span>
          <h3>スキルの内訳</h3>
          <span className={style.rule}></span>
          <p>
            全{skillData.length}種・{skillCategoryCount}カテゴリ
          </p>
        </div>
        <div className={style.numCols}>
          <div
            className={`${style.numCard} rise ${isSkillLevelPlayed ? style.isPlayed : ''}`}
            data-anim
            ref={skillLevelRef}
          >
            <h4>習熟度別</h4>
            <p className={style.cardSub}>Skillsページの自己評価（★の数）で分けた内訳です。</p>
            <div>
              {levelList.map((level) => (
                <BarRow
                  key={level.rawLevel}
                  label={
                    <>
                      <Stars count={level.stars} compact />
                      <small>{level.label}</small>
                    </>
                  }
                  count={skillData.filter((skill) => skill.level === level.rawLevel).length}
                  total={skillData.length}
                  color={level.color}
                  unit="種"
                />
              ))}
            </div>
          </div>
          <div
            className={`${style.numCard} rise ${isSkillCategoryPlayed ? style.isPlayed : ''}`}
            data-anim
            ref={skillCategoryRef}
          >
            <h4>分野別</h4>
            <p className={style.cardSub}>Skillsページの絞り込みと同じ5分野で分けた内訳です。</p>
            <div>
              {groupCounts.map((group, index) => (
                <BarRow
                  key={group.name}
                  label={group.name}
                  count={group.count}
                  total={groupMax}
                  color={groupColors[index % groupColors.length]}
                  unit="種"
                  showPercent={false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={style.numBlock}>
        <div className={`${style.numHead} rise`} data-anim>
          <span className={style.nNo}>N.06 — UPDATES</span>
          <h3>更新の記録</h3>
          <span className={style.rule}></span>
          <p>
            全{newsList.length}件（{oldestNews.date.replace(/\//g, '.')} —{' '}
            {latestNews.date.replace(/\//g, '.')}）
          </p>
        </div>
        <div className={style.numCols}>
          <div
            className={`${style.numCard} rise ${isNewsSegmentPlayed ? style.isPlayed : ''}`}
            data-anim
            ref={newsSegmentRef}
          >
            <h4>更新履歴の内訳</h4>
            <p className={style.cardSub}>Newsページに記録された更新を、対象サイト別に分けた内訳です。</p>
            <div>
              <div
                className={style.segBar}
                role="img"
                aria-label={`更新履歴の内訳: ${segmentCounts
                  .map((segment) => `${segment.name} ${segment.count}件`)
                  .join('、')}`}
              >
                {segmentCounts.map((segment) => (
                  <div
                    key={segment.name}
                    className={style.seg}
                    style={{
                      background: segment.color,
                      '--w': `${((segment.count / newsList.length) * 100).toFixed(1)}%`,
                    }}
                  >
                    {segment.count / newsList.length >= 0.08 ? segment.count : ''}
                  </div>
                ))}
              </div>
              <div className={style.segLegend}>
                {segmentCounts.map((segment) => (
                  <span key={segment.name}>
                    <i style={{ '--lc': segment.color }}></i>
                    {segment.name} <b>{segment.count}</b>件
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div
            className={`${style.numCard} rise ${isNewsYearPlayed ? style.isPlayed : ''}`}
            data-anim
            ref={newsYearRef}
          >
            <h4>年別の更新件数</h4>
            <p className={style.cardSub}>Newsページの記録を年ごとに数えた件数です。</p>
            <div>
              {yearList.map((year, index) => (
                <BarRow
                  key={year}
                  label={`${year}年`}
                  count={yearCounts[year]}
                  total={yearMax}
                  color={yearColors[index % yearColors.length]}
                  unit="件"
                  showPercent={false}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={style.mileGrid}>
          {milestoneList.map((milestone) => (
            <article key={milestone.date + milestone.title} className={`${style.mile} rise`} data-anim>
              <time>{milestone.date}</time>
              <div>
                <h4>{milestone.title}</h4>
                <p>{milestone.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={style.numBlock}>
        <div className={`${style.numHead} rise`} data-anim>
          <span className={style.nNo}>N.07 — PROCESS</span>
          <h3>一貫して担当する4工程</h3>
          <span className={style.rule}></span>
          <p>デザインから公開まで</p>
        </div>
        <div className={`${style.workflow} rise`} data-anim aria-label="制作の流れ">
          {workflowList.map((step) => (
            <div key={step.number} className={style.flowStep}>
              <span className={style.fNo}>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={`${style.numbersMarquee} rise`} data-anim aria-hidden="true">
        <div className={style.numbersMarqueeTrack}>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
    </div>
  );
}
