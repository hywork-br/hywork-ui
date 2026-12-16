import type { BlockStandard } from "../standards";

export const accordionComponent: BlockStandard = {
  names: ["AccordionComponent"],
  props: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f2f5f8",
    backgroundColor: "#ffffff",
    titleColor: "#1a1a1a",
    titleSize: 14,
    titleWeight: "semibold",
    titlePadding: 16,
    contentPadding: 12,
    contentSize: 14,
    textColor: "#666666",
    activeColor: "#f9fbfa",
    hoverColor: "#f8faf9",
    layout: "default",
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  },
  legacy: {
    borderRadius: [
      8
    ],
    borderWidth: [
      1
    ],
    borderColor: [
      "#e5e7eb"
    ],
    backgroundColor: [
      "#ffffff"
    ],
    titleColor: [
      "#111827"
    ],
    titleSize: [
      16
    ],
    titleWeight: [
      "medium"
    ],
    titlePadding: [
      16
    ],
    contentPadding: [
      16
    ],
    contentSize: [
      14
    ],
    textColor: [
      "#374151"
    ],
    activeColor: [
      "#f3f4f6"
    ],
    hoverColor: [
      "#f9fafb"
    ],
    layout: [
      "default"
    ],
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ]
  },
};
