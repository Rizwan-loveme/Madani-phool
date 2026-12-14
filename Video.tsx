import React from 'react';
import {AbsoluteFill, Audio, Sequence} from 'remotion';
import audioFile from './dawateislami.m4a';
import {C, FPS, TOTAL_FRAMES} from './theme';
import {E, T} from './data';
import {EndFade, Hud, SceneShell, SceneStartProvider, Subtitles} from './Overlay';
import {
  SceneDisplease,
  SceneDoors,
  SceneDurood,
  SceneEnd,
  SceneExample,
  SceneFatherRank,
  SceneHaram,
  SceneHost,
  SceneIntro,
  SceneNoHarsh,
  SceneNoObedience,
  SceneNoSides,
  SceneNotAllowed,
  SceneOutro,
  SceneQuarrel,
  SceneScale,
  SceneScholar,
} from './Scenes';

type SceneDef = {at: number; Comp: React.FC; push?: number};

// Scene start times follow the silence-aligned word timings (dawateislami.json).
const SCENES: SceneDef[] = [
  {at: 0, Comp: SceneIntro},
  {at: T(12) - 0.15, Comp: SceneHost, push: 0.03},
  {at: T(45) - 0.15, Comp: SceneScholar},
  {at: T(59) - 0.15, Comp: SceneQuarrel, push: 0.06},
  {at: T(65) - 0.15, Comp: SceneNoSides},
  {at: T(78) - 0.15, Comp: SceneNoHarsh},
  {at: T(90) - 0.15, Comp: SceneHaram, push: 0.03},
  {at: T(110) - 0.15, Comp: SceneNotAllowed},
  {at: T(126) - 0.15, Comp: SceneDoors, push: 0.03},
  {at: T(142) - 0.15, Comp: SceneNoObedience},
  {at: T(150) - 0.15, Comp: SceneExample},
  {at: T(179) - 0.15, Comp: SceneDisplease},
  {at: T(199) - 0.15, Comp: SceneScale, push: 0.03},
  {at: T(217) - 0.15, Comp: SceneFatherRank, push: 0.06},
  {at: T(223) - 0.15, Comp: SceneDurood},
  {at: T(234) - 0.15, Comp: SceneOutro},
  {at: E(244) + 0.3, Comp: SceneEnd, push: 0.03},
];

const OVERLAP = 5; // frames of crossfade on each side of a cut

export const MadaniVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <Audio src={audioFile} />
      {SCENES.map(({at, Comp, push}, i) => {
        const start = Math.round(at * FPS);
        const end = i + 1 < SCENES.length ? Math.round(SCENES[i + 1].at * FPS) : TOTAL_FRAMES;
        const from = Math.max(0, start - (i === 0 ? 0 : OVERLAP));
        const duration = end + OVERLAP - from;
        return (
          <Sequence key={at} from={from} durationInFrames={duration} layout="none">
            <SceneStartProvider value={from}>
              <Sequence from={0} durationInFrames={duration}>
                <SceneShell duration={duration} push={push}>
                  <Comp />
                </SceneShell>
              </Sequence>
            </SceneStartProvider>
          </Sequence>
        );
      })}
      <Subtitles />
      <Hud />
      <EndFade />
    </AbsoluteFill>
  );
};
