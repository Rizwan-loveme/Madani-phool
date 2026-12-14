import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_BODY, FONT_DISPLAY} from './theme';
import {CharChild} from './CharChild';
import {CharFather} from './CharFather';
import {CharMother} from './CharMother';
import {AngerBolt, LivingRoom, MadaniFlower, StormCloud} from './Props';

export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="thumbShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06231D" stopOpacity={0.92} />
            <stop offset="0.45" stopColor="#06231D" stopOpacity={0.35} />
            <stop offset="1" stopColor="#06231D" stopOpacity={0} />
          </linearGradient>
        </defs>
        <LivingRoom mood="storm" />
        <rect width={1080} height={1920} fill="url(#thumbShade)" />

        {/* title banner */}
        <g transform="translate(540 235)">
          <rect x={-480} y={-130} width={960} height={260} rx={64} fill={C.deep} stroke={C.gold} strokeWidth={10} />
          <rect x={-456} y={-106} width={912} height={212} rx={48} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 12" />
          <MadaniFlower x={-415} y={0} s={0.62} />
          <MadaniFlower x={415} y={0} s={0.62} />
          <text x={0} y={46} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={128} fill={C.ivory}>
            মাদানী ফুল ২ডি
          </text>
        </g>

        {/* topic */}
        <text x={540} y={560} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={104} fill={C.ivory} stroke={C.night} strokeWidth={14} paintOrder="stroke">
          পিতা-মাতার ঝগড়ায়
        </text>
        <text x={540} y={690} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={116} fill={C.gold} stroke={C.night} strokeWidth={14} paintOrder="stroke">
          সন্তানের করণীয় কী?
        </text>

        <StormCloud x={540} y={850} s={1.2} />
        <AngerBolt x={250} y={900} size={1.4} />
        <AngerBolt x={830} y={900} size={1.4} />

        <CharMother x={220} y={1760} scale={1.02} flip mood="angry" talk pointing />
        <CharFather x={860} y={1760} scale={0.96} mood="angry" talk armL={72} sweat />
        <CharChild x={540} y={1760} scale={1.2} mood="shock" armL={-40} armR={40} />

        <g transform="translate(540 1860)">
          <rect x={-360} y={-60} width={720} height={100} rx={50} fill={C.gold} stroke={C.goldDeep} strokeWidth={6} />
          <text x={0} y={20} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={64} fill={C.night}>
            আসুন ইলম শিখি
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
