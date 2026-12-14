import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, FONT_BODY, FONT_DISPLAY} from './theme';
import {T} from './data';
import {usePop, useRamp, useSpeaking, useT} from './Overlay';
import {CharChild} from './CharChild';
import {CharFather} from './CharFather';
import {CharMother} from './CharMother';
import {CharHost} from './CharHost';
import {
  AngerBolt,
  BigX,
  Crescent,
  Dome,
  Garden,
  Heart,
  LivingRoom,
  MadaniFlower,
  NightMosque,
  OpenBook,
  OrnateCard,
  Petals,
  Scale,
  Stars,
  StormCloud,
  Studio,
  StudioDesk,
  ThoughtBubble,
  Tick,
  TwoDoors,
} from './Props';

/* ---------- small shared helpers ---------- */

const Pill: React.FC<{x: number; y: number; text: string; size?: number; bg?: string; fg?: string; border?: string; appear?: number}> = ({
  x,
  y,
  text,
  size = 54,
  bg = C.deep,
  fg = C.ivory,
  border = C.gold,
  appear = 1,
}) => {
  const w = Math.max(240, text.length * size * 0.56 + 90);
  const h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={Math.min(1, appear * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={border} strokeWidth={6} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={size} fill={fg}>
        {text}
      </text>
    </g>
  );
};

const Rays: React.FC<{x: number; y: number; r?: number; color?: string; op?: number}> = ({x, y, r = 700, color = C.gold, op = 0.14}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${frame * 0.3})`} opacity={op}>
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M0 0 L${r * Math.cos((i * Math.PI) / 6 - 0.1)} ${r * Math.sin((i * Math.PI) / 6 - 0.1)} L${r * Math.cos((i * Math.PI) / 6 + 0.1)} ${r * Math.sin((i * Math.PI) / 6 + 0.1)} Z`} fill={color} />
      ))}
    </g>
  );
};

const FloatingHearts: React.FC<{x: number; y: number; toX?: number; count?: number}> = ({x, y, toX = x, count = 5}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({length: count}).map((_, i) => {
        const p = ((frame + i * 18) % 90) / 90;
        return <Heart key={i} x={x + (toX - x) * p + Math.sin(frame / 8 + i) * 12} y={y - p * 260} size={30 + (i % 3) * 8} opacity={1 - p} />;
      })}
    </g>
  );
};

/* ---------- 1. Intro song (0 - 12s) ---------- */

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const singing = useSpeaking();
  const title = usePop(0.2);
  const sub = usePop(0.9);
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={640} />
      <Petals count={18} color={C.gold} />
      <g transform={`translate(0 ${Math.sin(frame / 20) * 8})`}>
        <MadaniFlower x={540} y={470} s={2.0 * title} spin={frame * 0.6} />
      </g>
      <text x={540} y={860} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={140} fill={C.ivory} transform={`translate(0 ${(1 - title) * 40})`} opacity={title}>
        মাদানী ফুল ২ডি
      </text>
      <g opacity={sub} transform={`translate(0 ${(1 - sub) * 30})`}>
        <rect x={250} y={915} width={580} height={110} rx={55} fill={C.gold} stroke={C.goldDeep} strokeWidth={6} />
        <text x={540} y={991} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={64} fill={C.night}>
          আসুন ইলম শিখি
        </text>
      </g>
      <CharChild x={230} y={1490} scale={0.74} mood="happy" talk={singing} armR={-150 + Math.sin(frame / 5) * 14} armL={10} />
      <CharFather x={870} y={1490} scale={0.62} mood="happy" talk={singing} armL={6} armR={-6} tasbih />
    </g>
  );
};

/* ---------- 2. Host intro (12 - 26s) ---------- */

export const SceneHost: React.FC = () => {
  const t = useT();
  const speaking = useSpeaking();
  const bubbleA = usePop(T(16));
  const bubbleB = usePop(T(28));
  const flower = usePop(T(36));
  const phase = t < T(28) ? 'fight' : t < T(36) ? 'worry' : 'flower';
  return (
    <g>
      <Studio />
      <CharHost x={310} y={1580} scale={1.02} mood="happy" talk={speaking} wave={t < 13.9} />
      <StudioDesk />
      {phase === 'fight' && (
        <ThoughtBubble x={790} y={780} w={470} h={380} appear={bubbleA}>
          <CharFather x={90} y={170} scale={0.26} mood="angry" talk armL={70} sweat />
          <CharMother x={-110} y={170} scale={0.26} mood="angry" talk flip pointing />
          <AngerBolt x={0} y={-130} size={1.1} />
        </ThoughtBubble>
      )}
      {phase === 'worry' && (
        <ThoughtBubble x={790} y={780} w={470} h={380} appear={bubbleB}>
          <CharChild x={0} y={180} scale={0.32} mood="sad" tears lookX={-0.5} />
          <text x={120} y={-60} fontFamily={FONT_DISPLAY} fontSize={150} fill={C.coral} textAnchor="middle">
            ?
          </text>
          <text x={-130} y={-90} fontFamily={FONT_DISPLAY} fontSize={90} fill={C.coral} textAnchor="middle">
            ?
          </text>
        </ThoughtBubble>
      )}
      {phase === 'flower' && (
        <g>
          <Rays x={790} y={800} r={520} op={0.2} />
          <MadaniFlower x={790} y={800} s={2.2 * flower} spin={t * 40} />
          <Pill x={790} y={1060} text="মাদানী ফুল" size={60} appear={flower} />
        </g>
      )}
    </g>
  );
};

/* ---------- 3. Scholar's quote (26 - 32s) ---------- */

export const SceneScholar: React.FC = () => {
  const card = usePop(26.1, 15);
  const frame = useCurrentFrame();
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={1250} r={900} op={0.1} />
      <OrnateCard x={540} y={640} w={920} h={600} appear={card} title="আ'লা হযরত" lines={['ইমামে আহলে সুন্নাত', 'মাওলানা ইমাম আহমদ রেযা খান', "রহমাতুল্লাহ তা'আলা আলাইহি"]} />
      <OpenBook x={540} y={1250} s={1.15} />
      {Array.from({length: 10}).map((_, i) => {
        const p = ((frame * 1.2 + i * 40) % 400) / 400;
        return <circle key={i} cx={300 + i * 52} cy={1200 - p * 380} r={4 + (i % 3) * 2} fill={C.gold} opacity={1 - p} />;
      })}
    </g>
  );
};

/* ---------- 4. Parents quarrel (32 - 35.3s) ---------- */

export const SceneQuarrel: React.FC = () => {
  const pop = usePop(32.15);
  return (
    <g>
      <LivingRoom mood="storm" />
      <StormCloud x={540} y={360} s={1.5} />
      <AngerBolt x={300} y={560} size={1.3 * pop} />
      <AngerBolt x={800} y={560} size={1.3 * pop} />
      <CharMother x={270} y={1460} scale={0.98} flip mood="angry" talk pointing shake={3} />
      <CharFather x={810} y={1460} scale={0.92} mood="angry" talk armL={72} shake={3} sweat />
    </g>
  );
};

/* ---------- 5. Do not side with mother, nor father (35.3 - 41.4s) ---------- */

export const SceneNoSides: React.FC = () => {
  const t = useT();
  const xMother = usePop(T(65) + 0.5);
  const xFather = usePop(T(72) + 0.6);
  const pullL = Math.sin(t * 6) * 4;
  const toMother = t < 38.5;
  return (
    <g>
      <LivingRoom mood="calm" />
      <CharMother x={190} y={1460} scale={0.92} mood="angry" talk={t < 38.3} armR={-84 + pullL} />
      <CharFather x={890} y={1460} scale={0.88} mood="angry" talk={t >= 38.6} armL={84 - pullL} />
      <CharChild x={540} y={1460} scale={1.0} mood="think" shake={9} lookX={toMother ? -1 : 1} />
      {t >= 35.4 && t < 38.5 && <BigX x={330} y={560} size={110} appear={xMother} />}
      {t >= 38.5 && <BigX x={780} y={560} size={110} appear={xFather} />}
      {t >= 35.4 && t < 38.5 && <Pill x={540} y={330} text="মায়ের পক্ষ নয়" appear={xMother} bg={C.coral} border={C.white} />}
      {t >= 38.5 && <Pill x={540} y={330} text="পিতার পক্ষ নয়" appear={xFather} bg={C.coral} border={C.white} />}
    </g>
  );
};

/* ---------- 6. No harshness for love of mother (41.4 - 46.5s) ---------- */

export const SceneNoHarsh: React.FC = () => {
  const frame = useCurrentFrame();
  const harsh = usePop(T(84));
  const calm = usePop(T(84) + 1.4);
  return (
    <g>
      <LivingRoom mood="warm" />
      <CharMother x={250} y={1460} scale={0.92} mood="happy" armL={8} />
      <CharChild x={520} y={1460} scale={0.95} mood="happy" armL={70} armR={-6} />
      <CharFather x={850} y={1460} scale={0.88} mood={calm > 0.2 ? 'happy' : 'sad'} />
      <FloatingHearts x={430} y={900} toX={260} />
      <g transform={`translate(850 ${430 + Math.sin(frame / 10) * 6})`} opacity={Math.min(1, harsh * 1.4)}>
        <AngerBolt x={0} y={0} size={1.9 * harsh} />
        <path d="M-120 -120 L120 120" stroke={C.coral} strokeWidth={22} strokeLinecap="round" />
        <circle r={150} fill="none" stroke={C.coral} strokeWidth={18} />
      </g>
      <Pill x={850} y={690} text="কঠোরতা নয়" appear={harsh} bg={C.coral} border={C.white} />
      {calm > 0.2 && <Tick x={850} y={300} size={70} appear={calm} />}
    </g>
  );
};

/* ---------- 7. Three haram acts (46.5 - 54.4s) ---------- */

const EyesAngry: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const frame = useCurrentFrame();
  const look = Math.sin(frame / 6) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 70} 0)`}>
          <ellipse rx={56} ry={40} fill={C.white} stroke={C.ink} strokeWidth={5} />
          <circle cx={look} cy={4} r={22} fill={C.coral} stroke={C.ink} strokeWidth={4} />
          <circle cx={look} cy={4} r={10} fill={C.ink} />
          <path d={`M${-60 * side} -56 L${60 * side} -30`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

export const SceneHaram: React.FC = () => {
  const frame = useCurrentFrame();
  const c1 = usePop(T(90));
  const c2 = usePop(T(95) + 0.1);
  const c3 = usePop(T(102));
  const stamp = usePop(T(106), 8);
  const card = (y: number, ap: number, label: string, icon: React.ReactNode) => (
    <g transform={`translate(540 ${y}) scale(${ap})`} opacity={Math.min(1, ap * 1.5)}>
      <rect x={-460} y={-120} width={920} height={240} rx={44} fill="#0A3A2C" stroke={C.gold} strokeWidth={7} />
      <rect x={-440} y={-100} width={200} height={200} rx={28} fill={C.ivory} />
      <g transform="translate(-340 0)">{icon}</g>
      <text x={110} y={26} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={72} fill={C.ivory}>
        {label}
      </text>
    </g>
  );
  return (
    <g>
      <Studio />
      {card(
        430,
        c1,
        'দুঃখ দেওয়া',
        <CharFather x={0} y={92} scale={0.2} mood="sad" tears />,
      )}
      {card(
        700,
        c2,
        'তর্ক করা',
        <g transform="scale(0.68)">
          <path d="M-100 -70 H20 Q40 -70 40 -50 V10 Q40 30 20 30 H-40 L-80 70 L-70 30 H-100 Q-120 30 -120 10 V-50 Q-120 -70 -100 -70 Z" fill={C.coral} stroke={C.ink} strokeWidth={5} />
          <path d="M100 -20 H0 Q-20 -20 -20 0 V50 Q-20 70 0 70 H50 L90 108 L84 70 H100 Q120 70 120 50 V0 Q120 -20 100 -20 Z" fill={C.sky} stroke={C.ink} strokeWidth={5} opacity={0.95} transform="translate(10 -10) scale(0.9)" />
          <path d="M-90 -40 l20 -20 l20 40 l20 -40 l20 40" stroke={C.white} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>,
      )}
      {card(970, c3, 'চোখ রাঙানো', <EyesAngry x={0} y={0} s={0.5} />)}
      <g transform={`translate(540 ${1290 + Math.sin(frame * 1.3) * 3}) rotate(-10) scale(${stamp})`} opacity={Math.min(1, stamp * 2)}>
        <rect x={-340} y={-130} width={680} height={260} rx={36} fill="#B3261E" stroke={C.white} strokeWidth={10} />
        <rect x={-318} y={-108} width={636} height={216} rx={26} fill="none" stroke={C.white} strokeWidth={4} />
        <text x={0} y={52} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={170} fill={C.white}>
          হারাম
        </text>
      </g>
    </g>
  );
};

/* ---------- 8. Siding against Allah's command not allowed (54.4 - 61.5s) ---------- */

export const SceneNotAllowed: React.FC = () => {
  const t = useT();
  const top = usePop(T(113));
  const no = usePop(T(123));
  const tug = Math.sin(t * 5) * 5;
  return (
    <g>
      <LivingRoom mood="storm" />
      <Pill x={540} y={330} text="আল্লাহর অবাধ্য হয়ে" appear={top} bg={C.deep} />
      <CharMother x={190} y={1460} scale={0.92} mood="angry" talk armR={-86 + tug} />
      <CharFather x={890} y={1460} scale={0.88} mood="angry" talk armL={86 - tug} />
      <CharChild x={540} y={1460} scale={1.0} mood="shock" shake={4} armL={-60} armR={60} />
      {no > 0.05 && (
        <g>
          <BigX x={540} y={640} size={170} appear={no} />
          <Pill x={540} y={900} text="জায়েয নেই" size={70} appear={no} bg={C.coral} border={C.white} />
        </g>
      )}
    </g>
  );
};

/* ---------- 9. Jannah & Jahannam (61.5 - 68.5s) ---------- */

export const SceneDoors: React.FC = () => {
  const t = useT();
  const jan = useRamp(T(130), T(130) + 1.2);
  const jah = useRamp(T(138) - 1.2, T(138) + 0.8);
  const warn = usePop(T(133));
  const lab1 = usePop(T(130));
  const lab2 = usePop(T(138) - 0.8);
  return (
    <g>
      <NightMosque />
      <TwoDoors open={t < T(138) - 1 ? jan : Math.max(jan, jah)} />
      <Pill x={300} y={690} text="জান্নাত" size={70} appear={lab1} bg={C.leaf} />
      <Pill x={780} y={690} text="জাহান্নাম" size={70} appear={lab2} bg="#8A2E12" border={C.gold} />
      <CharMother x={300} y={1440} scale={0.5} mood="calm" />
      <CharFather x={780} y={1440} scale={0.46} mood="calm" />
      <CharChild x={540} y={1440} scale={0.42} mood={t >= T(133) ? 'sad' : 'calm'} tears={t >= T(133)} lookX={t >= T(138) - 0.5 ? 1 : 0} />
      {t >= T(133) && <BigX x={540} y={560} size={70} appear={warn} />}
    </g>
  );
};

/* ---------- 10. No obedience in disobedience of Allah (68.5 - 72.8s) ---------- */

export const SceneNoObedience: React.FC = () => {
  const card = usePop(68.7, 15);
  const x = usePop(T(146));
  return (
    <g>
      <Garden dusk />
      <Rays x={540} y={420} r={900} op={0.12} />
      <Crescent x={540} y={420} r={100} />
      <OrnateCard x={540} y={920} w={940} h={470} appear={card} title="আনুগত্য" lines={["আল্লাহ তা'আলার অবাধ্যতায়", 'কারো আনুগত্য বৈধ নয়']} />
      <BigX x={860} y={650} size={80} appear={x} />
      <CharChild x={540} y={1470} scale={0.92} mood="calm" armL={8} armR={-8} />
    </g>
  );
};

/* ---------- 11. Example: mother asks to hurt father (72.8 - 83.9s) ---------- */

export const SceneExample: React.FC = () => {
  const t = useT();
  const no = usePop(77.1);
  const askBubble = usePop(T(151));
  const asking = t >= T(151) && t < 77;
  const displeased = t >= T(175);
  return (
    <g>
      <LivingRoom mood="calm" />
      <CharMother x={240} y={1460} scale={0.96} flip mood={displeased ? 'angry' : 'calm'} talk={asking} pointing={asking || displeased} shake={displeased ? 3 : 0} sweat={displeased} />
      <CharFather x={850} y={1460} scale={0.9} mood="sad" tears={t > 75} />
      <CharChild x={540} y={1460} scale={1.0} mood={t < 77 ? 'think' : 'calm'} shake={t >= 77 && t < 82 ? 11 : 0} lookX={t < 77 ? -0.8 : 0} />
      {asking && (
        <ThoughtBubble x={300} y={640} w={440} h={300} appear={askBubble}>
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={50} fill={C.coral}>
            কষ্ট দাও!
          </text>
        </ThoughtBubble>
      )}
      {t >= 77 && t < 82 && <BigX x={540} y={560} size={110} appear={no} />}
      {t >= 77 && t < 82 && <Pill x={540} y={780} text="রাজি নই" appear={no} />}
      {displeased && <StormCloud x={240} y={420} s={0.8} />}
    </g>
  );
};

/* ---------- 12. Even if displeased, do not listen (83.9 - 93.3s) ---------- */

export const SceneDisplease: React.FC = () => {
  const t = useT();
  const first = t < 89.5;
  const tick = usePop(first ? T(184) + 0.5 : T(192) + 0.6);
  return (
    <g>
      <LivingRoom mood="warm" />
      <CharMother x={230} y={1460} scale={0.94} mood={first ? 'angry' : 'calm'} talk={first && t < 86} armL={first ? 60 : 4} armR={first ? -60 : -4} shake={first ? 3 : 0} sweat={first} />
      <CharFather x={860} y={1460} scale={0.88} mood={first ? 'calm' : 'angry'} talk={!first && t < 93} armL={first ? 4 : 70} shake={first ? 0 : 3} sweat={!first} />
      <CharChild x={545} y={1460} scale={1.0} mood="calm" shake={0} armL={14} armR={-14} lookX={first ? -0.4 : 0.4} />
      <Tick x={545} y={560} size={90} appear={tick} />
      <Pill x={540} y={760} text={first ? 'মায়ের এ কথা শুনবে না' : 'পিতার এ কথা শুনবে না'} size={50} appear={tick} />
    </g>
  );
};

/* ---------- 13. Scholars: service -> mother, respect -> father (93.3 - 101.6s) ---------- */

const rot = (px: number, py: number, deg: number) => {
  const r = (deg * Math.PI) / 180;
  const dx = px - 540;
  const dy = py - 880;
  return {x: 540 + dx * Math.cos(r) - dy * Math.sin(r), y: 880 + dx * Math.sin(r) + dy * Math.cos(r)};
};

export const SceneScale: React.FC = () => {
  const toMother = useRamp(T(205), T(205) + 0.9);
  const toFather = useRamp(T(211) - 0.2, T(211) + 0.9);
  const tilt = -8 * toMother + 14 * toFather;
  const l = rot(150, 1186, tilt);
  const r = rot(930, 1186, tilt);
  const lab1 = usePop(T(205));
  const lab2 = usePop(T(211));
  const intro = usePop(T(199));
  return (
    <g>
      <Studio />
      <Pill x={540} y={360} text="ওলামায়ে কেরামের বিভাজন" size={56} appear={intro} />
      <Scale tilt={tilt} />
      <CharMother x={l.x} y={l.y} scale={0.36} mood="happy" />
      <CharFather x={r.x} y={r.y} scale={0.32} mood="happy" />
      <Pill x={250} y={620} text="খিদমত" size={66} appear={lab1} bg={C.leaf} />
      <Pill x={830} y={620} text="সম্মান" size={66} appear={lab2} bg={C.goldDeep} fg={C.night} />
    </g>
  );
};

/* ---------- 14. Father is mother's ruler and master (101.6 - 104.2s) ---------- */

export const SceneFatherRank: React.FC = () => {
  const frame = useCurrentFrame();
  const ban = usePop(T(217));
  return (
    <g>
      <Garden />
      <Rays x={540} y={900} r={900} op={0.14} />
      <g transform={`translate(0 ${Math.sin(frame / 14) * 6})`}>
        <path d="M-120 0 L-90 -80 L-40 -30 L0 -100 L40 -30 L90 -80 L120 0 Z" transform="translate(540 330)" fill={C.gold} stroke={C.goldDeep} strokeWidth={6} />
      </g>
      <CharFather x={600} y={1470} scale={1.0} mood="happy" armL={20} armR={-20} />
      <CharMother x={220} y={1470} scale={0.8} mood="happy" />
      <Pill x={540} y={560} text="পিতা: মায়ের শাসক ও মুনীব" size={56} appear={ban} />
    </g>
  );
};

/* ---------- 15. Durood (104.2 - 110.3s) ---------- */

export const SceneDurood: React.FC = () => {
  const frame = useCurrentFrame();
  const card = usePop(104.3, 15);
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={820} r={1100} op={0.12} />
      <g opacity={0.9}>
        <Crescent x={540} y={360} r={120} />
      </g>
      <OrnateCard x={540} y={920} w={960} h={640} appear={card} title="দুরূদ শরীফ" lines={['সল্লু আলাল হাবীব', "সল্লাল্লাহু তা'আলা আলা মুহাম্মদ", "সল্লাল্লাহু তা'আলা আলাইহি ওয়াসাল্লাম"]} />
      <Petals count={26} />
      {[160, 920].map((lx, i) => (
        <g key={lx} transform={`translate(${lx} ${1180 + Math.sin(frame / 20 + i) * 10})`}>
          <path d="M0 -110 V-60" stroke={C.gold} strokeWidth={5} />
          <path d="M-40 -60 H40 L52 40 Q0 70 -52 40 Z" fill={C.gold} stroke={C.goldDeep} strokeWidth={4} />
          <circle cx={0} cy={0} r={22} fill={C.ivory} opacity={0.8 + 0.2 * Math.sin(frame / 5)} />
        </g>
      ))}
    </g>
  );
};

/* ---------- 16. Outro song with family reunited (110.3 - 121.5s) ---------- */

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const singing = useSpeaking();
  const title = usePop(110.5);
  return (
    <g>
      <Garden dusk />
      <Rays x={820} y={420} r={1000} op={0.1} />
      <Petals count={20} />
      <g transform={`translate(0 ${(1 - title) * 40})`} opacity={title}>
        <text x={540} y={360} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={120} fill={C.ivory}>
          আসুন ইলম শিখি
        </text>
      </g>
      <CharMother x={260} y={1450} scale={0.92} mood="happy" talk={singing} armR={-30} />
      <CharFather x={820} y={1450} scale={0.86} mood="happy" talk={singing} armL={30} />
      <CharChild x={540} y={1450} scale={0.98} mood="happy" talk={singing} armL={44 + Math.sin(frame / 6) * 6} armR={-44 - Math.sin(frame / 6) * 6} />
      <FloatingHearts x={540} y={900} toX={260} count={4} />
      <FloatingHearts x={540} y={900} toX={820} count={4} />
    </g>
  );
};

/* ---------- 17. End card (121.5 - 135.9s) ---------- */

export const SceneEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useT();
  const a = usePop(122.4);
  const b = usePop(124.4);
  const c = usePop(126.4);
  const flower = usePop(121.7);
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={470} r={900} op={0.12} />
      <Petals count={16} color={C.gold} />
      <MadaniFlower x={540} y={380} s={1.6 * flower} spin={frame * 0.5} />
      <text x={540} y={650} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={124} fill={C.ivory}>
        মাদানী ফুল ২ডি
      </text>
      <Pill x={540} y={790} text="বাবা-মায়ের ঝগড়ায় পক্ষ নয়" size={52} appear={a} />
      <Pill x={540} y={915} text="দুজনকেই সম্মান করুন" size={52} appear={b} />
      <Pill x={540} y={1040} text="আল্লাহর অবাধ্যতায় আনুগত্য নয়" size={52} appear={c} />
      <CharHost x={230} y={1830} scale={0.72} mood="happy" wave={t < 130} />
      <CharChild x={850} y={1830} scale={0.8} mood="happy" armR={-150 + Math.sin(frame / 5) * 14} armL={10} />
    </g>
  );
};

/* ---------- unused import guards ---------- */
void Dome;
void Stars;
void interpolate;
