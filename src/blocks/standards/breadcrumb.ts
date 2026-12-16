import type { BlockStandard } from "../standards";

export const breadcrumb: BlockStandard = {
  names: ["Breadcrumb"],
  props: {
    fontSize: 14,
    fontWeight: "semibold",
    textColor: "#94a3b8",
    activeColor: "#334155",
    hoverColor: "#334155",
    iconColor: "#64748b"
  },
  legacy: {
    fontSize: [
      14
    ],
    fontWeight: [
      "normal"
    ],
    textColor: [
      "#6b7280"
    ],
    activeColor: [
      "#1f272f"
    ],
    hoverColor: [
      "#3b82f6"
    ],
    iconColor: [
      "#6b7280"
    ]
  },
};
