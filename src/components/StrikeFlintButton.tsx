'use client';

/**
 * StrikeFlintButton — React / Next.js version of the Strike Flint spark
 * effect saved from https://flintsyntax.vercel.app/
 *
 * Click spawns ~20-28 thin orange/amber/yellow streak particles radiating
 * from the click point, travelling 6-18px and fading in ~300ms with a
 * soft orange glow. No image asset. Respects prefers-reduced-motion.
 *
 * Usage:
 *   <StrikeFlintButton onClick={...}>Strike Flint</StrikeFlintButton>
 *
 * Styling: pass className for the button itself; the spark layer is
 * absolutely positioned inside it (button is position:relative).
 */

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

export interface StrikeFlintOptions {
  /** [min, max] particles per burst. Default [20, 28]. */
  count?: [number, number];
  /** [min, max] px travelled. Default [6, 18]. */
  distance?: [number, number];
  /** Burst duration in ms. Default 300. */
  duration?: number;
  colors?: string[];
}

const DEFAULT_COLORS = ['#e0f2fe', '#7dd3fc', '#38bdf8', '#2563eb', '#93c5fd'];
const GLOW = '0 0 10px rgba(56,189,248,0.95), 0 0 3px rgba(147,197,253,0.95)';

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Spawn one burst inside `host` at client point (defaults to centre). */
export function strikeFlint(
  host: HTMLElement,
  point?: { x: number; y: number },
  options: StrikeFlintOptions = {},
) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const count = options.count ?? [52, 68];
  const distance = options.distance ?? [38, 96];
  const duration = options.duration ?? 760;
  const colors = options.colors ?? DEFAULT_COLORS;

  const rect = host.getBoundingClientRect();
  const cx = point ? point.x - rect.left : rect.width / 2;
  const cy = point ? point.y - rect.top : rect.height / 2;

  const layer = document.createElement('span');
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('data-strike-flint-layer', '');
  Object.assign(layer.style, {
    position: 'absolute',
    inset: '0',
    pointerEvents: 'none',
    overflow: 'visible',
    zIndex: '10',
  } as CSSStyleDeclaration);
  host.appendChild(layer);

  const flash = document.createElement('span');
  Object.assign(flash.style,{position:'absolute',left:`${cx}px`,top:`${cy}px`,width:'18px',height:'18px',borderRadius:'50%',background:'radial-gradient(circle,#fff 0%,#7dd3fc 35%,rgba(37,99,235,.55) 65%,transparent 72%)',boxShadow:'0 0 34px 12px rgba(56,189,248,.85)',transform:'translate(-50%,-50%) scale(.4)',opacity:'1',transition:`transform ${duration}ms ease-out,opacity ${duration}ms ease-out`} as CSSStyleDeclaration);
  layer.appendChild(flash);
  requestAnimationFrame(()=>{flash.style.transform='translate(-50%,-50%) scale(2.1)';flash.style.opacity='0';});
  const n = Math.round(rand(count[0], count[1]));
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 + rand(-0.25, 0.25);
    const dist = rand(distance[0], distance[1]);
    const p = document.createElement('span');
    Object.assign(p.style, {
      position: 'absolute',
      left: `${cx}px`,
      top: `${cy}px`,
      width: `${rand(16, 30)}px`,
      height: '3.5px',
      borderRadius: '999px',
      background: colors[Math.floor(Math.random() * colors.length)],
      boxShadow: GLOW,
      transformOrigin: '0 50%',
      transform: `translate(-50%,-50%) rotate(${angle}rad) translateX(0px)`,
      opacity: '1',
      transition: `transform ${duration}ms cubic-bezier(0.17,0.67,0.35,1), opacity ${duration}ms ease-out`,
      willChange: 'transform, opacity',
    } as CSSStyleDeclaration);
    layer.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(-50%,-50%) rotate(${angle}rad) translateX(${dist}px)`;
      p.style.opacity = '0';
    });
  }

  window.setTimeout(() => layer.remove(), duration + 60);
}

export interface StrikeFlintButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  sparkOptions?: StrikeFlintOptions;
  /* Spark burst ke baad mailto khule (server parent ke liye). */
  mailto?: string;
}

export const StrikeFlintButton = forwardRef<
  HTMLButtonElement,
  StrikeFlintButtonProps
>(function StrikeFlintButton(
  { children, sparkOptions, mailto, onClick, style, ...rest },
  ref,
) {
  const innerRef = useRef<HTMLButtonElement | null>(null);

  // Clean up any in-flight spark layers on unmount.
  useEffect(
    () => () => {
      innerRef.current
        ?.querySelectorAll('[data-strike-flint-layer]')
        .forEach((el) => el.remove());
    },
    [],
  );

  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      if (innerRef.current) {
        strikeFlint(
          innerRef.current,
          { x: e.clientX, y: e.clientY },
          sparkOptions,
        );
      }
      if (mailto) window.setTimeout(() => { window.location.href = `mailto:${mailto}`; }, 820);
      onClick?.(e);
    },
    [onClick, sparkOptions],
  );

  return (
    <button
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      onClick={handleClick}
      style={{ position: 'relative', overflow: 'visible', ...style }}
      {...rest}
    >
      {children}
    </button>
  );
});

export default StrikeFlintButton;
