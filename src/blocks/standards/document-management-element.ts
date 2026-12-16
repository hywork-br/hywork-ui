import type { BlockStandard } from "../standards";

export const documentManagementElement: BlockStandard = {
  names: ["DocumentManagement", "DocumentsAndAcceptances", "DocumentosAceites", "DocumentManagementElement", "documentmanagement", "documentsandacceptances", "documentosaceites", "documentosaceite", "gestaodedocumentoseaceites", "gestodedocumentoseaceites"],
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
            color: "#f8fafc",
            position: 100
          }
        ]
      },
      overlay: {
        enabled: false,
        color: "#000000",
        opacity: 0
      }
    }
  },
  legacy: {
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
    border: [
      {
        width: 0,
        style: "solid",
        color: "#e5e7eb",
        radius: {
          topLeft: 12,
          topRight: 12,
          bottomRight: 12,
          bottomLeft: 12
        }
      }
    ],
    "border.width": [
      0
    ],
    "border.color": [
      "#e5e7eb"
    ],
    "border.radius.topLeft": [
      12
    ],
    "border.radius.topRight": [
      12
    ],
    "border.radius.bottomRight": [
      12
    ],
    "border.radius.bottomLeft": [
      12
    ],
    "background.color": [
      "#ffffff"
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
              color: "#f8fafc",
              position: 100
            }
          ]
        },
        overlay: {
          enabled: false,
          color: "#000000",
          opacity: 0
        }
      }
    ]
  },
};
