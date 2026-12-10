import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColorPicker } from "./index";

const swatches = [
  { value: "#e0207a", label: "Rosa" },
  { value: "#e07524", label: "Laranja" },
  { value: "#2b6fe0", label: "Azul" },
  { value: "#17855b", label: "Verde" },
  { value: "#8b22d4", label: "Roxo" },
  { value: "#c81e1e", label: "Vermelho" },
  { value: "#10253a", label: "Azul-marinho" },
  { value: "#d19a0e", label: "Dourado" },
];

const meta = {
  title: "Platform/Padrões/ColorPicker",
  component: ColorPicker,
  args: { value: "#e0207a", swatches, label: "Cor da moldura", onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Escolha de cor: paleta de amostras (radios redondos, a escolhida com anel) e campo hexadecimal com prévia. " +
          "O campo aceita com ou sem `#`, normaliza para `#rrggbb` minúsculo e só chama `onChange` com valor válido; " +
          "hex inválido mostra erro. A paleta é da tela, o componente não a conhece.",
      },
    },
  },
} satisfies Meta<typeof ColorPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

function Controlado(props: Partial<React.ComponentProps<typeof ColorPicker>>) {
  const [v, setV] = React.useState(props.value ?? "#e0207a");
  return (
    <div className="w-[420px]">
      <ColorPicker {...meta.args} {...props} value={v} onChange={setV} />
    </div>
  );
}

export const AmostraSelecionada: Story = { render: () => <Controlado /> };
export const CorPersonalizada: Story = { render: () => <Controlado value="#336699" /> };
export const Desabilitado: Story = { render: () => <Controlado disabled /> };
export const ComErro: Story = { render: () => <Controlado error="Escolha uma cor." /> };
