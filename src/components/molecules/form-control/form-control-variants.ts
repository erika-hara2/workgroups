import { cva } from "class-variance-authority";

export const formControlBodyVariants = cva(
  "grid auto-cols-max grid-flow-col items-start gap-2",
  {
    variants: {
      size: {
        full: "grid-cols-1",
        "3xs": "grid-cols-[minmax(0,5rem)]",
        "2xs": "grid-cols-[minmax(0,7.5rem)]",
        xs: "grid-cols-[minmax(0,10rem)]",
        sm: "grid-cols-[minmax(0,15rem)]",
        md: "grid-cols-[minmax(0,20rem)]",
        lg: "grid-cols-[minmax(0,25rem)]",
        xl: "grid-cols-[minmax(0,30rem)]",
      },
    },
  }
);