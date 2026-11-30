import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Purple/magenta trending identity for IPTV Trends TV.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f5f3ff',
        brand: { DEFAULT: '#7c3aed', light: '#c084fc', dark: '#5b21b6' },
        gold: { DEFAULT: '#a855f7', light: '#d8b4fe', pale: '#f3e8ff', dark: '#6d28d9' },
      },
      fontFamily: {
        display: ['Sora', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        body: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
