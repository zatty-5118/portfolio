"use client";
import { useMemo, useState } from 'react';
import style from './NewsList.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { fallbackNewsList } from './data/newsData.js';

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
export default function NewsList({ newsList: notionNewsList = [] }) {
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
    <section className={style.newsList}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="05 — NEWS" title="News" description="更新履歴" />
        </Reveal>

        <div className={style.filterList} role="group" aria-label="カテゴリで絞り込む">
          <button
            type="button"
            className={`${style.filterButton} ${selectedCategory === 'all' ? style.active : ''}`}
            onClick={() => handleSelectCategory('all')}
          >
            すべて
          </button>
          {categoryList.map((category) => (
            <button
              key={category}
              type="button"
              className={`${style.filterButton} ${selectedCategory === category ? style.active : ''}`}
              onClick={() => handleSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredNewsList.length === 0 ? (
          <p className={style.empty}>表示できるニュースがありません。</p>
        ) : (
          <ul className={style.newsRows}>
            {filteredNewsList.slice(0, visibleCount).map((news, index) => (
              <li key={`${news.date}-${news.title}-${index}`}>
                <Reveal delay={(index % 5) * 60}>
                  <article className={style.newsRow}>
                    <time dateTime={news.date}>{formatDate(news.date)}</time>
                    <span className={`${style.category} ${style[categoryClassMap[news.category] || 'other']}`}>
                      {news.category}
                    </span>
                    <p className={style.title}>{news.title}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {visibleCount < filteredNewsList.length && (
          <div className={style.moreWrap}>
            <button
              type="button"
              className={style.moreButton}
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
