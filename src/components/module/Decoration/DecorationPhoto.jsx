"use client";
import Image from 'next/image';
import style from './DecorationPhoto.module.scss';
import { decorationPhotos } from './data/decorationData.js';

// 浮かぶ円形の装飾写真。photoIndex で使う写真を選ぶ
export default function DecorationPhoto({ photoIndex = 0, className = '' }) {
  const photo = decorationPhotos[photoIndex % decorationPhotos.length];
  return (
    <div className={`${style.orb} ${className}`} aria-hidden="true">
      <Image loader={({ src }) => src} src={photo.src} alt={photo.alt} fill sizes="240px" />
    </div>
  );
}
