import React, {createContext, useContext} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT_ARABIC, FONT_BODY, FONT_DISPLAY, FPS, TOTAL_FRAMES} from './theme';
import {PAGES} from './data';
import {MadaniFlower} from './Props';

/* ---------- time helpers ---------- */

const SceneStartContext = createContext<number>(0);
export const SceneStartProvider = SceneStartContext.Provider;

/** Global time in seconds, valid inside any scene Sequence. */
export const useT = (): number => {
  const frame = useCurrentFrame();
  const start = useContext(SceneStartContext);
  return (frame + start) / FPS;
};

/** Spring pop-in, 0 -> 1, starting at a global time (seconds). */
export const usePop = (atSec: number, damping = 13): number => {
  const frame = useCurrentFrame();
  const start = useContext(SceneStartContext);
  const {fps} = useVideoConfig();
  const f = frame + start - Math.round(atSec * FPS);
  return spring({frame: Math.max(0, f), fps, config: {damping, stiffness: 120}});
};

/** Linear 0 -> 1 ramp between two global times. */
export const useRamp = (fromSec: number, toSec: number): number => {
  const t = useT();
  return interpolate(t, [fromSec, toSec], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
};

/** True while the narrator is speaking a word at global time. */
export const useSpeaking = (): boolean => {
  const t = useT();
  const ms = t * 1000;
  // import lazily to avoid cycles
  return PAGES.some((p) => p.words.some((w) => ms >= w.start_ms && ms <= w.end_ms));
};

/* ---------- scene shell: fade + slow camera push ---------- */

export const SceneShell: React.FC<{
  duration: number;
  children: React.ReactNode;
  push?: number;
  originY?: number;
}> = ({duration, children, push = 0.05, originY = 960}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [duration - 10, duration], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zoom = 1 + push * (frame / Math.max(1, duration));
  return (
    <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <g transform={`translate(540 ${originY}) scale(${zoom}) translate(-540 ${-originY})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- karaoke subtitles ---------- */

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const ms = t * 1000;

  let idx = -1;
  for (let i = 0; i < PAGES.length; i++) {
    const p = PAGES[i];
    const next = PAGES[i + 1];
    const showFrom = p.start - 0.12;
    const showTo = Math.min(p.end + 0.35, next ? next.start - 0.05 : p.end + 0.6);
    if (t >= showFrom && t <= showTo) {
      idx = i;
      break;
    }
  }
  if (idx < 0) return null;
  const page = PAGES[idx];
  const age = t - (page.start - 0.12);
  const enter = interpolate(age, [0, 0.18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const isSong = page.words.every((w) => w.type === 'music_vocal');
  const isArabic = page.words.every((w) => /[\u0600-\u06FF]/.test(w.word));

  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 150}}>
      <div
        style={{
          width: 960,
          minHeight: 150,
          padding: '26px 34px 30px',
          borderRadius: 40,
          background: isSong ? 'rgba(14, 77, 58, 0.86)' : 'rgba(8, 36, 30, 0.84)',
          border: `4px solid ${C.gold}`,
          boxShadow: '0 14px 0 rgba(0,0,0,0.25)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px 18px',
          transform: `translateY(${(1 - enter) * 40}px) scale(${0.96 + enter * 0.04})`,
          opacity: enter,
          direction: isArabic ? 'rtl' : 'ltr',
        }}
      >
        {page.words.map((w) => {
          const state = ms >= w.end_ms ? 'done' : ms >= w.start_ms ? 'now' : 'next';
          const prog = interpolate(ms, [w.start_ms, w.end_ms], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <span
              key={w.index}
              style={{
                fontFamily: isArabic ? FONT_ARABIC : FONT_BODY,
                fontWeight: state === 'now' ? 700 : 600,
                fontSize: 70,
                lineHeight: 1.45,
                color: state === 'done' ? C.gold : state === 'now' ? C.white : 'rgba(255, 246, 224, 0.62)',
                transform: state === 'now' ? `scale(${1 + 0.1 * Math.sin(prog * Math.PI)})` : 'scale(1)',
                display: 'inline-block',
                textShadow: state === 'now' ? `0 0 22px ${C.gold}` : 'none',
                borderBottom: state === 'now' ? `6px solid ${C.gold}` : '6px solid transparent',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- channel HUD ---------- */

export const Hud: React.FC = () => {
  const frame = useCurrentFrame();
  const spin = frame * 0.5;
  const pct = frame / TOTAL_FRAMES;
  return (
    <AbsoluteFill>
      {/* progress bar */}
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 10, background: 'rgba(255,255,255,0.15)'}}>
        <div style={{width: `${pct * 100}%`, height: '100%', background: C.gold}} />
      </div>
      {/* page-name badge */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 56,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '12px 36px 12px 14px',
          borderRadius: 999,
          background: 'rgba(8, 36, 30, 0.88)',
          border: `4px solid ${C.gold}`,
        }}
      >
        <svg width={86} height={86} viewBox="-100 -120 200 240">
          <MadaniFlower x={0} y={0} s={0.8} spin={spin} />
        </svg>
        <span style={{fontFamily: FONT_DISPLAY, fontSize: 66, color: C.ivory, lineHeight: 1.1}}>মাদানী ফুল ২ডি</span>
      </div>
    </AbsoluteFill>
  );
};

export const EndFade: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [TOTAL_FRAMES - 24, TOTAL_FRAMES - 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: C.night, opacity: o}} />;
};
