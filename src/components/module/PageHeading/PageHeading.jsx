import style from './PageHeading.module.scss';

// 各ページ共通の見出し。「01 — WORKS」＋大きな英字＋罫線＋説明
// 英字は1文字ずつ span に分け、出現時に popExtras で跳ねさせる
export default function PageHeading({ numberLabel, title, description }) {
  return (
    <div className={`${style.secHead} rise`} data-anim data-pop="sectionHead">
      <span className={style.no}>{numberLabel}</span>
      <h2 aria-label={title}>
        {title.split('').map((character, index) => (
          <span key={index} className={style.ch} data-pop-target="character" aria-hidden="true">
            {character}
          </span>
        ))}
      </h2>
      <span className={style.rule} data-pop-target="rule"></span>
      <p>{description}</p>
    </div>
  );
}
