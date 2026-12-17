import style from './PageHeading.module.scss';

// 各ページ共通の見出し。「01 — WORKS」＋大きな英字＋右寄せの説明
export default function PageHeading({ numberLabel, title, description }) {
  return (
    <div className={style.pageHeading}>
      <p className={style.numberLabel}>{numberLabel}</p>
      <div className={style.titleRow}>
        <h2>{title}</h2>
        <p className={style.description}>{description}</p>
      </div>
      <hr className={style.rule} />
    </div>
  );
}
