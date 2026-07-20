import { cva } from "class-variance-authority";

export const buttonRootVariants = cva(
  "relative inline-flex place-items-center rounded-md text-center align-bottom font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1",
  {
    variants: {
      size: {
        small: "gap-2 px-2.5 py-1 text-sm",
        normal: "gap-2 px-3 py-2 text-base",
        large: "gap-2 px-3.5 py-2.5 text-lg",
      },
      severity: {
        primary: "",
        secondary: "",
        tertiary: "",
        danger: "",
        none: "",
      },
      variant: {
        solid: "border",
        outline: "border",
        text: "border border-transparent",
      },
    },
    compoundVariants: [
      // solid
      {
        variant: ["solid"],
        severity: ["primary"],
        class:
          "border-yellow-400 bg-yellow-300 text-gray-700 hover:border-yellow-500 hover:bg-yellow-400 active:border-yellow-600 active:bg-yellow-500 disabled:border-transparent disabled:bg-yellow-100",
      },
      {
        variant: ["solid"],
        severity: ["secondary"],
        class:
          "border-gray-600 bg-gray-500 text-white hover:border-gray-700 hover:bg-gray-600 active:border-gray-800 active:bg-gray-700 disabled:border-transparent disabled:bg-gray-200",
      },
      {
        variant: ["solid"],
        severity: ["tertiary"],
        class:
          "border-blue-600 bg-blue-500 text-white hover:border-blue-700 hover:bg-blue-600 active:border-blue-800 active:bg-blue-700 disabled:border-transparent disabled:bg-blue-200",
      },
      {
        variant: ["solid"],
        severity: ["danger"],
        class:
          "border-red-600 bg-red-500 text-white hover:border-red-700 hover:bg-red-600 active:border-red-800 active:bg-red-700 disabled:border-transparent disabled:bg-red-200",
      },

      // outline
      {
        variant: ["outline"],
        severity: ["primary"],
        class:
          "border-yellow-200 bg-white text-yellow-500 hover:border-yellow-300 hover:bg-yellow-100 active:border-yellow-400 active:bg-yellow-200 disabled:border-yellow-200 disabled:bg-white disabled:text-yellow-300",
      },
      {
        variant: ["outline"],
        severity: ["secondary"],
        class:
          "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-100 active:border-gray-400 active:bg-gray-200 disabled:border-gray-200 disabled:bg-white disabled:text-gray-400",
      },
      {
        variant: ["outline"],
        severity: ["tertiary"],
        class:
          "border-blue-200 bg-white text-blue-500 hover:border-blue-300 hover:bg-blue-100 active:border-blue-400 active:bg-blue-200 disabled:border-blue-200 disabled:bg-white disabled:text-gray-400",
      },
      {
        variant: ["outline"],
        severity: ["danger"],
        class:
          "border-red-200 bg-white text-red-500 hover:border-red-300 hover:bg-red-100 active:border-red-400 active:bg-red-200 disabled:border-red-200 disabled:bg-white disabled:text-red-300",
      },

      // text
      {
        variant: ["text"],
        severity: ["primary"],
        class:
          "text-yellow-500 hover:bg-yellow-100 active:bg-yellow-200 disabled:bg-transparent disabled:text-yellow-300",
      },
      {
        variant: ["text"],
        severity: ["secondary"],
        class:
          "text-gray-700 hover:bg-gray-100 active:bg-gray-200 disabled:bg-transparent disabled:text-gray-400",
      },
      {
        variant: ["text"],
        severity: ["tertiary"],
        class:
          "text-blue-500 hover:bg-blue-100 active:bg-blue-200 disabled:bg-transparent disabled:text-gray-400",
      },
      {
        variant: ["text"],
        severity: ["danger"],
        class:
          "text-red-500 hover:bg-red-100 active:bg-red-200 disabled:bg-transparent disabled:text-red-300",
      },
    ],
  }
);

export const buttonLabelVariants = cva("flex-1", {
  variants: {
    loading: {
      true: "opacity-0",
    },
  },
});

export const buttonLoadingIconVariants = cva(
  "pointer-events-none absolute inset-0 m-auto",
  {
    variants: {
      size: {
        small: "h-5 w-5",
        normal: "h-6 w-6",
        large: "h-7 w-7",
      },
    },
  }
);

export const buttonIconVariants = cva("", {
  variants: {
    size: {
      small: "text-sm",
      normal: "text-base",
      large: "text-lg",
    },
    loading: {
      true: "opacity-0",
    },
  },
});