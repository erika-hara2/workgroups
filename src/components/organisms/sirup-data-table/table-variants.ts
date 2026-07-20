import { cva } from "class-variance-authority";

export const tableCellVariants = cva(
  "border-b border-b-gray-300 bg-gray-50 px-2 py-1",
  {
    variants: {
      position: {
        header: "bg-gray-50",
        footer: "bg-white",
      },
      size: {
        small: "h-12",
        normal: "h-16",
        large: "h-20",
      },
    },
  }
);

export const tableBodyCellVariants = cva(
  "border-b border-b-gray-300 font-sans text-base text-gray-700",
  {
    variants: {
      paddingZero: {
        true: "p-0",
        false: "px-2 py-1",
      },
      size: {
        small: "h-12",
        normal: "h-16",
        large: "h-20",
      },
    },
  }
);

export const tableHeaderCellAlignmentVariants = cva(
  "flex items-center gap-2",
  {
    variants: {
      alignment: {
        between: "justify-between",
        center: "justify-center",
        end: "justify-end",
        start: "justify-start",
      },
    },
  }
);

export const tableFooterCellAlignmentVariants = cva(
  "flex items-center font-sans text-base text-gray-700",
  {
    variants: {
      alignment: {
        between: "justify-between",
        center: "justify-center",
        end: "justify-end",
        start: "justify-start",
      },
    },
  }
);