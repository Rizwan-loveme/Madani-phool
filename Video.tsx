import React from 'react';
import {AbsoluteFill, Audio, Sequence} from 'remotion';
import audioFile from './dawateislami.m4a';
import {C, FPS, TOTAL_FRAMES} from './theme';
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

// Scene start times in seconds; each scene runs until the next one starts.
const SCENES: SceneDef[] = [
  {at: 0, Comp: SceneIntro},
  {at: 12.0, Comp: SceneHost, push: 0.03},
  {at: 26.0, Comp: SceneScholar},
  {at: 32.0, Comp: SceneQuarrel, push: 0.06},
  {at: 35.3, Comp: SceneNoSides},
  {at: 41.4, Comp: SceneNoHarsh},
  {at: 46.5, Comp: SceneHaram, push: 0.03},
  {at: 54.4, Comp: SceneNotAllowed},
  {at: 61.5, Comp: SceneDoors, push: 0.03},
  {at: 68.5, Comp: SceneNoObedience},
  {at: 72.8, Comp: SceneExample},
  {at: 83.9, Comp: SceneDisplease},
  {at: 93.3, Comp: SceneScale, push: 0.03},
  {at: 101.6, Comp: SceneFatherRank, push: 0.06},
  {at: 104.2, Comp: SceneDurood},
  {at: 110.3, Comp: SceneOutro},
  {at: 121.5, Comp: SceneEnd, push: 0.03},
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
