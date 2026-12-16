import type { BlockStandard } from "../standards";

export const recognitionsElement: BlockStandard = {
  names: ["RecognitionsElement", "reconhecimentos", "recognitions"],
  props: {
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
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
    headerSize: 20,
    headerColor: "#111827",
    cardBackgroundColor: "#ffffff",
    cardBorderColor: "#f3f4f6",
    cardBorderWidth: 1,
    cardBorderRadius: 6,
    cardShadow: true,
    carouselShowArrows: true,
    carouselShowDots: true
  },
  legacy: {
    padding: [
      {
        top: 0,
        right: 20,
        bottom: 0,
        left: 20
      }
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
    headerSize: [
      32
    ],
    headerColor: [
      "#111827"
    ],
    cardBackgroundColor: [
      "#ffffff"
    ],
    cardBorderColor: [
      "#D8E0EA"
    ],
    cardBorderWidth: [
      1
    ],
    cardBorderRadius: [
      24
    ],
    cardShadow: [
      true
    ],
    carouselShowArrows: [
      true
    ],
    carouselShowDots: [
      true
    ]
  },
};
