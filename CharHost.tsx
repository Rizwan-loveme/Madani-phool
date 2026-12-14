import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import type {CharProps} from './CharChild';

export type HostProps = CharProps & {mic?: boolean; wave?: boolean; holdUp?: boolean};

/**
 * উপস্থাপক (Host) - young presenter with white imama, round glasses, short beard,
 * green shawl over a white kurta, and a microphone. Origin (0,0) between feet; ~800 tall.
 */
export const CharHost: React.FC<HostProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  mood = 'happy',
  talk = false,
  lookX = 0,
  armL = 4,
  armR = -4,
  shake = 0,
  mic = true,
  wave = false,
  holdUp = false,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 15) * 3;
  const sway = Math.sin(frame / 42) * 1.2;
  const bc = (frame + 77) % 145;
  const blink = bc > 137 ? Math.max(0.1, 1 - (bc - 137) / 3) : 1;
  const headTilt = shake ? Math.sin(frame / 2.6) * shake : Math.sin(frame / 48) * 1.6;
  const open = talk ? (Math.sin(frame * 0.85) + 1) / 2 : 0;
  const eyeShift = lookX * 6;
  const HY = -650;
  const waveAngle = wave ? -150 + Math.sin(frame / 4) * 18 : armR;
  const frontArm = holdUp ? -128 + Math.sin(frame / 9) * 3 : armL;

  const mouth = () => {
    const my = HY + 58;
    if (talk) {
      const ry = 4 + open * 16;
      return (
        <g>
          <ellipse cx={0} cy={my} rx={19} ry={ry} fill="#4A1515" />
          <ellipse cx={0} cy={my + ry * 0.5} rx={10} ry={ry * 0.4} fill="#D86262" />
          <rect x={-13} y={my - ry} width={26} height={5} rx={2} fill={C.white} />
        </g>
      );
    }
    if (mood === 'happy') {
      return (
        <g>
          <path d={`M-26 ${my - 4} Q0 ${my + 34} 26 ${my - 4} Z`} fill="#4A1515" />
          <path d={`M-19 ${my - 3} Q0 ${my} 19 ${my - 3} L16 ${my + 3} Q0 ${my + 5} -16 ${my + 3} Z`} fill={C.white} />
        </g>
      );
    }
    if (mood === 'sad') return <path d={`M-22 ${my + 8} Q0 ${my - 10} 22 ${my + 8}`} stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (mood === 'shock') return <ellipse cx={0} cy={my + 4} rx={15} ry={22} fill="#4A1515" />;
    return <path d={`M-20 ${my - 2} Q0 ${my + 12} 20 ${my - 2}`} stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />;
  };

  const brow = (side: -1 | 1) => {
    const bx = side * 40;
    const by = HY - 40;
    if (mood === 'sad')
      return side === -1 ? `M${bx - 20} ${by + 4} L${bx + 18} ${by - 8}` : `M${bx - 18} ${by - 8} L${bx + 20} ${by + 4}`;
    if (mood === 'shock') return `M${bx - 20} ${by - 12} Q${bx} ${by - 24} ${bx + 20} ${by - 12}`;
    if (mood === 'happy') return `M${bx - 20} ${by} Q${bx} ${by - 12} ${bx + 20} ${by}`;
    return `M${bx - 20} ${by} Q${bx} ${by - 5} ${bx + 20} ${by}`;
  };

  const eye = (side: -1 | 1) => (
    <g transform={`translate(${side * 40} ${HY - 14})`}>
      <ellipse rx={15} ry={(mood === 'shock' ? 19 : 14) * blink} fill={C.white} stroke="#2A1A14" strokeWidth={2.2} />
      <circle cx={eyeShift} cy={1} r={(mood === 'shock' ? 5 : 8.5) * Math.max(blink, 0.3)} fill="#2A1A14" />
      <circle cx={eyeShift - 3} cy={-3} r={2.8} fill={C.white} opacity={blink > 0.5 ? 1 : 0} />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.2} />
      <g transform={`rotate(${sway})`}>
        {/* trousers */}
        <path d="M-78 -300 L-86 -46 L-22 -46 L-10 -300 Z" fill="#DDE6E1" stroke="#B5C4BC" strokeWidth={3} />
        <path d="M78 -300 L86 -46 L22 -46 L10 -300 Z" fill="#DDE6E1" stroke="#B5C4BC" strokeWidth={3} />
        <path d="M-96 -22 Q-92 -42 -52 -32 Q-10 -28 -6 -8 L-6 0 L-98 0 Z" fill="#1F2A26" />
        <path d="M96 -22 Q92 -42 52 -32 Q10 -28 6 -8 L6 0 L98 0 Z" fill="#1F2A26" />

        {/* back arm (wave arm) */}
        <g transform={`translate(110 -520) rotate(${waveAngle + breathe * 0.2})`}>
          <path d="M-25 0 Q-32 110 -26 188 L26 188 Q32 110 25 0 Z" fill="#FBF8EE" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-29} y={170} width={58} height={18} rx={8} fill="#EFE8D2" />
          <ellipse cx={0} cy={212} rx={24} ry={28} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
          {wave && (
            <g>
              <rect x={-26} y={226} width={9} height={26} rx={4.5} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
              <rect x={-14} y={230} width={9} height={30} rx={4.5} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
              <rect x={-2} y={230} width={9} height={30} rx={4.5} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
              <rect x={10} y={226} width={9} height={26} rx={4.5} fill={C.skinA} stroke="#B97E4B" strokeWidth={2} />
            </g>
          )}
        </g>

        {/* kurta */}
        <g transform={`translate(0 ${breathe * 0.3})`}>
          <path d="M-116 -520 Q-132 -400 -128 -230 L-134 -150 L134 -150 L128 -230 Q132 -400 116 -520 Q0 -550 -116 -520 Z" fill="#FBF8EE" stroke="#D5CEB8" strokeWidth={3} />
          <path d="M-134 -170 L134 -170" stroke="#E4DDC6" strokeWidth={3} />
          <path d="M0 -500 L0 -240" stroke="#D5CEB8" strokeWidth={3} />
          {[-450, -400, -350, -300].map((by) => (
            <circle key={by} cx={0} cy={by} r={6} fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
          ))}
          <path d="M-34 -534 L0 -490 L34 -534" fill="#F1ECDA" stroke="#D5CEB8" strokeWidth={3} />
          {/* green shawl */}
          <path d="M-128 -520 Q-100 -560 0 -562 Q100 -560 128 -520 L120 -440 Q60 -500 0 -470 Q-60 -500 -120 -440 Z" fill={C.leaf} stroke={C.deep} strokeWidth={3} />
          <path d="M-36 -480 L-62 -290 L-14 -290 L-4 -470 Z" fill={C.leaf} stroke={C.deep} strokeWidth={3} />
          <path d="M-58 -310 H-18" stroke={C.gold} strokeWidth={4} />
          <path d="M-56 -300 H-18" stroke={C.gold} strokeWidth={2} />
        </g>

        <rect x={-24} y={-572} width={48} height={42} rx={16} fill={C.skinA} />

        {/* front arm with microphone */}
        <g transform={`translate(-110 -520) rotate(${frontArm - breathe * 0.2})`}>
          <path d="M-25 0 Q-32 110 -26 188 L26 188 Q32 110 25 0 Z" fill="#FBF8EE" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-29} y={170} width={58} height={18} rx={8} fill="#EFE8D2" />
          <ellipse cx={0} cy={212} rx={24} ry={28} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
          {mic && (
            <g transform="translate(0 196)">
              <rect x={-9} y={-6} width={18} height={70} rx={9} fill="#2B3A35" stroke="#0F1B17" strokeWidth={2} />
              <circle cx={0} cy={-18} r={20} fill="#3C4D47" stroke="#0F1B17" strokeWidth={3} />
              <path d="M-16 -22 H16 M-14 -12 H14 M0 -36 V4" stroke="#95A9A1" strokeWidth={2} />
              <rect x={-9} y={20} width={18} height={8} fill={C.gold} />
            </g>
          )}
          {holdUp && (
            <g transform="translate(0 214)">
              <path d="M-26 -40 L26 -40 L26 20 L-26 20 Z" fill="none" />
            </g>
          )}
        </g>

        {/* head */}
        <g transform={`translate(0 ${breathe * 0.5}) rotate(${headTilt} 0 -580)`}>
          <ellipse cx={-94} cy={HY} rx={14} ry={25} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
          <ellipse cx={94} cy={HY} rx={14} ry={25} fill={C.skinA} stroke="#B97E4B" strokeWidth={2.5} />
          <path
            d={`M-94 ${HY - 14} Q-96 ${HY + 76} -48 ${HY + 98} Q0 ${HY + 110} 48 ${HY + 98} Q96 ${HY + 76} 94 ${HY - 14} Q86 ${HY - 90} 0 ${HY - 94} Q-86 ${HY - 90} -94 ${HY - 14} Z`}
            fill={C.skinA}
            stroke="#B97E4B"
            strokeWidth={3}
          />
          {/* short beard */}
          <path
            d={`M-94 ${HY + 8} Q-100 ${HY + 86} -50 ${HY + 112} Q0 ${HY + 128} 50 ${HY + 112} Q100 ${HY + 86} 94 ${HY + 8} Q86 ${HY + 40} 56 ${HY + 44} Q0 ${HY + 30} -56 ${HY + 44} Q-86 ${HY + 40} -94 ${HY + 8} Z`}
            fill="#2A1D17"
            stroke="#150E0B"
            strokeWidth={2}
          />
          <ellipse cx={0} cy={HY + 62} rx={30} ry={18} fill={C.skinA} opacity={0.95} />
          <path d={`M-46 ${HY + 40} Q-22 ${HY + 30} 0 ${HY + 42} Q22 ${HY + 30} 46 ${HY + 40} Q26 ${HY + 52} 0 ${HY + 48} Q-26 ${HY + 52} -46 ${HY + 40} Z`} fill="#2A1D17" />
          <ellipse cx={-52} cy={HY + 24} rx={14} ry={8} fill="#F28B82" opacity={0.35} />
          <ellipse cx={52} cy={HY + 24} rx={14} ry={8} fill="#F28B82" opacity={0.35} />
          {eye(-1)}
          {eye(1)}
          {/* round glasses */}
          <circle cx={-40} cy={HY - 14} r={27} fill="#BFE6F5" fillOpacity={0.18} stroke="#2B2B2B" strokeWidth={4} />
          <circle cx={40} cy={HY - 14} r={27} fill="#BFE6F5" fillOpacity={0.18} stroke="#2B2B2B" strokeWidth={4} />
          <path d={`M-13 ${HY - 16} Q0 ${HY - 24} 13 ${HY - 16}`} stroke="#2B2B2B" strokeWidth={4} fill="none" />
          <path d={`M-67 ${HY - 16} L-94 ${HY - 20} M67 ${HY - 16} L94 ${HY - 20}`} stroke="#2B2B2B" strokeWidth={4} />
          <path d={`M-52 ${HY - 28} L-36 ${HY - 40}`} stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
          <path d={brow(-1)} stroke="#2A1D17" strokeWidth={7} strokeLinecap="round" fill="none" />
          <path d={brow(1)} stroke="#2A1D17" strokeWidth={7} strokeLinecap="round" fill="none" />
          <path d={`M-6 ${HY + 10} Q-12 ${HY + 30} 2 ${HY + 34} Q12 ${HY + 32} 9 ${HY + 28}`} stroke="#B97E4B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          {mouth()}
          {/* white imama */}
          <path d={`M-94 ${HY - 60} Q-100 ${HY - 124} 0 ${HY - 134} Q100 ${HY - 124} 94 ${HY - 60} Q60 ${HY - 78} 0 ${HY - 78} Q-60 ${HY - 78} -94 ${HY - 60} Z`} fill="#F5F2E8" stroke="#CFC8B2" strokeWidth={3} />
          <path d={`M-90 ${HY - 88} Q0 ${HY - 116} 90 ${HY - 88}`} stroke="#DDD6C0" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M-70 ${HY - 124} Q-60 ${HY - 190} 0 ${HY - 196} Q60 ${HY - 190} 70 ${HY - 124} Q0 ${HY - 150} -70 ${HY - 124} Z`} fill="#F5F2E8" stroke="#CFC8B2" strokeWidth={3} />
          <path d={`M-46 ${HY - 154} Q0 ${HY - 176} 46 ${HY - 154}`} stroke="#DDD6C0" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M-92 ${HY - 66} Q0 ${HY - 94} 92 ${HY - 66}`} stroke={C.leaf} strokeWidth={5} fill="none" opacity={0.9} />
          <circle cx={0} cy={HY - 192} r={6} fill={C.leaf} />
        </g>
      </g>
    </g>
  );
};
