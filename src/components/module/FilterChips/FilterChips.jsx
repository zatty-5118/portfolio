"use client";
import style from './FilterChips.module.scss';

// Skills / News 共通の絞り込みチップ
export default function FilterChips({ labelList, selectedIndex, onSelect }) {
  return (
    <div className={`${style.chips} rise`} data-anim>
      {labelList.map((label, index) => (
        <button
          key={label}
          type="button"
          className={index === selectedIndex ? style.isOn : ''}
          onClick={() => onSelect(index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
