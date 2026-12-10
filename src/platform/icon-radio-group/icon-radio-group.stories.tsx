import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Megaphone, Rocket, ShieldCheck, Star, Trophy, Heart } from "lucide-react";
import { IconRadioGroup } from "./index";

const options = [
  { value: "megaphone", label: "Megafone", icon: <Megaphone /> },
  { value: "star", label: "Estrela", icon: <Star /> },
  { value: "trophy", label: "Troféu", icon: <Trophy /> },
  { value: "heart", label: "Coração", icon: <Heart /> },
  { value: "rocket", label: "Foguete", icon: <Rocket /> },
  { value: "shield", label: "Escudo", icon: <ShieldCheck /> },
];

const meta = {
  title: "Platform/Padrões/IconRadioGroup",
  component: IconRadioGroup,
  args: { value: "megaphone", options, label: "Ícone", onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Escolha única só com ícones: radios com nome acessível e tooltip com o nome. Setas movem e marcam.",
      },
    },
  },
} satisfies Meta<typeof IconRadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

function Controlado(props: Partial<React.ComponentProps<typeof IconRadioGroup>>) {
  const [v, setV] = React.useState(meta.args.value);
  return <IconRadioGroup {...meta.args} {...props} value={v} onChange={setV} />;
}

export const Padrao: Story = { render: () => <Controlado /> };
export const SemSelecao: Story = { render: () => <Controlado value="" /> };
export const Desabilitado: Story = { render: () => <Controlado disabled /> };
