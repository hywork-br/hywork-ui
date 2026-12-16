import type { BlockStandard } from "../standards";

export const moodMeter: BlockStandard = {
  names: ["MoodMeter"],
  props: {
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
    headerSize: 20
  },
  legacy: {
    border: [
      {
        width: 1,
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
    "border.width": [
      1
    ],
    "border.style": [
      "solid"
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius": [
      {
        topLeft: 8,
        topRight: 8,
        bottomRight: 8,
        bottomLeft: 8
      }
    ],
    "border.radius.topLeft": [
      8
    ],
    "border.radius.topRight": [
      8
    ],
    "border.radius.bottomRight": [
      8
    ],
    "border.radius.bottomLeft": [
      8
    ],
    padding: [
      {
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }
    ],
    "padding.top": [
      20
    ],
    "padding.right": [
      20
    ],
    "padding.bottom": [
      20
    ],
    "padding.left": [
      20
    ],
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
    "background.type": [
      "color"
    ],
    "background.color": [
      "#ffffff"
    ],
    "background.image": [
      {
        url: "",
        size: "cover",
        position: "center",
        repeat: "no-repeat"
      }
    ],
    "background.image.url": [
      ""
    ],
    "background.image.size": [
      "cover"
    ],
    "background.image.position": [
      "center"
    ],
    "background.image.repeat": [
      "no-repeat"
    ],
    "background.gradient": [
      {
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
      }
    ],
    "background.gradient.type": [
      "linear"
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
    "background.overlay": [
      {
        enabled: false,
        color: "#000000",
        opacity: 0.5
      }
    ],
    "background.overlay.enabled": [
      false
    ],
    "background.overlay.color": [
      "#000000"
    ],
    "background.overlay.opacity": [
      0.5
    ],
    headerSize: [
      32
    ]
  },
};
