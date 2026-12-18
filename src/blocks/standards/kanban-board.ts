import { BRAND_COLOR } from "../brand";
import type { BlockStandard } from "../standards";

export const kanbanBoard: BlockStandard = {
  names: ["KanbanBoard"],
  props: {
    padding: {
      top: 24,
      right: 24,
      bottom: 24,
      left: 24
    },
    titleSize: 20,
    accentColor: BRAND_COLOR,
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
    }
  },
  legacy: {
    padding: [
      {
        top: 24,
        right: 24,
        bottom: 24,
        left: 24
      }
    ],
    titleSize: [
      28
    ],
    accentColor: [
      "#014973"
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
    "background.color": [
      "#ffffff"
    ]
  },
};
