import type { BlockStandard } from "../standards";

export const formBuilder: BlockStandard = {
  names: ["FormBuilder"],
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
      color: "#e2e8f0",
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
        repeat: "no-repeat",
        customSize: "",
        customPosition: ""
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
            color: "#f3f4f6",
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
    inputStyle: {
      backgroundColor: "#ffffff",
      textColor: "#1a202c",
      borderColor: "#e2e8f0",
      borderRadius: 4,
      padding: 12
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
    "padding.top": [
      24
    ],
    "padding.right": [
      24
    ],
    "padding.bottom": [
      24
    ],
    "padding.left": [
      24
    ],
    border: [
      {
        width: 1,
        style: "solid",
        color: "#e2e8f0",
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
    "border.color": [
      "#e2e8f0"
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
          repeat: "no-repeat",
          customSize: "",
          customPosition: ""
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
              color: "#f3f4f6",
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
    inputStyle: [
      {
        backgroundColor: "#ffffff",
        textColor: "#1a202c",
        borderColor: "#e2e8f0",
        borderRadius: 6,
        padding: 12
      }
    ],
    "inputStyle.borderRadius": [
      6
    ]
  },
};
