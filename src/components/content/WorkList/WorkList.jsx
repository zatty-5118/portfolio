"use client";
import { useState } from 'react';
import Image from 'next/image';
import style from './WorkList.module.scss';
import MainView from '../MainView/MainView.jsx';
import Modal from '../../module/Modal/Modal.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import { workData } from './data/workData.js';

// 各作品の横に浮かべる装飾写真の割り当て（ヒーロー4箇所と合わせて15箇所）
const rowDecorationList = [
  [{ photoIndex: 4, positionClass: 'orbRightTop' }, { photoIndex: 1, positionClass: 'orbRightBottom' }],
  [{ photoIndex: 5, positionClass: 'orbLeftTop' }],
  [{ photoIndex: 2, positionClass: 'orbRightTop' }, { photoIndex: 3, positionClass: 'orbRightBottom' }],
  [{ photoIndex: 8, positionClass: 'orbLeftTop' }],
  [{ photoIndex: 6, positionClass: 'orbRightTop' }, { photoIndex: 0, positionClass: 'orbRightBottom' }],
];

export default function WorkList() {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section className={style.workList}>
      <MainView />
      <div className="inner">
        <Reveal>
          <div className={style.heading}>
            <span className={style.headingChip}>01 — WORKS</span>
            <h2>制作物</h2>
          </div>
        </Reveal>
        <ul className={style.workRows}>
          {workData.map((work, index) => (
            <li
              key={work.id}
              className={`${style.workRow} ${index % 2 === 1 ? style.reverse : ''}`}
              style={{ '--work-color': work.color, '--work-sub-color': work.subColor }}
            >
              {rowDecorationList[index].map((decoration) => (
                <DecorationPhoto
                  key={decoration.positionClass}
                  photoIndex={decoration.photoIndex}
                  className={style[decoration.positionClass]}
                />
              ))}
              <Reveal className={style.cardReveal}>
                <button
                  type="button"
                  className={style.workCard}
                  onClick={() => setSelectedWork(work)}
                  aria-label={`${work.buttonLabel}の詳細を開く`}
                >
                  <span className={style.thumbnail}>
                    <Image
                      loader={({ src }) => src}
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(min-width: 768px) 720px, 90vw"
                    />
                  </span>
                  <span className={style.arrow} aria-hidden="true">↗</span>
                </button>
              </Reveal>
              <div className={style.caption}>
                <span className={style.captionDot} aria-hidden="true" />
                <span className={style.captionLine} aria-hidden="true" />
                <span className={style.captionText}>{work.buttonLabel}</span>
                <span className={style.captionNumber}>{work.number}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {selectedWork && <Modal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}
