"use client";
import Image from 'next/image';
import style from './MainView.module.scss';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';

// Works ページ冒頭のヒーロー。タイトルは3層のマスク重なりで奥行きを出す
export default function MainView({ scrollHintRef }) {
  return (
    <div className={style.hero}>
      <DecorationPhoto
        className={style.heroOrb1}
        src="images/decoration/photo_7.webp"
        alt="波打ち際と青い海"
        dataAnim
        mouseDepth={34}
      />
      <DecorationPhoto
        className={style.heroOrb2}
        src="images/decoration/photo_1.webp"
        alt="夜にライトアップされた城"
        dataAnim
        mouseDepth={52}
      />
      <DecorationPhoto
        className={style.heroOrb3}
        src="images/decoration/photo_3.webp"
        alt="ハロウィーンのかぼちゃの飾り"
        dataAnim
        mouseDepth={66}
      />
      <DecorationPhoto
        className={style.heroOrb4}
        src="images/decoration/photo_8.webp"
        alt="満天の星空と天の川"
        dataAnim
        mouseDepth={44}
      />
      <div className={style.heroStage} data-anim data-hero-stage>
        <h1 aria-label="zatty's Portfolio">
          <span className={`${style.ll} ${style.layer} ${style.l2}`} aria-hidden="true"></span>
          <span className={`${style.ll} ${style.layer} ${style.l1}`} aria-hidden="true"></span>
          <span className={`${style.ll} ${style.face}`} aria-hidden="true"></span>
          <Image
            loader={({ src }) => src}
            className={style.logoFallback}
            src="images/mainView/mainView_title.svg"
            alt=""
            aria-hidden="true"
            width={200}
            height={37}
          />
        </h1>
        <p className={`${style.role} rise`}>
          フロントエンドエンジニア <em>×</em> デザイン
        </p>
      </div>
      <div className={style.scrollHint} ref={scrollHintRef}>SCROLL</div>
    </div>
  );
}
