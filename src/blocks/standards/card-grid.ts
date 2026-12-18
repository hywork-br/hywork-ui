import type { BlockStandard } from "../standards";

export const cardGrid: BlockStandard = {
  names: ["CardGrid"],
  props: {
    cardStyle: {
      backgroundColor: "#ffffff",
      borderRadius: 16,
      padding: 16,
      shadow: "none",
      border: "1px solid #f3f4f6"
    },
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
            color: "#f7fafc",
            position: 0
          },
          {
            color: "#edf2f7",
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
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    sectionTitleSize: 20,
    sectionDescriptionSize: 14,
    sectionTitleColor: "#111827",
    sectionDescriptionColor: "#6b7280"
  },
  legacy: {
    cardStyle: [
      {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
        shadow: "none",
        border: "1px solid #f3f4f6"
      },
      {
        width: "auto",
        height: "auto",
        aspectRatio: "auto",
        maxWidth: "100%",
        minWidth: "0",
        maxHeight: "none",
        minHeight: "0",
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
        shadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
      },
      {
        width: "auto",
        height: "auto",
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
        shadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
      }
    ],
    "cardStyle.aspectRatio": [
      "auto"
    ],
    "cardStyle.backgroundColor": [
      "#ffffff"
    ],
    "cardStyle.border": [
      "1px solid #f3f4f6"
    ],
    "cardStyle.borderRadius": [
      12
    ],
    "cardStyle.height": [
      "auto"
    ],
    "cardStyle.maxHeight": [
      "none"
    ],
    "cardStyle.maxWidth": [
      "100%"
    ],
    "cardStyle.minHeight": [
      "0"
    ],
    "cardStyle.minWidth": [
      "0"
    ],
    "cardStyle.padding": [
      16
    ],
    "cardStyle.shadow": [
      "none",
      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
    ],
    "cardStyle.width": [
      "auto"
    ],
    background: [
      {
        type: "color",
        color: "#f7fafc",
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
              color: "#f7fafc",
              position: 0
            },
            {
              color: "#edf2f7",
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
      "#f7fafc"
    ],
    "background.gradient.angle": [
      90
    ],
    "background.gradient.colors": [
      [
        {
          color: "#f7fafc",
          position: 0
        },
        {
          color: "#edf2f7",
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
    padding: [
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      },
      {
        top: 0,
        right: 24,
        bottom: 0,
        left: 24
      },
      {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    ],
    "padding.bottom": [
      24,
      0,
      16
    ],
    "padding.left": [
      24,
      16
    ],
    "padding.right": [
      24,
      16
    ],
    "padding.top": [
      24,
      0,
      16
    ],
    sectionTitleSize: [
      32
    ],
    sectionDescriptionSize: [
      16
    ],
    sectionTitleColor: [
      "#111827"
    ],
    sectionDescriptionColor: [
      "#6b7280"
    ]
  },
};
