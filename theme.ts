import {loadFont as loadHind} from '@remotion/google-fonts/HindSiliguri';
import {loadFont as loadAmiri} from '@remotion/google-fonts/Amiri';
import {loadFont as loadTiro} from '@remotion/google-fonts/TiroBangla';

const hind = loadHind('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});
const tiro = loadTiro('normal', {weights: ['400'], subsets: ['bengali', 'latin']});

const amiri = loadAmiri('normal', {weights: ['400', '700'], subsets: ['arabic']});

export const FONT_ARABIC = `${amiri.fontFamily}, 'Noto Naskh Arabic', serif`;
export const FONT_BODY = `${hind.fontFamily}, 'Noto Sans Bengali', sans-serif`;
export const FONT_DISPLAY = `${tiro.fontFamily}, 'Noto Serif Bengali', serif`;

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const AUDIO_SECONDS = 135.81;
export const TOTAL_FRAMES = Math.ceil(AUDIO_SECONDS * FPS) + 1;

export const C = {
  night: '#08241E',
  deep: '#0E4D3A',
  leaf: '#1E8E5A',
  mint: '#CFEFD9',
  gold: '#F2B544',
  goldDeep: '#C98A1B',
  ivory: '#FFF6E0',
  coral: '#E4572E',
  rose: '#C94F7C',
  dusk: '#153B50',
  sky: '#7FC8E8',
  ink: '#10231D',
  white: '#FFFFFF',
  skinA: '#F1C27D',
  skinB: '#E0A370',
  skinC: '#C68642',
};

export const sec = (s: number) => Math.round(s * FPS);
