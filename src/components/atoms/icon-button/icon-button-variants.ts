import { cva } from 'class-variance-authority';

export const iconButtonRootVariants = cva(
  'flex items-center justify-center shrink-0 relative rounded-action text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 overflow-visible',
  {
    variants: {
      size: {
        small: 'size-8 text-icon-5',
        normal: 'size-10 text-icon-6',
        large: 'size-12 text-icon-7',
      },
      severity: {
        primary: '',
        secondary: '',
        danger: '',
      },
      variant: {
        solid: 'border',
        outline: 'border',
        text: 'border border-transparent',
      },
    },
    compoundVariants: [
      // solid
      {
        variant: ['solid'],
        severity: ['primary'],
        class:
          'border-blue-600 bg-blue-500 text-white hover:border-blue-700 hover:bg-blue-600 active:border-blue-800 active:bg-blue-700 disabled:border-transparent disabled:bg-blue-200',
      },
      {
        variant: ['solid'],
        severity: ['secondary'],
        class:
          'border-gray-600 bg-gray-500 text-white hover:border-gray-700 hover:bg-gray-600 active:border-gray-800 active:bg-gray-700 disabled:border-transparent disabled:bg-gray-200',
      },
      {
        variant: ['solid'],
        severity: ['danger'],
        class:
          'border-red-600 bg-red-500 text-white hover:border-red-700 hover:bg-red-600 active:border-red-800 active:bg-red-700 disabled:border-transparent disabled:bg-red-200',
      },
      // outline
      {
        variant: ['outline'],
        severity: ['primary'],
        class:
          'border-blue-100 bg-white text-blue-500 hover:border-blue-200 hover:bg-blue-100 active:border-blue-300 active:bg-blue-200 disabled:border-blue-100 disabled:bg-white disabled:text-blue-200',
      },
      {
        variant: ['outline'],
        severity: ['secondary'],
        class:
          'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:bg-gray-100 active:border-gray-300 active:bg-gray-200 disabled:border-gray-100 disabled:bg-white disabled:text-gray-400',
      },
      {
        variant: ['outline'],
        severity: ['danger'],
        class:
          'border-red-100 bg-white text-red-600 hover:border-red-200 hover:bg-red-100 active:border-red-300 active:bg-red-200 disabled:border-red-100 disabled:bg-white disabled:text-red-200',
      },
      // text
      {
        variant: ['text'],
        severity: ['primary'],
        class:
          'bg-white text-blue-500 hover:bg-blue-100 active:bg-blue-200 disabled:bg-white disabled:text-blue-200',
      },
      {
        variant: ['text'],
        severity: ['secondary'],
        class:
          'bg-white text-gray-500 hover:bg-gray-100 active:bg-gray-200 disabled:bg-white disabled:text-gray-400',
      },
      {
        variant: ['text'],
        severity: ['danger'],
        class:
          'bg-white text-red-500 hover:bg-red-100 active:bg-red-200 disabled:bg-white disabled:text-red-200',
      },
    ],
  }
);