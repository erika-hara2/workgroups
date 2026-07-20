import { cva } from 'class-variance-authority';

// size-[1lh] はアイコンロード前後のレイアウトシフト対策
export const iconVariants = cva(
  'block size-[1lh] select-none overflow-hidden',
  {
    variants: {
      fill: {
        true: 'font-icon-fill',
        false: 'font-icon-outline',
      },
    },
  }
);
