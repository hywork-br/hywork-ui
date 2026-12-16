import type { BlockStandard } from "../standards";

export const teamListing: BlockStandard = {
  names: ["TeamListing"],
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
        angle: 0,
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
        opacity: 50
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
    headerSize: 20,
    subtitleColor: "#6b7280",
    searchBorderColor: "#e2e8f0",
    searchBackgroundColor: "#ffffff",
    cardBackgroundColor: "#ffffff",
    cardBorderColor: "#f1f5f9"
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
          angle: 0,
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
          opacity: 50
        }
      }
    ],
    "background.color": [
      "#ffffff"
    ],
    "background.gradient.angle": [
      0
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
      50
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
        right: 20,
        bottom: 24,
        left: 20
      }
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      20
    ],
    "padding.right": [
      20
    ],
    "padding.top": [
      24
    ],
    headerSize: [
      32
    ],
    subtitleColor: [
      "#6b7280"
    ],
    searchBorderColor: [
      "#d1d5db"
    ],
    searchBackgroundColor: [
      "#ffffff"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    cardBorderColor: [
      "#f3f4f6"
    ]
  },
};
