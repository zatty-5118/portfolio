"use client";
import { useRef, useState } from 'react';
import style from './NewsList.module.scss';
import appStyle from '../PortfolioApp/PortfolioApp.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import FilterChips from '../../module/FilterChips/FilterChips.jsx';
import { newsCategoryColors } from './data/newsData.js';
import { EASE, isReducedMotion } from '../../module/Reveal/animation.js';

const newsCategoryList = ['すべて', 'Blog', 'Portfolio', 'Storybook'];
const pageSize = 10;

// 更新履歴。カテゴリ絞り込みと「もっと見る」で10件ずつ増やす
export default function NewsList({ newsList }) {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [shownCount, setShownCount] = useState(pageSize);
  const itemRefs = useRef([]);
  const selectedCategory = newsCategoryList[selectedCategoryIndex];

  const matchedList = newsList.filter(
    (news) => selectedCategory === 'すべて' || news.category === selectedCategory
  );
  const isShown = (news, indexInMatched) => indexInMatched < shownCount;

  // 表示される行だけ、右から滑り込むアニメーションを付ける
  const animateShownItems = (category, count) => {
    if (isReducedMotion()) return;
    requestAnimationFrame(() => {
      let visibleIndex = 0;
      newsList.forEach((news, index) => {
        const element = itemRefs.current[index];
        if (!element) return;
        const match = category === 'すべて' || news.category === category;
        const show = match && visibleIndex < count;
        if (match) visibleIndex += 1;
        if (!show) return;
        element.classList.remove('pre');
        element.dataset.done = '1';
        element.animate(
          [
            { opacity: 0, transform: 'translateX(56px) rotate(1.6deg)' },
            { opacity: 1, transform: 'translateX(-4px) rotate(-.4deg)', offset: 0.74 },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 560,
            delay: Math.min(visibleIndex, 12) * 42,
            easing: EASE,
            fill: 'backwards',
          }
        );
      });
    });
  };

  const handleSelectCategory = (categoryIndex) => {
    setSelectedCategoryIndex(categoryIndex);
    setShownCount(pageSize);
    animateShownItems(newsCategoryList[categoryIndex], pageSize);
  };

  const handleShowMore = () => {
    const nextCount = shownCount + pageSize;
    setShownCount(nextCount);
    animateShownItems(selectedCategory, nextCount);
  };

  let matchedIndex = -1;

  return (
    <div className={appStyle.wrap}>
      <PageHeading numberLabel="05 — NEWS" title="News" description="更新履歴" />
      <FilterChips
        labelList={newsCategoryList}
        selectedIndex={selectedCategoryIndex}
        onSelect={handleSelectCategory}
      />
      <div className={style.newsList}>
        {newsList.map((news, index) => {
          const match =
            selectedCategory === 'すべて' || news.category === selectedCategory;
          if (match) matchedIndex += 1;
          const show = match && isShown(news, matchedIndex);
          return (
            <article
              key={`${news.date}-${news.title}-${index}`}
              className={`${style.news} ${show ? '' : style.isHidden}`}
              data-anim
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
            >
              <time>{news.date}</time>
              <span
                className={style.tag}
                style={{ background: newsCategoryColors[news.category] || '#666' }}
              >
                {news.category}
              </span>
              <p>{news.title}</p>
            </article>
          );
        })}
      </div>
      <button
        type="button"
        className={style.moreBtn}
        data-anim
        style={{ display: matchedList.length > shownCount ? 'block' : 'none' }}
        onClick={handleShowMore}
      >
        もっと見る
      </button>
    </div>
  );
}
