import { cva } from "class-variance-authority";

export const dividerRootVariants = cva(
  "relative flex before:absolute before:block",
  {
    variants: {
      layout: {
        horizontal:
          "w-full items-center m-0 p-0 before:left-0 before:top-1/2 before:w-full before:border-t",
        vertical:
          "h-auto min-h-[1em] w-px justify-center m-0 p-0 self-stretch before:left-1/2 before:top-0 before:h-full before:border-l",
      },
      type: {
        solid: "before:border-solid",
        dashed: "before:border-dashed",
      },
      emphasis: {
        low: "before:border-gray-200",
        middle: "before:border-gray-300",
        high: "before:border-gray-400",
      },
    },
  }
);