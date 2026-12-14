import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import type {CharProps} from './CharChild';

export type FatherProps = CharProps & {tasbih?: boolean; sweat?: boolean};

/**
 * বাবা (Father) - bearded man with a green imama, white kurta and brown waistcoat.
 * Origin (0,0) is between his feet; about 820 units tall.
 */
export const CharFather: React.FC<FatherProps> = ({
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
  tasbih = false,
  sweat = false,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame / 16) * 3.2;
  const sway = Math.sin(frame / 44) * 1.1;
  const bc = frame % 150;
  const blink = bc > 142 ? Math.max(0.1, 1 - (bc - 142) / 3) : 1;
  const headTilt = shake ? Math.sin(frame / 2.6) * shake : Math.sin(frame / 60) * 1;
  const open = talk ? (Math.sin(frame * 0.8) + 1) / 2 : 0;
  const eyeShift = lookX * 6;
  const tearY = ((frame % 40) / 40) * 80;

  const HEAD_Y = -655;

  const browPath = (side: -1 | 1) => {
    const bx = side * 40;
    const by = HEAD_Y - 24;
    switch (mood) {
      case 'angry':
        return side === -1
          ? `M${bx - 22} ${by - 12} L${bx + 20} ${by + 6}`
          : `M${bx - 20} ${by + 6} L${bx + 22} ${by - 12}`;
      case 'sad':
        return side === -1
          ? `M${bx - 22} ${by + 4} L${bx + 20} ${by - 10}`
          : `M${bx - 20} ${by - 10} L${bx + 22} ${by + 4}`;
      case 'shock':
        return `M${bx - 22} ${by - 14} Q${bx} ${by - 26} ${bx + 22} ${by - 14}`;
      case 'happy':
        return `M${bx - 22} ${by} Q${bx} ${by - 14} ${bx + 22} ${by}`;
      case 'think':
        return side === -1
          ? `M${bx - 22} ${by} L${bx + 22} ${by}`
          : `M${bx - 22} ${by - 8} Q${bx} ${by - 20} ${bx + 22} ${by - 6}`;
      default:
        return `M${bx - 22} ${by} Q${bx} ${by - 6} ${bx + 22} ${by}`;
    }
  };

  const mouth = () => {
    const my = HEAD_Y + 62;
    if (talk) {
      const ry = 4 + open * 16;
      return (
        <g>
          <ellipse cx={0} cy={my} rx={20} ry={ry} fill="#4A1515" />
          <ellipse cx={0} cy={my + ry * 0.5} rx={11} ry={ry * 0.4} fill="#D86262" />
          <rect x={-14} y={my - ry} width={28} height={5} rx={2} fill={C.white} />
        </g>
      );
    }
    switch (mood) {
      case 'happy':
        return (
          <g>
            <path d={`M-28 ${my - 6} Q0 ${my + 36} 28 ${my - 6} Z`} fill="#4A1515" />
            <path d={`M-20 ${my - 5} Q0 ${my - 2} 20 ${my - 5} L17 ${my + 3} Q0 ${my + 5} -17 ${my + 3} Z`} fill={C.white} />
          </g>
        );
      case 'sad':
        return <path d={`M-24 ${my + 8} Q0 ${my - 12} 24 ${my + 8}`} stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />;
      case 'angry':
        return (
          <g>
            <path d={`M-28 ${my - 2} Q0 ${my - 14} 28 ${my - 2} L24 ${my + 12} Q0 ${my + 4} -24 ${my + 12} Z`} fill="#4A1515" />
            <path d={`M-20 ${my} H20`} stroke={C.white} strokeWidth={4} />
          </g>
        );
      case 'shock':
        return <ellipse cx={0} cy={my + 4} rx={16} ry={24} fill="#4A1515" />;
      case 'think':
        return <path d={`M-16 ${my} Q6 ${my + 8} 24 ${my - 4}`} stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />;
      default:
        return <path d={`M-22 ${my - 2} Q0 ${my + 12} 22 ${my - 2}`} stroke="#2A1A14" strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
  };

  const eye = (side: -1 | 1) => (
    <g transform={`translate(${side * 40} ${HEAD_Y - 2})`}>
      <ellipse rx={mood === 'shock' ? 20 : 17} ry={(mood === 'shock' ? 22 : 15) * blink} fill={C.white} stroke="#2A1A14" strokeWidth={2.5} />
      <circle cx={eyeShift} cy={1} r={(mood === 'shock' ? 6 : 9) * Math.max(blink, 0.3)} fill="#2A1A14" />
      <circle cx={eyeShift - 3} cy={-3} r={3} fill={C.white} opacity={blink > 0.5 ? 1 : 0} />
      <path d="M-18 12 Q0 20 18 12" stroke="#A9694A" strokeWidth={2.5} fill="none" opacity={0.55} />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="#000" opacity={0.2} />
      <g transform={`rotate(${sway})`}>
        {/* trousers */}
        <path d="M-82 -300 L-92 -46 L-24 -46 L-10 -300 Z" fill="#EDE8D6" stroke="#C9C1A6" strokeWidth={3} />
        <path d="M82 -300 L92 -46 L24 -46 L10 -300 Z" fill="#EDE8D6" stroke="#C9C1A6" strokeWidth={3} />
        <path d="M-52 -260 L-58 -60" stroke="#D5CDB2" strokeWidth={3} />
        <path d="M52 -260 L58 -60" stroke="#D5CDB2" strokeWidth={3} />
        {/* shoes */}
        <path d="M-102 -24 Q-98 -44 -56 -34 Q-12 -30 -8 -8 L-8 0 L-104 0 Z" fill="#2B1F1A" />
        <path d="M102 -24 Q98 -44 56 -34 Q12 -30 8 -8 L8 0 L104 0 Z" fill="#2B1F1A" />
        <rect x={-104} y={-6} width={96} height={6} rx={3} fill="#120C09" />
        <rect x={8} y={-6} width={96} height={6} rx={3} fill="#120C09" />

        {/* back arm */}
        <g transform={`translate(112 -520) rotate(${armR + breathe * 0.3})`}>
          <path d="M-26 0 Q-34 110 -28 190 L26 190 Q34 110 26 0 Z" fill="#FBF8EE" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-30} y={172} width={60} height={18} rx={8} fill="#EFE8D2" />
          <ellipse cx={0} cy={214} rx={25} ry={28} fill={C.skinB} stroke="#A9694A" strokeWidth={2.5} />
          <path d="M-12 204 Q0 196 12 204" stroke="#A9694A" strokeWidth={2.5} fill="none" />
        </g>

        {/* torso: long kurta */}
        <g transform={`translate(0 ${breathe * 0.3})`}>
          <path
            d="M-118 -520 Q-134 -400 -130 -230 L-136 -150 L136 -150 L130 -230 Q134 -400 118 -520 Q0 -552 -118 -520 Z"
            fill="#FBF8EE"
            stroke="#D5CEB8"
            strokeWidth={3}
          />
          <path d="M-136 -170 L136 -170" stroke="#E4DDC6" strokeWidth={3} />
          <path d="M-80 -420 Q-70 -300 -78 -180" stroke="#E7E0CA" strokeWidth={3} fill="none" />
          <path d="M80 -420 Q70 -300 78 -180" stroke="#E7E0CA" strokeWidth={3} fill="none" />
          {/* waistcoat */}
          <path d="M-118 -520 L-108 -250 L-24 -250 L-10 -520 Z" fill="#7A4B2A" stroke="#4E2D16" strokeWidth={3} />
          <path d="M118 -520 L108 -250 L24 -250 L10 -520 Z" fill="#7A4B2A" stroke="#4E2D16" strokeWidth={3} />
          <path d="M-100 -470 L-92 -270" stroke="#9C6A42" strokeWidth={3} />
          <path d="M100 -470 L92 -270" stroke="#9C6A42" strokeWidth={3} />
          {/* collar and placket */}
          <path d="M-34 -534 L0 -490 L34 -534" fill="#F1ECDA" stroke="#D5CEB8" strokeWidth={3} />
          <path d="M0 -492 L0 -240" stroke="#D5CEB8" strokeWidth={3} />
          {[-460, -410, -360, -310].map((by) => (
            <circle key={by} cx={0} cy={by} r={6} fill={C.gold} stroke={C.goldDeep} strokeWidth={2} />
          ))}
          {/* pocket with pen */}
          <rect x={56} y={-400} width={42} height={46} rx={5} fill="none" stroke="#C9C1A6" strokeWidth={3} />
          <rect x={72} y={-414} width={6} height={30} rx={3} fill={C.leaf} />
        </g>

        {/* neck */}
        <rect x={-24} y={-570} width={48} height={42} rx={16} fill={C.skinB} />

        {/* front arm (holds tasbih when requested) */}
        <g transform={`translate(-112 -520) rotate(${armL - breathe * 0.3})`}>
          <path d="M-26 0 Q-34 110 -28 190 L26 190 Q34 110 26 0 Z" fill="#FBF8EE" stroke="#D5CEB8" strokeWidth={3} />
          <rect x={-30} y={172} width={60} height={18} rx={8} fill="#EFE8D2" />
          <ellipse cx={0} cy={214} rx={25} ry={28} fill={C.skinB} stroke="#A9694A" strokeWidth={2.5} />
          <path d="M-12 204 Q0 196 12 204" stroke="#A9694A" strokeWidth={2.5} fill="none" />
          {tasbih && (
            <g>
              {Array.from({length: 11}).map((_, i) => (
                <circle key={i} cx={-4 + Math.sin(i * 0.6) * 14} cy={228 + i * 10} r={6} fill="#3E2A1B" stroke={C.gold} strokeWidth={1.5} />
              ))}
            </g>
          )}
        </g>

        {/* head */}
        <g transform={`translate(0 ${breathe * 0.5}) rotate(${headTilt} 0 -580)`}>
          <ellipse cx={-98} cy={HEAD_Y + 4} rx={15} ry={26} fill={C.skinB} stroke="#A9694A" strokeWidth={2.5} />
          <ellipse cx={98} cy={HEAD_Y + 4} rx={15} ry={26} fill={C.skinB} stroke="#A9694A" strokeWidth={2.5} />
          <path
            d={`M-98 ${HEAD_Y - 10} Q-100 ${HEAD_Y + 80} -50 ${HEAD_Y + 100} Q0 ${HEAD_Y + 114} 50 ${HEAD_Y + 100} Q100 ${HEAD_Y + 80} 98 ${HEAD_Y - 10} Q90 ${HEAD_Y - 90} 0 ${HEAD_Y - 96} Q-90 ${HEAD_Y - 90} -98 ${HEAD_Y - 10} Z`}
            fill={C.skinB}
            stroke="#A9694A"
            strokeWidth={3}
          />
          {/* forehead lines */}
          <path d={`M-34 ${HEAD_Y - 62} Q0 ${HEAD_Y - 68} 34 ${HEAD_Y - 62}`} stroke="#B97E58" strokeWidth={2.5} fill="none" opacity={0.6} />
          <path d={`M-26 ${HEAD_Y - 52} Q0 ${HEAD_Y - 57} 26 ${HEAD_Y - 52}`} stroke="#B97E58" strokeWidth={2} fill="none" opacity={0.5} />
          {/* beard */}
          <path
            d={`M-98 ${HEAD_Y + 10} Q-110 ${HEAD_Y + 100} -56 ${HEAD_Y + 148} Q0 ${HEAD_Y + 176} 56 ${HEAD_Y + 148} Q110 ${HEAD_Y + 100} 98 ${HEAD_Y + 10} Q92 ${HEAD_Y + 48} 60 ${HEAD_Y + 52} Q0 ${HEAD_Y + 34} -60 ${HEAD_Y + 52} Q-92 ${HEAD_Y + 48} -98 ${HEAD_Y + 10} Z`}
            fill="#1E1713"
            stroke="#0F0A08"
            strokeWidth={2}
          />
          <path d={`M-40 ${HEAD_Y + 120} Q0 ${HEAD_Y + 140} 40 ${HEAD_Y + 120}`} stroke="#3B2E26" strokeWidth={3} fill="none" />
          <path d={`M-60 ${HEAD_Y + 90} Q-50 ${HEAD_Y + 120} -30 ${HEAD_Y + 134}`} stroke="#3B2E26" strokeWidth={3} fill="none" />
          <path d={`M60 ${HEAD_Y + 90} Q50 ${HEAD_Y + 120} 30 ${HEAD_Y + 134}`} stroke="#3B2E26" strokeWidth={3} fill="none" />
          {/* white grey streak */}
          <path d={`M-70 ${HEAD_Y + 44} Q-62 ${HEAD_Y + 90} -44 ${HEAD_Y + 112}`} stroke="#8D8D8D" strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* mouth area is lighter within beard */}
          <ellipse cx={0} cy={HEAD_Y + 62} rx={34} ry={20} fill={C.skinB} opacity={0.9} />
          {/* moustache */}
          <path
            d={`M-52 ${HEAD_Y + 40} Q-26 ${HEAD_Y + 30} 0 ${HEAD_Y + 44} Q26 ${HEAD_Y + 30} 52 ${HEAD_Y + 40} Q30 ${HEAD_Y + 56} 0 ${HEAD_Y + 50} Q-30 ${HEAD_Y + 56} -52 ${HEAD_Y + 40} Z`}
            fill="#1E1713"
          />
          {/* nose */}
          <path d={`M-8 ${HEAD_Y + 4} Q-14 ${HEAD_Y + 28} 2 ${HEAD_Y + 32} Q14 ${HEAD_Y + 30} 10 ${HEAD_Y + 26}`} stroke="#A9694A" strokeWidth={4} fill="none" strokeLinecap="round" />
          {eye(-1)}
          {eye(1)}
          <path d={browPath(-1)} stroke="#1E1713" strokeWidth={9} strokeLinecap="round" fill="none" />
          <path d={browPath(1)} stroke="#1E1713" strokeWidth={9} strokeLinecap="round" fill="none" />
          {mouth()}
          {tears && (
            <path d={`M-46 ${HEAD_Y + 12 + tearY} q-8 14 0 20 q8 -6 0 -20 z`} fill={C.sky} opacity={1 - tearY / 100} />
          )}
          {sweat && (
            <path d={`M92 ${HEAD_Y - 70 + (frame % 30) * 1.2} q-9 16 0 24 q9 -8 0 -24 z`} fill={C.sky} opacity={0.9} />
          )}
          {/* imama (turban): base cap + wraps + tail */}
          <path d={`M-96 ${HEAD_Y - 52} Q-100 ${HEAD_Y - 120} 0 ${HEAD_Y - 132} Q100 ${HEAD_Y - 120} 96 ${HEAD_Y - 52} Q60 ${HEAD_Y - 70} 0 ${HEAD_Y - 70} Q-60 ${HEAD_Y - 70} -96 ${HEAD_Y - 52} Z`} fill={C.deep} stroke="#0A3526" strokeWidth={3} />
          <path d={`M-92 ${HEAD_Y - 80} Q0 ${HEAD_Y - 110} 92 ${HEAD_Y - 80}`} stroke={C.leaf} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M-84 ${HEAD_Y - 100} Q0 ${HEAD_Y - 130} 84 ${HEAD_Y - 100}`} stroke={C.leaf} strokeWidth={9} fill="none" strokeLinecap="round" />
          {/* upper turban dome */}
          <path d={`M-70 ${HEAD_Y - 120} Q-60 ${HEAD_Y - 190} 0 ${HEAD_Y - 196} Q60 ${HEAD_Y - 190} 70 ${HEAD_Y - 120} Q0 ${HEAD_Y - 146} -70 ${HEAD_Y - 120} Z`} fill={C.deep} stroke="#0A3526" strokeWidth={3} />
          <path d={`M-48 ${HEAD_Y - 150} Q0 ${HEAD_Y - 172} 48 ${HEAD_Y - 150}`} stroke={C.leaf} strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* shamla tail */}
          <path d={`M80 ${HEAD_Y - 90} Q128 ${HEAD_Y - 40} 120 ${HEAD_Y + 60} L96 ${HEAD_Y + 52} Q100 ${HEAD_Y - 20} 70 ${HEAD_Y - 60} Z`} fill="#0F5C44" stroke="#0A3526" strokeWidth={3} />
          <circle cx={0} cy={HEAD_Y - 188} r={6} fill={C.gold} />
        </g>
      </g>
    </g>
  );
};
