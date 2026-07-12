import type { ThemeId, TimerMode } from '@/types'

export interface ThemeDefinition {
  id: ThemeId
  label: string
  emoji: string
  description: string
  light: {
    bgFrom: string
    bgVia: string
    bgTo: string
    surface: string
    surfaceStrong: string
    text: string
    subtext: string
  }
  dark: {
    bgFrom: string
    bgVia: string
    bgTo: string
    surface: string
    surfaceStrong: string
    text: string
    subtext: string
  }
  decor: 'steam' | 'leaves' | 'books' | 'stars'
}

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  cafe: {
    id: 'cafe',
    label: 'Café',
    emoji: '☕',
    description: 'Warm cream & coffee tones',
    light: {
      bgFrom: '#FFF8F0',
      bgVia: '#FBEBDA',
      bgTo: '#F5E0C8',
      surface: 'rgba(255,255,255,0.6)',
      surfaceStrong: 'rgba(255,251,245,0.85)',
      text: '#5B4636',
      subtext: '#8B6B4F',
    },
    dark: {
      bgFrom: '#2B2018',
      bgVia: '#372A1E',
      bgTo: '#241B14',
      surface: 'rgba(255,244,230,0.06)',
      surfaceStrong: 'rgba(255,244,230,0.1)',
      text: '#F5E6D3',
      subtext: '#C9AF8E',
    },
    decor: 'steam',
  },
  garden: {
    id: 'garden',
    label: 'Garden',
    emoji: '🌱',
    description: 'Fresh, peaceful greens',
    light: {
      bgFrom: '#F3FAF0',
      bgVia: '#E4F3E0',
      bgTo: '#D4E9D0',
      surface: 'rgba(255,255,255,0.6)',
      surfaceStrong: 'rgba(250,255,248,0.85)',
      text: '#3E5641',
      subtext: '#6B8A6E',
    },
    dark: {
      bgFrom: '#152018',
      bgVia: '#1B291E',
      bgTo: '#101A13',
      surface: 'rgba(220,255,220,0.06)',
      surfaceStrong: 'rgba(220,255,220,0.1)',
      text: '#DCEFDC',
      subtext: '#9FC2A0',
    },
    decor: 'leaves',
  },
  library: {
    id: 'library',
    label: 'Library',
    emoji: '📚',
    description: 'Beige, brown, academic',
    light: {
      bgFrom: '#FAF4EA',
      bgVia: '#F0E4D0',
      bgTo: '#E3D2B4',
      surface: 'rgba(255,255,255,0.6)',
      surfaceStrong: 'rgba(253,248,240,0.85)',
      text: '#4A3B2A',
      subtext: '#7D6748',
    },
    dark: {
      bgFrom: '#241E14',
      bgVia: '#2E2618',
      bgTo: '#1C170F',
      surface: 'rgba(240,224,190,0.06)',
      surfaceStrong: 'rgba(240,224,190,0.1)',
      text: '#EDE1CB',
      subtext: '#BFA980',
    },
    decor: 'books',
  },
  night: {
    id: 'night',
    label: 'Night Study',
    emoji: '🌙',
    description: 'Navy & lavender coziness',
    light: {
      bgFrom: '#EFEAFB',
      bgVia: '#E2D9F5',
      bgTo: '#D2C4EC',
      surface: 'rgba(255,255,255,0.55)',
      surfaceStrong: 'rgba(250,248,255,0.85)',
      text: '#443A63',
      subtext: '#77699C',
    },
    dark: {
      bgFrom: '#1B1730',
      bgVia: '#241E42',
      bgTo: '#150F28',
      surface: 'rgba(220,210,255,0.07)',
      surfaceStrong: 'rgba(220,210,255,0.12)',
      text: '#E7E1FA',
      subtext: '#B3A5DE',
    },
    decor: 'stars',
  },
}

export interface ModePalette {
  label: string
  emoji: string
  accent: string
  accentSoft: string
  ringTrack: string
}

export const MODE_PALETTE: Record<TimerMode, ModePalette> = {
  focus: {
    label: 'Focus time',
    emoji: '🌸',
    accent: '#F07A9E',
    accentSoft: '#FFD6E0',
    ringTrack: 'rgba(240, 122, 158, 0.15)',
  },
  shortBreak: {
    label: 'Short break',
    emoji: '☕',
    accent: '#5A9FDE',
    accentSoft: '#CCE5FF',
    ringTrack: 'rgba(90, 159, 222, 0.15)',
  },
  longBreak: {
    label: 'Long break',
    emoji: '🌙',
    accent: '#9C6BC9',
    accentSoft: '#E5D4F0',
    ringTrack: 'rgba(156, 107, 201, 0.15)',
  },
}
