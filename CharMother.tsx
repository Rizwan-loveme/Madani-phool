import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import type {CharProps} from './CharChild';

export type MotherProps = CharProps & {pointing?: boolean; sweat?: boolean};

/**
 * মা (Mother) - woman in a rose hijab and a long plum dress with gold trim.
 * Origin (0,0) is between her feet; about 760 units tall.
 */
export const CharMother: React.FC<MotherProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  mood = 'calm',
  talk = false,
  lookX = 0,
  armL = 4,
  armR = -4,
  shake = 0,
  tears = false,
  pointing = false,
  sweat = false,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 15) * 3;
  const sway = Math.sin(frame / 40) * 1.2;
  const bc = (frame + 40) % 140;
  const blink = bc > 132 ? Math.max(0.1, 1 - (bc - 132) / 3) : 1;
  const headTilt = shake ? Math.sin(frame / 2.5) * shake : Math.sin(frame / 55) * 1.1;
  const open = talk ? (Math.sin(frame * 0.9) + 1) / 2 : 0;
  const eyeShift = lookX * 5;
  const tearY = ((frame % 38) / 38) * 76;
  const pointWag = pointing ? Math.sin(frame / 3) * 4 : 0;

  const HY = -620; // head centre y

  const brow = (side: -1 | 1) => {
    const bx = side * 36;
    const by = HY - 22;
    switch (mood) {
      case 'angry':
        return side === -1
          ? `M${bx - 20} ${by - 12} L${bx + 18} ${by + 4}`
          : `M${bx - 18} ${by + 4} L${bx + 20} ${by - 12}`;
      case 'sad':
        return side === -1
          ? `M${bx - 20} ${by + 4} L${bx + 18} ${by - 10}`
          : `M${bx - 18} ${by - 10} L${bx + 20} ${by + 4}`;
      case 'shock':
        return `M${bx - 20} ${by - 12} Q${bx} ${by - 24} ${bx + 20} ${by - 12}`;
      case 'happy':
        return `M${bx - 20} ${by} Q${bx} ${by - 12} ${bx + 20} ${by}`;
      case 'think':
        return side === -1
          ? `M${bx - 20} ${by} L${bx + 20} ${by}`
          : `M${bx - 20} ${by - 8} Q${bx} ${by - 18} ${bx + 20} ${by - 6}`;
      default:
        return `M${bx - 20} ${by} Q${bx} ${by - 6} ${bx + 20} ${by}`;
    }
  };

  const mouth = () => {
    const my = HY + 58;
    if (talk) {
      const ry = 4 + open * 14;
      return (
        <g>
          <ellipse cx={0} cy={my} rx={17} ry={ry} fill="#5A1A24" />
          <ellipse cx={0} cy={my + ry * 0.5} rx={9} ry={ry * 0.4} fill="#E37B86" />
        </g>
      );
    }
    switch (mood) {
      case 'happy':
        return (
          <g>
            <path d={`M-24 ${my - 4} Q0 ${my + 32} 24 ${my - 4} Z`} fill="#5A1A24" />
            <path d={`M-17 ${my - 3} Q0 ${my} 17 ${my - 3} L15 ${my + 3} Q0 ${my + 5} -15 ${my + 3} Z`} fill={C.white} />
          </g>
        );
      case 'sad':
        return <path d={`M-18 ${my + 8} Q0 ${my - 10} 18 ${my + 8}`} stroke="#B13C58" strokeWidth={6} fill="none" strokeLinecap="round" />;
      case 'angry':
        return (
          <path d={`M-22 ${my + 8} Q0 ${my - 8} 22 ${my + 8} Q0 ${my + 2} -22 ${my + 8} Z`} fill="#5A1A24" stroke="#B13C58" strokeWidth={4} />
        );
      case 'shock':
        return <ellipse cx={0} cy={my + 4} rx={13} ry={20} fill="#5A1A24" />;
      case 'think':
        return <path d={`M-14 ${my} Q4 ${my + 8} 20 ${my - 3}`} stroke="#B13C58" strokeWidth={6} fill="none" strokeLinecap="round" />;
      default:
        return <path d={`M-18 ${my - 2} Q0 ${my + 12} 18 ${my - 2}`} stroke="#B13C58" strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
  };

  const eye = (side: -1 | 1) => (
    <g transform={`translate(${side * 36} ${HY})`}>
      <ellipse rx={mood === 'shock' ? 19 : 16} ry={(mood === 'shock' ? 22 : 15) * blink} fill={C.white} stroke="#2A1A14" strokeWidth={2.5} />
      <circle cx={eyeShift} cy={1} r={(mood === 'shock' ? 6 : 9.5) * Math.max(blink, 0.3)} fill="#3B2418" />
      <circle cx={eyeShift - 3} cy={-3} r={3} fill={C.white} opacity={blink > 0.5 ? 1 : 0} />
      {/* lashes */}
      <path d={`M${side * 16} -12 Q${side * 22} -18 ${side * 20} -24`} stroke="#2A1A14" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <path d={`M${side * 10} -14 Q${side * 14} -22 ${side * 10} -28`} stroke="#2A1A14" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.2} />
      <g transform={`rotate(${sway})`}>
        {/* long dress skirt */}
        <path
          d="M-96 -330 Q-150 -170 -160 -22 L160 -22 Q150 -170 96 -330 Z"
          fill="#6A2C5C"
          stroke="#43183A"
          strokeWidth={3}
        />
        <path d="M-40 -330 Q-62 -180 -66 -22" stroke="#7F3C70" strokeWidth={4} fill="none" />
        <path d="M40 -330 Q62 -180 66 -22" stroke="#7F3C70" strokeWidth={4} fill="none" />
        <path d="M0 -330 Q0 -180 0 -22" stroke="#52214A" strokeWidth={3} fill="none" />
        {/* gold hem embroidery */}
        <path d="M-160 -22 L160 -22 L158 -44 L-158 -44 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth={2.5} />
        {Array.from({length: 13}).map((_, i) => (
          <path key={i} d={`M${-144 + i * 24} -33 l8 -8 l8 8 l-8 8 z`} fill="#8A3A58" />
        ))}
        {/* shoes */}
        <path d="M-96 -6 Q-92 -18 -58 -12 Q-30 -8 -28 0 L-98 0 Z" fill="#3A2230" />
        <path d="M96 -6 Q92 -18 58 -12 Q30 -8 28 0 L98 0 Z" fill="#3A2230" />

        {/* back arm */}
        <g transform={`translate(102 -490) rotate(${armR + breathe * 0.3})`}>
          <path d="M-24 0 Q-34 100 -26 176 L26 176 Q34 100 24 0 Z" fill="#6A2C5C" stroke="#43183A" strokeWidth={3} />
          <rect x={-28} y={160} width={56} height={16} rx={7} fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
          <ellipse cx={0} cy={202} rx={22} ry={26} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
        </g>

        {/* torso */}
        <g transform={`translate(0 ${breathe * 0.3})`}>
          <path
            d="M-108 -496 Q-124 -420 -102 -330 L102 -330 Q124 -420 108 -496 Q0 -524 -108 -496 Z"
            fill="#7A3669"
            stroke="#43183A"
            strokeWidth={3}
          />
          {/* belt sash */}
          <path d="M-104 -360 L104 -360 L102 -330 L-102 -330 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth={2.5} />
          <circle cx={0} cy={-345} r={10} fill="#8A3A58" stroke={C.goldDeep} strokeWidth={2} />
          {/* neckline trim */}
          <path d="M-34 -512 Q0 -480 34 -512" stroke={C.gold} strokeWidth={6} fill="none" />
          <path d="M-70 -430 Q-60 -390 -66 -362" stroke="#8F4A7E" strokeWidth={3} fill="none" />
          <path d="M70 -430 Q60 -390 66 -362" stroke="#8F4A7E" strokeWidth={3} fill="none" />
        </g>

        {/* hijab shoulders drape */}
        <path
          d="M-146 -480 Q-150 -380 -118 -330 Q-60 -400 0 -404 Q60 -400 118 -330 Q150 -380 146 -480 Q80 -540 0 -544 Q-80 -540 -146 -480 Z"
          fill={C.rose}
          stroke="#8A2E56"
          strokeWidth={3}
        />
        <path d="M-96 -450 Q-70 -380 -62 -350" stroke="#E77FA6" strokeWidth={4} fill="none" opacity={0.7} />
        <path d="M96 -450 Q70 -380 62 -350" stroke="#E77FA6" strokeWidth={4} fill="none" opacity={0.7} />
        <path d="M0 -404 L0 -350" stroke="#8A2E56" strokeWidth={3} />

        {/* front arm (right-hand pointer optional) */}
        <g transform={`translate(-102 -490) rotate(${(pointing ? 70 : armL) - breathe * 0.3 + pointWag})`}>
          <path d="M-24 0 Q-34 100 -26 176 L26 176 Q34 100 24 0 Z" fill="#6A2C5C" stroke="#43183A" strokeWidth={3} />
          <rect x={-28} y={160} width={56} height={16} rx={7} fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
          <ellipse cx={0} cy={202} rx={22} ry={26} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
          {pointing && <path d="M-6 222 L-10 258 L4 258 L6 222 Z" fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />}
        </g>

        {/* head with hijab */}
        <g transform={`translate(0 ${breathe * 0.5}) rotate(${headTilt} 0 -540)`}>
          {/* hijab back mass */}
          <path
            d={`M-116 ${HY + 10} Q-132 ${HY - 110} 0 ${HY - 124} Q132 ${HY - 110} 116 ${HY + 10} Q120 ${HY + 100} 70 ${HY + 128} Q0 ${HY + 150} -70 ${HY + 128} Q-120 ${HY + 100} -116 ${HY + 10} Z`}
            fill={C.rose}
            stroke="#8A2E56"
            strokeWidth={3}
          />
          {/* face */}
          <path
            d={`M-80 ${HY - 10} Q-82 ${HY + 76} -40 ${HY + 98} Q0 ${HY + 110} 40 ${HY + 98} Q82 ${HY + 76} 80 ${HY - 10} Q74 ${HY - 78} 0 ${HY - 82} Q-74 ${HY - 78} -80 ${HY - 10} Z`}
            fill={C.skinA}
            stroke="#B97E4B"
            strokeWidth={3}
          />
          {/* hijab frame over forehead */}
          <path
            d={`M-92 ${HY - 14} Q-96 ${HY - 96} 0 ${HY - 100} Q96 ${HY - 96} 92 ${HY - 14} Q86 ${HY - 70} 0 ${HY - 76} Q-86 ${HY - 70} -92 ${HY - 14} Z`}
            fill="#D8648F"
            stroke="#8A2E56"
            strokeWidth={3}
          />
          <path d={`M-60 ${HY - 78} Q0 ${HY - 100} 60 ${HY - 78}`} stroke="#F2A7C3" strokeWidth={4} fill="none" opacity={0.7} />
          {/* hijab chin wrap */}
          <path
            d={`M-84 ${HY + 40} Q-70 ${HY + 112} 0 ${HY + 122} Q70 ${HY + 112} 84 ${HY + 40} Q70 ${HY + 96} 0 ${HY + 104} Q-70 ${HY + 96} -84 ${HY + 40} Z`}
            fill={C.rose}
            stroke="#8A2E56"
            strokeWidth={3}
          />
          {/* cheeks */}
          <ellipse cx={-50} cy={HY + 34} rx={15} ry={9} fill="#F28B82" opacity={mood === 'happy' ? 0.6 : 0.3} />
          <ellipse cx={50} cy={HY + 34} rx={15} ry={9} fill="#F28B82" opacity={mood === 'happy' ? 0.6 : 0.3} />
          {eye(-1)}
          {eye(1)}
          <path d={brow(-1)} stroke="#3B2418" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={brow(1)} stroke="#3B2418" strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={`M-6 ${HY + 18} Q-10 ${HY + 34} 2 ${HY + 36} Q10 ${HY + 34} 8 ${HY + 30}`} stroke="#B97E4B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          {mouth()}
          {tears && (
            <path d={`M-42 ${HY + 14 + tearY} q-8 14 0 20 q8 -6 0 -20 z`} fill={C.sky} opacity={1 - tearY / 96} />
          )}
          {sweat && (
            <path d={`M96 ${HY - 40 + (frame % 30) * 1.1} q-8 14 0 22 q8 -8 0 -22 z`} fill={C.sky} opacity={0.9} />
          )}
          {/* hijab pin */}
          <circle cx={62} cy={HY + 86} r={8} fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
        </g>
      </g>
    </g>
  );
};
