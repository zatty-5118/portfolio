"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import style from './Numbers.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { skillData } from '../SkillList/data/skillData.js';
import { skillGroupList } from '../SkillList/SkillList.jsx';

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

export default function Numbers({ newsList = [] }) {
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
    <section className={style.numbers}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="04 — NUMBERS" title="Numbers" description="数字で見る実績" />
        </Reveal>

        <Reveal>
          <p className={style.intro}>
            制作物・スキル・更新履歴など、このサイトに掲載している情報から数えられる数字だけをまとめました。
          </p>
        </Reveal>

        <ul className={style.statGrid}>
          {bigNumberList.map((item, index) => (
            <li key={item.number} className={style[item.spanClass]}>
              <Reveal delay={index * 90} className={style.cardReveal}>
                <article
                  className={style.statCard}
                  style={{
                    '--card-color': item.color,
                    '--card-sub-color': item.subColor,
                    '--card-rotation': `${item.rotation}deg`,
                  }}
                >
                  <span className={style.statGhost} aria-hidden="true">{item.ghost}</span>
                  <span className={style.numberChip}>{item.number}</span>
                  <p className={style.statEnglish}>{item.english}</p>
                  <p className={style.statNumber}>
                    <CountUpNumber targetNumber={item.value} />
                    <span className={style.statUnit}>{item.unit}</span>
                  </p>
                  <p className={style.statLabel}>{item.label}</p>
                  <p className={style.statNote}>{item.note}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className={style.blockHeading}>
            <p className={style.blockNumber}>N.05 — SKILLS</p>
            <h3>スキルの内訳</h3>
            <p className={style.blockRight}>全38種・17カテゴリ</p>
          </div>
        </Reveal>
        <div className={style.barGrid}>
          <Reveal>
            <article className={style.barCard}>
              <h3>習熟度別</h3>
              <p className={style.barDescription}>Skillsページの自己評価（★の数）で分けた内訳です。</p>
              <ul>
                {rateCountList.map((item) => (
                  <li key={item.rate}>
                    <span className={style.barLabel}>{item.label}</span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxRateCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}種・{Math.round((item.count / skillItemList.length) * 100)}%</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={style.barCard}>
              <h3>分野別</h3>
              <p className={style.barDescription}>Skillsページの絞り込みと同じ5分野で分けた内訳です。</p>
              <ul>
                {groupCountList.map((item) => (
                  <li key={item.label}>
                    <span className={style.barLabel}>{item.label}</span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxGroupCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}種</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className={style.barCard}>
              <h3>更新履歴の内訳</h3>
              <p className={style.barDescription}>Newsページに記録された更新を、対象サイト別に分けた内訳です。</p>
              <div className={style.stackedBar} aria-hidden="true">
                {categoryCountList.map((item) => (
                  <span
                    key={item.category}
                    className={style.stackedSegment}
                    style={{
                      width: `${(item.count / categoryTotal) * 100}%`,
                      background: item.color,
                    }}
                  />
                ))}
              </div>
              <ul className={style.legendList}>
                {categoryCountList.map((item) => (
                  <li key={item.category}>
                    <span className={style.legendDot} style={{ background: item.color }} />
                    {item.category}
                    <strong>{item.count}件</strong>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={style.barCard}>
              <h3>年別の更新件数</h3>
              <p className={style.barDescription}>Newsページの記録を年ごとに数えた件数です。</p>
              <ul>
                {yearCountList.map((item) => (
                  <li key={item.year}>
                    <span className={style.barLabel}>{item.year}年</span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxYearCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}件</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <div className={style.blockHeading}>
            <p className={style.blockNumber}>N.06 — UPDATES</p>
            <h3>更新の記録</h3>
            <p className={style.blockRight}>全32件（2024.04.10 — 2026.12.03）</p>
          </div>
        </Reveal>
        <ol className={style.milestoneList}>
          {milestoneList.map((milestone, index) => (
            <li key={milestone.title}>
              <Reveal delay={(index % 3) * 80} className={style.cardReveal}>
                <article className={style.milestoneCard}>
                  <p className={style.milestoneDate}>{milestone.date}</p>
                  <h4>{milestone.title}</h4>
                  <p className={style.milestoneText}>{milestone.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className={style.blockHeading}>
            <p className={style.blockNumber}>N.07 — PROCESS</p>
            <h3>一貫して担当する4工程</h3>
            <p className={style.blockRight}>デザインから公開まで</p>
          </div>
        </Reveal>
        <ol className={style.processList}>
          {processList.map((process, index) => (
            <li key={process.title}>
              <Reveal delay={index * 90} className={style.cardReveal}>
                <article className={style.processCard}>
                  <span className={style.processNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h4>{process.title}</h4>
                  <p>{process.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className={style.marquee} aria-hidden="true">
        <div className={style.marqueeTrack}>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
    </section>
  );
}
