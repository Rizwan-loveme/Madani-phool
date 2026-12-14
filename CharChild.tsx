import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';

export type Mood = 'calm' | 'happy' | 'sad' | 'angry' | 'shock' | 'think';

export type CharProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  mood?: Mood;
  talk?: boolean;
  lookX?: number; // -1 .. 1
  armL?: number; // degrees, 0 = hanging down
  armR?: number;
  shake?: number; // head shake amplitude (degrees)
  tears?: boolean;
  opacity?: number;
};

/**
 * সন্তান (Child) - a ten year old boy in a white kurta, green vest and white topi.
 * Origin (0,0) is the point between his feet. He stands about 640 units tall.
 */
export const CharChild: React.FC<CharProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  mood = 'calm',
  talk = false,
  lookX = 0,
  armL = 6,
  armR = -6,
  shake = 0,
  tears = false,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 14) * 3;
  const sway = Math.sin(frame / 38) * 1.4;
  const blinkCycle = frame % 130;
  const blink = blinkCycle > 122 ? Math.max(0.08, 1 - (blinkCycle - 122) / 3) : 1;
  const headTilt = shake ? Math.sin(frame / 2.4) * shake : Math.sin(frame / 50) * 1.2;
  const mouthOpen = talk ? (Math.sin(frame * 0.85) + 1) / 2 : 0;
  const eyeShift = lookX * 6;

  const brow = (side: -1 | 1) => {
    const bx = side * 34;
    switch (mood) {
      case 'happy':
        return `M${bx - 15} -489 Q${bx} -503 ${bx + 15} -489`;
      case 'sad':
        return side === -1
          ? `M${bx - 15} -484 L${bx + 15} -498`
          : `M${bx - 15} -498 L${bx + 15} -484`;
      case 'angry':
        return side === -1
          ? `M${bx - 15} -498 L${bx + 15} -484`
          : `M${bx - 15} -484 L${bx + 15} -498`;
      case 'shock':
        return `M${bx - 15} -506 Q${bx} -516 ${bx + 15} -506`;
      case 'think':
        return side === -1
          ? `M${bx - 15} -490 L${bx + 15} -490`
          : `M${bx - 15} -500 Q${bx} -510 ${bx + 15} -496`;
      default:
        return `M${bx - 15} -492 Q${bx} -497 ${bx + 15} -492`;
    }
  };

  const mouth = () => {
    if (talk) {
      const ry = 4 + mouthOpen * 15;
      return (
        <g>
          <ellipse cx={0} cy={-392} rx={15} ry={ry} fill="#5B1E1E" />
          <ellipse cx={0} cy={-392 + ry * 0.5} rx={9} ry={ry * 0.4} fill="#E86F6F" />
        </g>
      );
    }
    switch (mood) {
      case 'happy':
        return (
          <g>
            <path d="M-26 -398 Q0 -362 26 -398 Z" fill="#5B1E1E" />
            <path d="M-19 -398 Q0 -396 19 -398 L17 -392 Q0 -390 -17 -392 Z" fill={C.white} />
            <path d="M-12 -376 Q0 -382 12 -376 Q0 -368 -12 -376 Z" fill="#E86F6F" />
          </g>
        );
      case 'sad':
        return <path d="M-20 -384 Q0 -402 20 -384" stroke="#5B1E1E" strokeWidth={5} fill="none" strokeLinecap="round" />;
      case 'angry':
        return (
          <g>
            <rect x={-22} y={-396} width={44} height={13} rx={5} fill="#5B1E1E" />
            <path d="M-18 -390 H18" stroke={C.white} strokeWidth={4} />
          </g>
        );
      case 'shock':
        return <ellipse cx={0} cy={-388} rx={14} ry={20} fill="#5B1E1E" />;
      case 'think':
        return <path d="M-14 -392 Q4 -386 20 -396" stroke="#5B1E1E" strokeWidth={5} fill="none" strokeLinecap="round" />;
      default:
        return <path d="M-20 -394 Q0 -378 20 -394" stroke="#5B1E1E" strokeWidth={5} fill="none" strokeLinecap="round" />;
    }
  };

  const eye = (side: -1 | 1) => {
    const ex = side * 34;
    const big = mood === 'shock' ? 1.18 : 1;
    return (
      <g transform={`translate(${ex} -446)`}>
        <ellipse rx={20 * big} ry={24 * big * blink} fill={C.white} stroke="#2B1B14" strokeWidth={2.5} />
        <circle cx={eyeShift} cy={2} r={(mood === 'shock' ? 7 : 12) * Math.max(blink, 0.2)} fill="#2B1B14" />
        {mood !== 'shock' && <circle cx={eyeShift - 4} cy={-4} r={4} fill={C.white} opacity={blink > 0.5 ? 1 : 0} />}
        {mood === 'sad' && <path d="M-20 14 Q0 26 20 14" stroke="#B9776A" strokeWidth={3} fill="none" opacity={0.6} />}
      </g>
    );
  };

  const tearY = ((frame % 36) / 36) * 70;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* ground shadow */}
      <ellipse cx={0} cy={4} rx={118} ry={16} fill="#000" opacity={0.18} />

      <g transform={`rotate(${sway} 0 0)`}>
        {/* legs - pajama */}
        <path d="M-52 -170 L-60 -34 L-14 -34 L-8 -170 Z" fill="#F4F1E6" stroke="#CFC8B2" strokeWidth={3} />
        <path d="M52 -170 L60 -34 L14 -34 L8 -170 Z" fill="#F4F1E6" stroke="#CFC8B2" strokeWidth={3} />
        <path d="M-36 -150 L-40 -50" stroke="#DAD3BC" strokeWidth={3} />
        <path d="M36 -150 L40 -50" stroke="#DAD3BC" strokeWidth={3} />
        {/* socks and shoes */}
        <rect x={-58} y={-36} width={42} height={20} rx={5} fill={C.white} />
        <rect x={16} y={-36} width={42} height={20} rx={5} fill={C.white} />
        <path d="M-66 -18 Q-62 -30 -36 -22 Q-6 -20 -4 -4 L-4 0 L-68 0 Z" fill="#3A2A22" />
        <path d="M66 -18 Q62 -30 36 -22 Q6 -20 4 -4 L4 0 L68 0 Z" fill="#3A2A22" />
        <rect x={-68} y={-4} width={64} height={5} rx={2} fill="#1F1511" />
        <rect x={4} y={-4} width={64} height={5} rx={2} fill="#1F1511" />

        {/* back arm (right side of body) */}
        <g transform={`translate(70 -318) rotate(${armR + breathe * 0.4})`}>
          <path d="M-18 0 Q-24 70 -20 120 L18 120 Q24 70 18 0 Z" fill="#F7F4EA" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-21} y={108} width={42} height={14} rx={6} fill="#EFE9D6" />
          <circle cx={0} cy={134} r={19} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
          <path d="M-9 128 Q0 122 9 128" stroke="#B97E4B" strokeWidth={2} fill="none" />
        </g>

        {/* kurta body */}
        <g transform={`translate(0 ${breathe * 0.3})`}>
          <path
            d="M-82 -330 Q-96 -250 -92 -140 L92 -140 Q96 -250 82 -330 Q0 -352 -82 -330 Z"
            fill="#FAF7EC"
            stroke="#D5CEB8"
            strokeWidth={3}
          />
          {/* kurta lower flare */}
          <path d="M-92 -150 Q-100 -130 -96 -112 L96 -112 Q100 -130 92 -150 Z" fill="#F2EEDF" />
          <path d="M-60 -240 Q-52 -190 -58 -140" stroke="#E4DEC8" strokeWidth={3} fill="none" />
          <path d="M60 -240 Q52 -190 58 -140" stroke="#E4DEC8" strokeWidth={3} fill="none" />
          {/* green vest */}
          <path d="M-82 -330 L-74 -150 L-18 -150 L-8 -328 Z" fill={C.leaf} stroke={C.deep} strokeWidth={3} />
          <path d="M82 -330 L74 -150 L18 -150 L8 -328 Z" fill={C.leaf} stroke={C.deep} strokeWidth={3} />
          <path d="M-62 -300 L-58 -170" stroke="#17744A" strokeWidth={3} />
          <path d="M62 -300 L58 -170" stroke="#17744A" strokeWidth={3} />
          {/* placket + buttons */}
          <path d="M0 -334 L0 -150" stroke="#D5CEB8" strokeWidth={3} />
          {[-300, -262, -224, -186].map((by) => (
            <circle key={by} cx={0} cy={by} r={5} fill={C.gold} stroke={C.goldDeep} strokeWidth={1.5} />
          ))}
          {/* collar */}
          <path d="M-26 -338 L0 -306 L26 -338" stroke="#D5CEB8" strokeWidth={3} fill="#F2EEDF" />
          {/* pocket */}
          <rect x={36} y={-230} width={30} height={34} rx={4} fill="none" stroke="#D5CEB8" strokeWidth={2.5} />
        </g>

        {/* neck */}
        <rect x={-18} y={-352} width={36} height={30} rx={12} fill={C.skinB} />

        {/* front arm (left side of body) */}
        <g transform={`translate(-70 -318) rotate(${armL - breathe * 0.4})`}>
          <path d="M-18 0 Q-24 70 -20 120 L18 120 Q24 70 18 0 Z" fill="#FAF7EC" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-21} y={108} width={42} height={14} rx={6} fill="#EFE9D6" />
          <circle cx={0} cy={134} r={19} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
          <path d="M-9 128 Q0 122 9 128" stroke="#B97E4B" strokeWidth={2} fill="none" />
        </g>

        {/* head */}
        <g transform={`translate(0 ${breathe * 0.5}) rotate(${headTilt} 0 -380)`}>
          {/* ears */}
          <ellipse cx={-90} cy={-430} rx={14} ry={22} fill={C.skinB} stroke="#B97E4B" strokeWidth={2.5} />
          <ellipse cx={90} cy={-430} rx={14} ry={22} fill={C.skinB} stroke="#B97E4B" strokeWidth={2.5} />
          <path d="M-90 -440 Q-86 -430 -90 -420" stroke="#B97E4B" strokeWidth={2} fill="none" />
          <path d="M90 -440 Q86 -430 90 -420" stroke="#B97E4B" strokeWidth={2} fill="none" />
          {/* face */}
          <path
            d="M-88 -450 Q-92 -360 -50 -344 Q0 -330 50 -344 Q92 -360 88 -450 Q80 -520 0 -524 Q-80 -520 -88 -450 Z"
            fill={C.skinA}
            stroke="#B97E4B"
            strokeWidth={3}
          />
          {/* hair under cap */}
          <path d="M-86 -470 Q-80 -492 -60 -498 L-64 -466 Z" fill="#2B1B14" />
          <path d="M86 -470 Q80 -492 60 -498 L64 -466 Z" fill="#2B1B14" />
          {/* cheeks */}
          <ellipse cx={-56} cy={-402} rx={16} ry={10} fill="#F28B82" opacity={mood === 'happy' ? 0.55 : 0.28} />
          <ellipse cx={56} cy={-402} rx={16} ry={10} fill="#F28B82" opacity={mood === 'happy' ? 0.55 : 0.28} />
          {/* eyes + brows */}
          {eye(-1)}
          {eye(1)}
          <path d={brow(-1)} stroke="#2B1B14" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={brow(1)} stroke="#2B1B14" strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* nose */}
          <path d="M-5 -424 Q0 -410 8 -418" stroke="#B97E4B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          {/* mouth */}
          {mouth()}
          {/* tears */}
          {tears && (
            <g>
              <path
                d={`M-40 ${-428 + tearY} q-7 12 0 18 q7 -6 0 -18 z`}
                fill={C.sky}
                opacity={1 - tearY / 90}
              />
              <path
                d={`M40 ${-428 + ((tearY + 25) % 70)} q-7 12 0 18 q7 -6 0 -18 z`}
                fill={C.sky}
                opacity={0.8}
              />
            </g>
          )}
          {/* white topi (prayer cap) */}
          <path d="M-90 -480 Q-90 -540 0 -552 Q90 -540 90 -480 Q60 -494 0 -494 Q-60 -494 -90 -480 Z" fill={C.white} stroke="#CFC8B2" strokeWidth={3} />
          <path d="M-90 -480 Q-60 -494 0 -494 Q60 -494 90 -480 L90 -470 Q60 -484 0 -484 Q-60 -484 -90 -470 Z" fill="#EDE7D3" />
          {[-60, -30, 0, 30, 60].map((cx) => (
            <path key={cx} d={`M${cx - 10} -508 L${cx} -520 L${cx + 10} -508 L${cx} -498 Z`} fill="none" stroke={C.leaf} strokeWidth={2.5} />
          ))}
          <circle cx={0} cy={-541} r={5} fill={C.gold} />
        </g>
      </g>
    </g>
  );
};
