import { cva } from "class-variance-authority";

export const inputTextVariants = cva(
  "w-full rounded-md border font-sans outline-none focus-visible:outline-none focus-visible:ring focus-visible:ring-blue-600 focus-visible:ring-offset-1",
  {
    variants: {
      size: {
        small: "px-2.5 py-1 text-sm",
        normal: "px-3 py-2 text-base",
        large: "px-3.5 py-2.5 text-lg",
      },
      disabled: {
        true: "bg-white placeholder-gray-400",
        false: "text-gray-700 placeholder-gray-400",
      },
      invalid: {
        true: "",
        false: "",
      },
      leftIcon: {
        true: "",
        false: "",
      },
      rightIcon: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // invalid × disabled
      {
        invalid: false,
        disabled: false,
        class: "border-gray-300 hover:border-gray-400",
      },
      {
        invalid: true,
        disabled: false,
        class: "border-red-400 hover:border-red-600",
      },
      {
        invalid: false,
        disabled: true,
        class: "border-gray-200 text-gray-400",
      },
      {
        invalid: true,
        disabled: true,
        class: "border-red-200 text-gray-400",
      },

      // icon × size
      {
        leftIcon: true,
        size: "small",
        class: "pl-10",
      },
      {
        leftIcon: true,
        size: "normal",
        class: "pl-11",
      },
      {
        leftIcon: true,
        size: "large",
        class: "pl-12",
      },
      {
        rightIcon: true,
        size: "small",
        class: "pr-10",
      },
      {
        rightIcon: true,
        size: "normal",
        class: "pr-11",
      },
      {
        rightIcon: true,
        size: "large",
        class: "pr-12",
      },
    ],
  },
);

export const inputTextIconVariants = cva(
  "pointer-events-none absolute top-1/2 -translate-y-1/2",
  {
    variants: {
      size: {
        small: "text-sm",
        normal: "text-base",
        large: "text-lg",
      },
      disabled: {
        true: "text-gray-400",
        false: "text-gray-700",
      },
      leftIcon: {
        true: "",
        false: "",
      },
      rightIcon: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        leftIcon: true,
        size: "small",
        class: "left-2.5",
      },
      {
        leftIcon: true,
        size: "normal",
        class: "left-3",
      },
      {
        leftIcon: true,
        size: "large",
        class: "left-3.5",
      },
      {
        rightIcon: true,
        size: "small",
        class: "right-2.5",
      },
      {
        rightIcon: true,
        size: "normal",
        class: "right-3",
      },
      {
        rightIcon: true,
        size: "large",
        class: "right-3.5",
      },
    ],
  },
);