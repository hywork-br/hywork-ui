import type { BlockStandard } from "../standards";

export const birthdayCarousel: BlockStandard = {
  names: ["BirthdayCarousel"],
  props: {
    headerSize: 20,
    headerColor: "#111827",
    textColor: "#374151",
    backgroundColor: "#ffffff",
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    showArrows: true,
    showDots: true,
    cardWidth: 240,
    avatarSize: 108,
    cardSurfaceColor: "#ffffff",
    cardBorder: {
      width: 1,
      style: "solid",
      color: "#edf1f5",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    nameSize: 16,
    fontSize: 16,
    buttonColor: "#ffffff",
    buttonTextColor: "#1a1a1a"
  },
  // Sem valor no padrão: a faixa colorida e o confete só aparecem no card vertical quando alguém os escolheu.
  legacy: {
    cardBackgroundColor: [
      "#ec4899"
    ],
    showConfetti: [
      true
    ],
    headerSize: [
      16,
      32
    ],
    headerColor: [
      "#1f2937"
    ],
    textColor: [
      "#374151"
    ],
    backgroundColor: [
      "#ffffff",
      "#f9f9f9"
    ],
    padding: [
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ],
    "padding.top": [
      16
    ],
    "padding.right": [
      16
    ],
    "padding.bottom": [
      16
    ],
    "padding.left": [
      16
    ],
    showArrows: [
      true
    ],
    showDots: [
      true
    ],
    cardWidth: [
      240,
      300
    ],
    avatarSize: [
      80
    ],
    cardSurfaceColor: [
      "#ffffff"
    ],
    cardBorder: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 16,
          topRight: 16,
          bottomRight: 16,
          bottomLeft: 16
        }
      }
    ],
    "cardBorder.width": [
      0
    ],
    "cardBorder.style": [
      "solid"
    ],
    "cardBorder.color": [
      "#e5e7eb"
    ],
    "cardBorder.radius.topLeft": [
      16
    ],
    "cardBorder.radius.topRight": [
      16
    ],
    "cardBorder.radius.bottomRight": [
      16
    ],
    "cardBorder.radius.bottomLeft": [
      16
    ],
    nameSize: [
      15
    ],
    fontSize: [
      13
    ],
    buttonColor: [
      "#ec4899",
      "#d345f8"
    ],
    buttonTextColor: [
      "#ffffff"
    ]
  },
  pairs: [["buttonColor", "buttonTextColor"]],
};
