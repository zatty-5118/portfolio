// 本体デザインのアニメーション共通値と、要素ごとの追加演出（popExtras）
// 対象要素は data-pop / data-pop-target 属性で指定する

export const EASE = 'cubic-bezier(.22,1,.36,1)';
export const EASE2 = 'cubic-bezier(.76,0,.24,1)';

export function isReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer() {
  return window.matchMedia('(hover:hover) and (pointer:fine)').matches;
}

function popTargets(element, name) {
  return Array.from(element.querySelectorAll(`[data-pop-target="${name}"]`));
}

export function popExtras(element, delay) {
  const kind = element.dataset.pop;
  if (kind === 'sectionHead') {
    popTargets(element, 'character').forEach((character, index) => {
      character.animate(
        [
          { opacity: 0, transform: 'translateY(46px) rotate(9deg)' },
          { opacity: 1, transform: 'translateY(-4px) rotate(-2deg)', offset: 0.72 },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 680, delay: delay + index * 46, easing: EASE, fill: 'backwards' }
      );
    });
    const rule = popTargets(element, 'rule')[0];
    if (rule) {
      rule.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
        duration: 820,
        delay: delay + 120,
        easing: EASE,
        fill: 'backwards',
      });
    }
  }
  if (kind === 'hobby') {
    const orb = popTargets(element, 'hobbyOrb')[0];
    if (orb) {
      orb.animate(
        [
          { transform: 'scale(.3) rotate(-32deg)', opacity: 0 },
          { transform: 'scale(1.14) rotate(7deg)', opacity: 1, offset: 0.7 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 680, delay: delay + 160, easing: EASE, fill: 'backwards' }
      );
    }
    const ghost = popTargets(element, 'hobbyGhost')[0];
    if (ghost) {
      ghost.animate(
        [
          { transform: 'translateX(-46px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 820, delay: delay + 220, easing: EASE, fill: 'backwards' }
      );
    }
  }
  if (kind === 'stat') {
    const chip = popTargets(element, 'statChip')[0];
    if (chip) {
      chip.animate(
        [
          { transform: 'scale(.4) rotate(-18deg)', opacity: 0 },
          { transform: 'scale(1.16) rotate(5deg)', opacity: 1, offset: 0.7 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 600, delay: delay + 120, easing: EASE, fill: 'backwards' }
      );
    }
    const ghost = popTargets(element, 'statGhost')[0];
    if (ghost) {
      ghost.animate(
        [
          { transform: 'translateX(44px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 820, delay: delay + 200, easing: EASE, fill: 'backwards' }
      );
    }
  }
  if (kind === 'skill') {
    popTargets(element, 'star').forEach((star, index) => {
      star.animate(
        [
          { opacity: 0, transform: 'scale(0) rotate(-70deg)' },
          { opacity: 1, transform: 'scale(1.45) rotate(12deg)', offset: 0.7 },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 480, delay: delay + 220 + index * 90, easing: EASE, fill: 'backwards' }
      );
    });
    const icon = popTargets(element, 'skillIcon')[0];
    if (icon) {
      icon.animate(
        [
          { transform: 'scale(.4) rotate(-24deg)', opacity: 0 },
          { transform: 'scale(1.12) rotate(6deg)', opacity: 1, offset: 0.7 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 620, delay: delay + 90, easing: EASE, fill: 'backwards' }
      );
    }
  }
}
