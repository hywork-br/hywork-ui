import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const cardCarousel: BlockStandard = {
  names: ["CardCarousel"],
  props: {
    background: {
      type: "color",
      color: "#ffffff",
      image: {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      },
      gradient: {
        type: "linear",
        angle: 90,
        colors: [
          {
            color: "#ffffff",
            position: 0
          },
          {
            color: "#f9fafb",
            position: 100
          }
        ]
      },
      overlay: {
        enabled: false,
        color: "#000000",
        opacity: 0.5
      }
    },
    border: {
      width: 0,
      style: "solid",
      color: "#e5e7eb",
      radius: {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    },
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleSize: 20,
    subtitleSize: 14,
    cardRadius: 16,
    cardShadow: "sm",
    dotActiveColor: BRAND_COLOR,
    defaultButtonColor: BRAND_COLOR
  },
  legacy: {
    background: [
      {
        type: "color",
        color: "#ffffff",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat"
        },
        gradient: {
          type: "linear",
          angle: 90,
          colors: [
            {
              color: "#ffffff",
              position: 0
            },
            {
              color: "#f9fafb",
              position: 100
            }
          ]
        },
        overlay: {
          enabled: false,
          color: "#000000",
          opacity: 0.5
        }
      }
    ],
    "background.color": [
      "#ffffff"
    ],
    "background.gradient.angle": [
      90
    ],
    "background.gradient.colors": [
      [
        {
          color: "#ffffff",
          position: 0
        },
        {
          color: "#f9fafb",
          position: 100
        }
      ]
    ],
    "background.gradient.type": [
      "linear"
    ],
    "background.image.position": [
      "center"
    ],
    "background.image.repeat": [
      "no-repeat"
    ],
    "background.image.size": [
      "cover"
    ],
    "background.image.url": [
      ""
    ],
    "background.overlay.color": [
      "#000000"
    ],
    "background.overlay.enabled": [
      false
    ],
    "background.overlay.opacity": [
      0.5
    ],
    "background.type": [
      "color"
    ],
    border: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 8,
          topRight: 8,
          bottomRight: 8,
          bottomLeft: 8
        }
      }
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.bottomLeft": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      0
    ],
    padding: [
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      24
    ],
    "padding.right": [
      24
    ],
    "padding.top": [
      24
    ],
    titleSize: [
      28
    ],
    subtitleSize: [
      16
    ],
    cardRadius: [
      8
    ],
    cardShadow: [
      "md"
    ],
    dotActiveColor: [
      "#3b82f6"
    ],
    defaultButtonColor: [
      "#3b82f6"
    ]
  },
};
