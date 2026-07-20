import { cva } from 'class-variance-authority';

export const cardHeadingVariants = cva(
  'flex items-center justify-between px-4',
  {
    variants: {
      size: {
        small: 'py-3',
        normal: 'py-5',
      },
    },
  }
);

export const cardBodyVariants = cva('', {
  variants: {
    size: {
      small: '',
      normal: '',
    },
    bodyPaddingNone: {
      true: '',
      false: 'px-4',
    },
  },
  compoundVariants: [
    {
      size: 'small',
      bodyPaddingNone: false,
      class: 'py-3',
    },
    {
      size: 'normal',
      bodyPaddingNone: false,
      class: 'py-5',
    },
  ],
});

export const cardFooterVariants = cva('px-4', {
  variants: {
    size: {
      small: 'py-3',
      normal: 'py-5',
    },
  },
});
