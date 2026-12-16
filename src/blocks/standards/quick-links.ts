import type { BlockStandard } from "../standards";

export const quickLinks: BlockStandard = {
  names: ["QuickLinks", "LinksRapidos"],
  props: {
    background: {
      type: "color",
      color: "#FFFFFF",
      image: {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      },
      gradient: {
        type: "linear",
        angle: 135,
        colors: [
          {
            color: "#FFFFFF",
            position: 0
          },
          {
            color: "#EEF2F7",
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
      color: "#E5E7EB",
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
    titleFontSize: 20
  },
  legacy: {
    background: [
      {
        type: "color",
        color: "#FFFFFF",
        image: {
          url: "",
          size: "cover",
          position: "center",
          repeat: "no-repeat"
        },
        gradient: {
          type: "linear",
          angle: 135,
          colors: [
            {
              color: "#FFFFFF",
              position: 0
            },
            {
              color: "#EEF2F7",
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
      "#FFFFFF"
    ],
    "background.gradient.angle": [
      135
    ],
    "background.gradient.colors": [
      [
        {
          color: "#FFFFFF",
          position: 0
        },
        {
          color: "#EEF2F7",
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
        width: 1,
        style: "solid",
        color: "#E5E7EB",
        radius: {
          topLeft: 12,
          topRight: 12,
          bottomRight: 12,
          bottomLeft: 12
        }
      }
    ],
    "border.color": [
      "#E5E7EB"
    ],
    "border.radius.bottomLeft": [
      12
    ],
    "border.radius.bottomRight": [
      12
    ],
    "border.radius.topLeft": [
      12
    ],
    "border.radius.topRight": [
      12
    ],
    "border.style": [
      "solid"
    ],
    "border.width": [
      1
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
    titleFontSize: [
      18
    ]
  },
};
