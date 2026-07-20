import UIPlugin from './library/component/src/tokens';

import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/**/*.{vue,js,ts,jsx,tsx,mdx}',
    './library/kintaiv2-component/src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  safelist: [
    'cursor-pointer',
    'cursor-default',
    'hover:bg-info-0',
    'bg-info-0',
    'flex',
    'items-center',
  ],
  plugins: [UIPlugin],
  theme: {
    extend: {
      boxShadow: {
        xl: '0px 0px 25px -10px rgba(0, 0, 0, 0.3)',
      },
      colors: {
        bg_blue: '#E4F1FD',
        bg_red: '#FFE6E2',
        border_blue: '#1069C1',
        border_red: '#FF5538',
        btn_yellow: '#FFE607',
        footer_link_blue: '#2202E6',
        link_blue: '#1069C1',
        login_gray: '#35351B',
        text_gray: '#0F0F01',
        top_gray: '#D2D2CC',
      },
      spacing: {
        15: '3.75rem',
      },
    },
  },
  variants: {
    extend: {},
  },
} satisfies Config;
