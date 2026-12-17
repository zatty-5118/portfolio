import style from './Stars.module.scss';

// 自己評価の星。count 個の★と残りの☆を表示する
// compact は Numbers の内訳バー用（字間だけ狭い）
export default function Stars({ count, compact = false, label }) {
  return (
    <span
      className={compact ? style.starsCompact : style.stars}
      aria-label={label}
    >
      {[1, 2, 3].map((index) => (
        <span
          key={index}
          className={index <= count ? '' : style.off}
          data-pop-target="star"
        >
          {index <= count ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}
