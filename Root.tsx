import React from 'react';
import {Composition, Still} from 'remotion';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './theme';
import {MadaniVideo} from './Video';
import {Thumbnail} from './Thumbnail';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MadaniFul2D"
        component={MadaniVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Still id="Thumbnail" component={Thumbnail} width={WIDTH} height={HEIGHT} />
    </>
  );
};
