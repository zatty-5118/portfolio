"use client";
import Image from 'next/image';
import style from './DecorationPhoto.module.scss';

// 浮かぶ円形の装飾写真。src は public からの相対パス（GitHub Pages のサブパス対応）
export default function DecorationPhoto({
  src,
  alt,
  className = '',
  style: inlineStyle,
  mouseDepth,
  depth,
  floatPhase,
  loading,
  dataAnim,
}) {
  return (
    <div
      className={`${style.orb} ${className}`}
      style={inlineStyle}
      data-mdepth={mouseDepth}
      data-depth={depth}
      data-float={floatPhase}
      data-anim={dataAnim ? "" : undefined}
      data-hero-orb={dataAnim ? "" : undefined}
    >
      <Image
        loader={({ src: imageSrc }) => imageSrc}
        src={src}
        alt={alt}
        width={600}
        height={600}
        loading={loading}
      />
    </div>
  );
}
