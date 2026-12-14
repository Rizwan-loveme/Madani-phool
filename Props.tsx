import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {C, FONT_ARABIC, FONT_BODY, FONT_DISPLAY} from './theme';

/* ---------- Shared atmosphere ---------- */

export const Stars: React.FC<{count?: number; seed?: number; h?: number}> = ({count = 36, seed = 1, h = 900}) => {
  const frame = useCurrentFrame();
  const items = Array.from({length: count}).map((_, i) => {
    const r1 = Math.abs(Math.sin((i + 1) * 12.9898 * seed)) % 1;
    const r2 = Math.abs(Math.sin((i + 1) * 78.233 * seed)) % 1;
    const r3 = Math.abs(Math.sin((i + 1) * 37.719 * seed)) % 1;
    return {x: r1 * 1080, y: r2 * h, s: 3 + r3 * 5, p: r3 * 6};
  });
  return (
    <g>
      {items.map((s, i) => (
        <path
          key={i}
          d={`M${s.x} ${s.y - s.s * 2} L${s.x + s.s * 0.6} ${s.y - s.s * 0.6} L${s.x + s.s * 2} ${s.y} L${s.x + s.s * 0.6} ${s.y + s.s * 0.6} L${s.x} ${s.y + s.s * 2} L${s.x - s.s * 0.6} ${s.y + s.s * 0.6} L${s.x - s.s * 2} ${s.y} L${s.x - s.s * 0.6} ${s.y - s.s * 0.6} Z`}
          fill={C.gold}
          opacity={0.35 + 0.55 * Math.abs(Math.sin(frame / 18 + s.p))}
        />
      ))}
    </g>
  );
};

export const Crescent: React.FC<{x: number; y: number; r?: number; glow?: boolean}> = ({x, y, r = 60, glow = true}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 20) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${pulse})`}>
      {glow && <circle r={r * 1.9} fill={C.gold} opacity={0.12} />}
      <path
        d={`M0 ${-r} A${r} ${r} 0 1 0 ${r * 0.6} ${r * 0.8} A${r * 0.78} ${r * 0.78} 0 1 1 0 ${-r} Z`}
        fill={C.gold}
        stroke={C.goldDeep}
        strokeWidth={3}
      />
      <path
        d={`M${r * 0.62} ${-r * 0.5} l${r * 0.1} ${r * 0.24} l${r * 0.26} ${r * 0.02} l${-r * 0.2} ${r * 0.18} l${r * 0.08} ${r * 0.25} l${-r * 0.24} ${-r * 0.14} l${-r * 0.22} ${r * 0.15} l${r * 0.06} ${-r * 0.26} l${-r * 0.2} ${-r * 0.17} l${r * 0.26} ${-r * 0.02} z`}
        fill={C.gold}
        stroke={C.goldDeep}
        strokeWidth={2}
      />
    </g>
  );
};

export const Minaret: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#0A3A2C'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-420} width={44} height={420} fill={color} />
    <rect x={-34} y={-300} width={68} height={16} fill={color} />
    <rect x={-30} y={-430} width={60} height={14} fill={color} />
    <path d="M-26 -430 Q0 -520 26 -430 Z" fill={color} />
    <rect x={-2} y={-560} width={4} height={50} fill={C.gold} />
    <circle cx={0} cy={-566} r={8} fill={C.gold} />
    <rect x={-8} y={-380} width={16} height={36} rx={8} fill={C.gold} opacity={0.5} />
    <rect x={-8} y={-250} width={16} height={36} rx={8} fill={C.gold} opacity={0.5} />
  </g>
);

export const Dome: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#0A3A2C'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-180} y={-120} width={360} height={120} fill={color} />
    <path d="M-150 -120 Q-150 -300 0 -330 Q150 -300 150 -120 Z" fill={color} />
    <rect x={-3} y={-400} width={6} height={80} fill={C.gold} />
    <circle cx={0} cy={-406} r={10} fill={C.gold} />
    {[-110, -50, 10, 70].map((wx) => (
      <rect key={wx} x={wx} y={-92} width={34} height={62} rx={17} fill={C.gold} opacity={0.45} />
    ))}
  </g>
);

/* ---------- Backgrounds ---------- */

export const NightMosque: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#06231D" />
        <stop offset="0.6" stopColor="#0E4D3A" />
        <stop offset="1" stopColor="#1E8E5A" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#nightSky)" />
    <Stars count={44} seed={2} h={1000} />
    <Crescent x={880} y={300} r={64} />
    <Minaret x={120} y={1220} s={1.2} />
    <Minaret x={960} y={1260} s={1.0} />
    <Dome x={540} y={1260} s={1.5} />
    <rect y={1230} width={1080} height={690} fill="#0A3A2C" />
  </g>
);

/** Warm living room: wall, window with curtains, floor, wall frame, lamp. */
export const LivingRoom: React.FC<{mood?: 'calm' | 'storm' | 'warm'}> = ({mood = 'calm'}) => {
  const frame = useCurrentFrame();
  const wall = mood === 'storm' ? '#5C3A4A' : mood === 'warm' ? '#E8D9B0' : '#CFE3D3';
  const floor = mood === 'storm' ? '#3A2A33' : mood === 'warm' ? '#B98B58' : '#8C6A44';
  const flicker = mood === 'storm' ? (Math.sin(frame * 1.7) > 0.93 ? 0.3 : 0) : 0;
  return (
    <g>
      <rect width={1080} height={1920} fill={wall} />
      {/* wainscot */}
      <rect y={1180} width={1080} height={740} fill={floor} />
      <rect y={1170} width={1080} height={24} fill="#6B4A2C" />
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M${i * 140 - 60} 1920 L${i * 120 + 100} 1194`} stroke="#00000022" strokeWidth={3} />
      ))}
      {/* window */}
      <g transform="translate(620 420)">
        <rect width={340} height={460} rx={10} fill={mood === 'storm' ? '#27323D' : C.sky} stroke="#6B4A2C" strokeWidth={14} />
        <path d="M170 0 V460 M0 230 H340" stroke="#6B4A2C" strokeWidth={10} />
        {mood === 'storm' ? (
          <g>
            <path d="M60 60 L110 150 L80 150 L120 240" stroke={C.gold} strokeWidth={8} fill="none" opacity={0.5 + flicker} />
            {Array.from({length: 12}).map((_, i) => (
              <line key={i} x1={20 + i * 28} y1={((frame * 14 + i * 40) % 460)} x2={14 + i * 28} y2={((frame * 14 + i * 40) % 460) + 26} stroke="#9FD3F0" strokeWidth={3} />
            ))}
          </g>
        ) : (
          <g>
            <circle cx={250} cy={110} r={44} fill={C.gold} opacity={0.9} />
            <path d="M20 400 Q90 330 180 400 Z" fill="#7BC29A" />
            <path d="M160 410 Q250 320 330 410 Z" fill="#5FAF84" />
          </g>
        )}
        <path d="M-30 -20 Q10 200 -20 480 L60 480 Q40 200 70 -20 Z" fill={mood === 'storm' ? '#7A3F57' : '#2F8F6A'} opacity={0.95} />
        <path d="M370 -20 Q330 200 360 480 L280 480 Q300 200 270 -20 Z" fill={mood === 'storm' ? '#7A3F57' : '#2F8F6A'} opacity={0.95} />
        <rect x={-50} y={-34} width={440} height={16} rx={8} fill={C.gold} />
      </g>
      {/* wall frame (calligraphy plaque - decorative, no text) */}
      <g transform="translate(110 470)">
        <rect width={300} height={380} rx={16} fill="#2B1F1A" />
        <rect x={16} y={16} width={268} height={348} rx={8} fill="#F2E8C9" />
        <path d="M60 110 Q150 40 240 110 Q150 150 60 110 Z" fill="none" stroke={C.deep} strokeWidth={6} />
        <path d="M70 200 Q150 160 230 200 M60 250 Q150 210 240 250 M80 300 Q150 270 220 300" stroke={C.deep} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={150} cy={170} r={8} fill={C.gold} />
      </g>
      {/* lamp */}
      <g transform="translate(500 1010)">
        <path d="M-60 0 L-40 -110 L40 -110 L60 0 Z" fill={C.gold} opacity={mood === 'storm' ? 0.55 : 1} />
        <rect x={-6} y={0} width={12} height={150} fill="#6B4A2C" />
        <ellipse cx={0} cy={156} rx={46} ry={12} fill="#6B4A2C" />
        <circle cx={0} cy={-40} r={110} fill={C.gold} opacity={mood === 'warm' ? 0.12 : 0.06} />
      </g>
      {/* rug */}
      <ellipse cx={540} cy={1600} rx={470} ry={110} fill={mood === 'storm' ? '#4C2B3D' : '#2F8F6A'} opacity={0.9} />
      <ellipse cx={540} cy={1600} rx={420} ry={90} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="16 12" />
      <ellipse cx={540} cy={1600} rx={330} ry={66} fill="none" stroke={C.ivory} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** TV studio: dark green wall, gold geometric panels, desk, lights. */
export const Studio: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="studioWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2F26" />
          <stop offset="1" stopColor="#12664A" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#studioWall)" />
      {/* geometric star panels */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const cx = 90 + c * 300;
          const cy = 240 + r * 280;
          return (
            <g key={`${r}-${c}`} transform={`translate(${cx} ${cy})`} opacity={0.2 + 0.05 * Math.sin(frame / 20 + r + c)}>
              <path d="M0 -90 L26 -26 L90 0 L26 26 L0 90 L-26 26 L-90 0 L-26 -26 Z" fill="none" stroke={C.gold} strokeWidth={4} />
              <path d="M-64 -64 L64 -64 L64 64 L-64 64 Z" fill="none" stroke={C.gold} strokeWidth={2} transform="rotate(45)" />
            </g>
          );
        }),
      )}
      {/* spot lights */}
      {[200, 540, 880].map((lx, i) => (
        <g key={lx}>
          <rect x={lx - 28} y={0} width={56} height={34} fill="#1A1A1A" />
          <path d={`M${lx - 22} 34 L${lx - 190} 1100 L${lx + 190} 1100 L${lx + 22} 34 Z`} fill={C.ivory} opacity={0.05 + 0.02 * Math.sin(frame / 25 + i)} />
        </g>
      ))}
      {/* floor */}
      <rect y={1300} width={1080} height={620} fill="#0A2A22" />
      <rect y={1296} width={1080} height={10} fill={C.gold} opacity={0.8} />
      {Array.from({length: 7}).map((_, i) => (
        <path key={i} d={`M${540 + (i - 3) * 60} 1306 L${540 + (i - 3) * 260} 1920`} stroke={C.gold} strokeWidth={2} opacity={0.18} />
      ))}
    </g>
  );
};

/** Foreground desk drawn after the host so he stands behind it. */
export const StudioDesk: React.FC = () => (
  <g transform="translate(0 1480)">
    <rect x={60} width={960} height={36} rx={14} fill="#6B4A2C" />
    <rect x={80} y={36} width={920} height={400} rx={12} fill="#5A3C22" />
    <path d="M120 60 H960 M120 120 H960" stroke="#7A5532" strokeWidth={4} />
    <circle cx={540} cy={220} r={70} fill={C.deep} stroke={C.gold} strokeWidth={6} />
    <path d="M540 170 Q500 210 540 270 Q580 210 540 170 Z" fill={C.gold} />
  </g>
);

/** Sky + garden used for finale and happy ending. */
export const Garden: React.FC<{dusk?: boolean}> = ({dusk = false}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id={dusk ? 'gardenDusk' : 'gardenDay'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk ? '#153B50' : '#7FC8E8'} />
          <stop offset="0.7" stopColor={dusk ? '#E58B63' : '#E9F6EC'} />
          <stop offset="1" stopColor={dusk ? '#F2B544' : '#F6F2D8'} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${dusk ? 'gardenDusk' : 'gardenDay'})`} />
      <circle cx={820} cy={420} r={90} fill={C.gold} opacity={0.9} />
      <circle cx={820} cy={420} r={150} fill={C.gold} opacity={0.18} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${((frame * (0.4 + i * 0.2) + i * 400) % 1400) - 200} ${300 + i * 130})`} opacity={0.85}>
          <ellipse rx={110} ry={34} fill={C.white} />
          <ellipse cx={-60} cy={10} rx={70} ry={26} fill={C.white} />
          <ellipse cx={60} cy={8} rx={80} ry={28} fill={C.white} />
        </g>
      ))}
      <path d="M0 1200 Q270 1100 540 1190 Q810 1280 1080 1160 L1080 1920 L0 1920 Z" fill="#6DBE8C" />
      <path d="M0 1320 Q300 1240 600 1320 Q860 1380 1080 1300 L1080 1920 L0 1920 Z" fill="#4DA877" />
      <path d="M0 1500 Q300 1440 600 1500 Q860 1550 1080 1480 L1080 1920 L0 1920 Z" fill="#348F63" />
      {/* flowers */}
      {Array.from({length: 14}).map((_, i) => {
        const fx = 40 + i * 76;
        const fy = 1500 + (i % 4) * 90;
        const sway = Math.sin(frame / 20 + i) * 4;
        return (
          <g key={i} transform={`translate(${fx} ${fy}) rotate(${sway})`}>
            <path d="M0 0 V70" stroke="#1F6B49" strokeWidth={5} />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-16} rx={9} ry={16} fill={i % 2 ? C.rose : C.gold} transform={`rotate(${a})`} />
            ))}
            <circle r={8} fill={C.ivory} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- Props ---------- */

export const ThoughtBubble: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode; appear?: number}> = ({
  x,
  y,
  w = 420,
  h = 280,
  children,
  appear = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={appear}>
    <circle cx={-w / 2 + 20} cy={h / 2 + 70} r={12} fill={C.white} stroke={C.ink} strokeWidth={3} />
    <circle cx={-w / 2 + 50} cy={h / 2 + 36} r={20} fill={C.white} stroke={C.ink} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill={C.white} stroke={C.ink} strokeWidth={4} />
    {children}
  </g>
);

export const BigX: React.FC<{x: number; y: number; size?: number; appear?: number}> = ({x, y, size = 120, appear = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={Math.min(1, appear * 1.4)}>
    <circle r={size} fill={C.coral} stroke="#9A2E12" strokeWidth={8} />
    <path d={`M${-size * 0.45} ${-size * 0.45} L${size * 0.45} ${size * 0.45} M${size * 0.45} ${-size * 0.45} L${-size * 0.45} ${size * 0.45}`} stroke={C.white} strokeWidth={size * 0.2} strokeLinecap="round" />
  </g>
);

export const Tick: React.FC<{x: number; y: number; size?: number; appear?: number}> = ({x, y, size = 120, appear = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={Math.min(1, appear * 1.4)}>
    <circle r={size} fill={C.leaf} stroke={C.deep} strokeWidth={8} />
    <path d={`M${-size * 0.45} 0 L${-size * 0.1} ${size * 0.38} L${size * 0.5} ${-size * 0.35}`} stroke={C.white} strokeWidth={size * 0.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </g>
);

export const Heart: React.FC<{x: number; y: number; size?: number; color?: string; opacity?: number}> = ({x, y, size = 60, color = C.rose, opacity = 1}) => (
  <path
    transform={`translate(${x} ${y}) scale(${size / 50})`}
    d="M0 40 C-60 -4 -34 -50 0 -20 C34 -50 60 -4 0 40 Z"
    fill={color}
    stroke="#8A2E56"
    strokeWidth={3}
    opacity={opacity}
  />
);

export const AngerBolt: React.FC<{x: number; y: number; size?: number}> = ({x, y, size = 1}) => {
  const frame = useCurrentFrame();
  const p = 1 + Math.sin(frame / 3) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${size * p})`}>
      <path d="M-30 -30 L-8 -30 L-8 -50 M8 -50 L8 -30 L30 -30 M30 -8 L8 -8 L8 14 M-8 14 L-8 -8 L-30 -8" stroke={C.coral} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

export const StormCloud: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const frame = useCurrentFrame();
  const bolt = Math.sin(frame * 0.9) > 0.8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={160} ry={64} fill="#3A3F52" />
      <ellipse cx={-90} cy={20} rx={90} ry={50} fill="#4A5068" />
      <ellipse cx={90} cy={20} rx={100} ry={52} fill="#4A5068" />
      <ellipse cx={0} cy={-34} rx={100} ry={52} fill="#555C78" />
      {bolt && <path d="M-10 50 L20 110 L-4 110 L24 180 L-40 100 L-14 100 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth={3} />}
    </g>
  );
};

/** Ornate quote frame card with Bengali text inside. */
export const OrnateCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  lines?: string[];
  appear?: number;
  arabic?: boolean;
}> = ({x, y, w, h, title, lines = [], appear = 1, arabic = false}) => (
  <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={appear}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#0A3A2C" stroke={C.gold} strokeWidth={8} />
    <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={24} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="4 10" />
    {[
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [-w / 2, h / 2],
      [w / 2, h / 2],
    ].map(([cx, cy], i) => (
      <path key={i} transform={`translate(${cx} ${cy})`} d="M0 -34 L10 -10 L34 0 L10 10 L0 34 L-10 10 L-34 0 L-10 -10 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
    ))}
    {title && (
      <text x={0} y={-h / 2 + 100} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={64} fill={C.gold}>
        {title}
      </text>
    )}
    {lines.map((l, i) => (
      <text
        key={i}
        x={0}
        y={-h / 2 + (arabic ? 230 + i * 140 : 190 + i * 76)}
        textAnchor="middle"
        fontFamily={arabic ? FONT_ARABIC : FONT_BODY}
        fontWeight={arabic ? 700 : 600}
        fontSize={arabic ? 72 : 48}
        direction={arabic ? 'rtl' : 'ltr'}
        fill={C.ivory}
      >
        {l}
      </text>
    ))}
  </g>
);

/** Open book with pen, used for the scholar's quote scene (no human face is drawn). */
export const OpenBook: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const frame = useCurrentFrame();
  const flip = interpolate(Math.sin(frame / 40), [-1, 1], [-3, 3]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={150} rx={300} ry={26} fill="#000" opacity={0.2} />
      <path d="M-290 -60 Q-150 -110 0 -50 L0 130 Q-150 80 -290 130 Z" fill="#FFF8E7" stroke="#B89B5E" strokeWidth={5} />
      <path d={`M290 -60 Q150 -110 0 -50 L0 130 Q150 80 290 130 Z`} fill="#FFF3D6" stroke="#B89B5E" strokeWidth={5} />
      <path d="M-290 130 Q-150 80 0 130 Q150 80 290 130 L290 154 Q150 104 0 154 Q-150 104 -290 154 Z" fill="#6B3A22" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <path d={`M${-250 + i * 2} ${-30 + i * 24 + flip} Q${-150} ${-60 + i * 24} ${-30} ${-14 + i * 24}`} stroke="#8A7A4F" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d={`M${250 - i * 2} ${-30 + i * 24 + flip} Q${150} ${-60 + i * 24} ${30} ${-14 + i * 24}`} stroke="#8A7A4F" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-2 -52 V132" stroke="#B89B5E" strokeWidth={4} />
      {/* glow */}
      <circle cx={0} cy={20} r={260} fill={C.gold} opacity={0.08} />
      {/* quill */}
      <g transform={`translate(190 -90) rotate(${28 + Math.sin(frame / 12) * 4})`}>
        <path d="M0 0 Q-30 -120 30 -240 Q60 -110 20 0 Z" fill={C.white} stroke="#B9B3A0" strokeWidth={3} />
        <path d="M10 -10 L10 -230" stroke="#B9B3A0" strokeWidth={3} />
        <path d="M0 0 L4 40 L14 0 Z" fill="#2B1F1A" />
      </g>
    </g>
  );
};

/** Two doors: Jannah (green with garden light) and Jahannam (fiery). */
export const TwoDoors: React.FC<{open: number}> = ({open}) => {
  const frame = useCurrentFrame();
  const flame = (i: number) => 18 + Math.sin(frame / 3 + i * 1.7) * 10;
  return (
    <g>
      {/* Jannah door - left */}
      <g transform="translate(120 760)">
        <rect width={360} height={640} rx={180} fill="#1E8E5A" stroke={C.gold} strokeWidth={8} />
        <rect x={20} y={20} width={320} height={620} rx={160} fill="#F4F9D6" opacity={0.25 + open * 0.5} />
        <path d="M90 620 Q180 300 270 620 Z" fill="#6DBE8C" opacity={open} />
        <circle cx={180} cy={300} r={44 + open * 14} fill={C.gold} opacity={open} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${180 + Math.cos(i) * 80} ${300 + Math.sin(i) * 80} l12 -20 l12 20 l-12 20 z`} fill={C.gold} opacity={open} />
        ))}
        <g transform={`translate(0 ${-open * 6})`}>
          <rect x={20} y={40} width={150 - open * 80} height={580} rx={20} fill="#17744A" stroke={C.deep} strokeWidth={4} />
          <rect x={190 + open * 80} y={40} width={150 - open * 80} height={580} rx={20} fill="#17744A" stroke={C.deep} strokeWidth={4} />
        </g>
      </g>
      {/* Jahannam door - right */}
      <g transform="translate(600 760)">
        <rect width={360} height={640} rx={20} fill="#3A1410" stroke="#8A2E12" strokeWidth={8} />
        <rect x={20} y={20} width={320} height={620} rx={10} fill="#E4572E" opacity={0.25 + open * 0.55} />
        {Array.from({length: 7}).map((_, i) => (
          <path
            key={i}
            d={`M${30 + i * 48} 640 Q${30 + i * 48 - 20} ${640 - flame(i) * 8} ${30 + i * 48} ${640 - flame(i) * 14} Q${30 + i * 48 + 24} ${640 - flame(i) * 8} ${30 + i * 48 + 30} 640 Z`}
            fill={i % 2 ? C.gold : C.coral}
            opacity={0.35 + open * 0.6}
          />
        ))}
        <rect x={20} y={40} width={150} height={580} rx={6} fill="#2A0F0B" stroke="#8A2E12" strokeWidth={4} />
        <rect x={190} y={40} width={150} height={580} rx={6} fill="#2A0F0B" stroke="#8A2E12" strokeWidth={4} />
        {[120, 260, 400, 520].map((by) => (
          <path key={by} d={`M20 ${by} H340`} stroke="#8A2E12" strokeWidth={5} />
        ))}
      </g>
    </g>
  );
};

/** Balance scale used for service-vs-respect teaching. */
export const Scale: React.FC<{tilt: number}> = ({tilt}) => (
  <g>
    <rect x={528} y={880} width={24} height={620} rx={10} fill="#6B4A2C" />
    <rect x={400} y={1490} width={280} height={36} rx={16} fill="#6B4A2C" />
    <circle cx={540} cy={880} r={26} fill={C.gold} stroke={C.goldDeep} strokeWidth={4} />
    <g transform={`rotate(${tilt} 540 880)`}>
      <rect x={110} y={868} width={860} height={24} rx={12} fill={C.gold} stroke={C.goldDeep} strokeWidth={4} />
      <g transform="translate(150 880)">
        <path d="M0 0 L-100 300 M0 0 L100 300" stroke={C.goldDeep} strokeWidth={5} />
        <path d="M-130 300 H130 Q110 380 0 380 Q-110 380 -130 300 Z" fill="#E7B64C" stroke={C.goldDeep} strokeWidth={4} transform={`rotate(${-tilt} 0 300)`} />
      </g>
      <g transform="translate(930 880)">
        <path d="M0 0 L-100 300 M0 0 L100 300" stroke={C.goldDeep} strokeWidth={5} />
        <path d="M-130 300 H130 Q110 380 0 380 Q-110 380 -130 300 Z" fill="#E7B64C" stroke={C.goldDeep} strokeWidth={4} transform={`rotate(${-tilt} 0 300)`} />
      </g>
    </g>
  </g>
);

/** Rose petals falling - used for the durood scene and finale. */
export const Petals: React.FC<{count?: number; color?: string}> = ({count = 22, color = C.rose}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({length: count}).map((_, i) => {
        const bx = (i * 173) % 1080;
        const speed = 1.6 + (i % 5) * 0.5;
        const py = ((frame * speed + i * 140) % 2100) - 100;
        const px = bx + Math.sin(frame / 22 + i) * 40;
        const rot = frame * (2 + (i % 3)) + i * 40;
        return (
          <path
            key={i}
            transform={`translate(${px} ${py}) rotate(${rot})`}
            d="M0 -18 Q16 -4 0 18 Q-16 -4 0 -18 Z"
            fill={i % 3 === 0 ? C.gold : color}
            opacity={0.8}
          />
        );
      })}
    </g>
  );
};

/** Madani flower badge (the "মাদানী ফুল" mark): a flower with green petals and gold heart. */
export const MadaniFlower: React.FC<{x: number; y: number; s?: number; spin?: number}> = ({x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${spin})`}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <ellipse key={a} cx={0} cy={-62} rx={26} ry={52} fill={a % 90 === 0 ? C.leaf : '#2FAE72'} stroke={C.deep} strokeWidth={4} transform={`rotate(${a})`} />
    ))}
    <circle r={46} fill={C.gold} stroke={C.goldDeep} strokeWidth={5} />
    <path d="M0 22 C-34 -4 -20 -30 0 -12 C20 -30 34 -4 0 22 Z" fill={C.rose} stroke="#8A2E56" strokeWidth={3} />
  </g>
);
