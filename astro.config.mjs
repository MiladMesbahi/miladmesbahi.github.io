import { defineConfig, fontProviders } from 'astro/config';

const plexSans = { provider: fontProviders.fontsource(), name: 'IBM Plex Sans', cssVariable: '--font-sans' };
const plexMono = { provider: fontProviders.fontsource(), name: 'IBM Plex Mono', cssVariable: '--font-mono' };

export default defineConfig({
  site: 'https://miladmesbahi.github.io',

  // Downloaded at build time and served from this site.
  fonts: [
    { ...plexSans, weights: [400, 500, 600], styles: ['normal'], subsets: ['latin'] },
    { ...plexSans, weights: [400], styles: ['italic'], subsets: ['latin'] },
    { ...plexMono, weights: [400, 500], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
  ],

  // URLs from the old Jekyll site, so existing links keep working.
  redirects: {
    '/about': '/',
    '/cv': '/files/Milad_Mesbahi_CV.pdf',
    '/resume': '/files/Milad_Mesbahi_CV.pdf',
    '/publications': '/research/',
    '/publication/2025-10-03-2D-MARL': '/research/douro-plume/',
    '/portfolio': '/projects/',
    '/portfolio/robotics': '/projects/',
    '/portfolio/research': '/research/',
    '/portfolio/internships': '/projects/',
    '/portfolio/engineering': '/projects/',
    '/portfolio/portfolio-1': '/projects/vio-quadrotor/',
    '/portfolio/portfolio-2': '/projects/pick-and-place/',
    '/portfolio/portfolio-3': '/projects/autonomous-rovers/',
    '/portfolio/portfolio-4': '/projects/chainmail-damping/',
    '/portfolio/portfolio-5': '/projects/combat-robot/',
    '/portfolio/portfolio-6': '/projects/', // MEMS micro-mirror, hidden (draft)
    '/portfolio/portfolio-7': '/research/string-mass-exchangers/',
    '/portfolio/portfolio-8': '/projects/robotic-arm-design/',
    '/portfolio/portfolio-9': '/projects/', // active suspension, hidden (draft)
    '/portfolio/portfolio-10': '/projects/', // guitar tuner, hidden (draft)
    '/portfolio/portfolio-11': '/projects/', // machining, hidden (draft)
    '/portfolio/portfolio-12': '/projects/', // BOWL, hidden (draft)
    '/portfolio/portfolio-13': '/research/douro-plume/',
    '/portfolio/portfolio-14': '/projects/electromechanical-actuator/',
    '/portfolio/portfolio-15': '/projects/rl-drone-racing/',
    '/portfolio/portfolio-16': '/projects/', // safe set learning, hidden (draft)
  },
});
