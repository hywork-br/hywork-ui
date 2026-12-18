import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { AnswerOptions, type AnswerOptionsProps } from "./index";

const options = [
  { value: "a", label: "12h, no almoço" },
  { value: "b", label: "16h, com happy hour" },
  { value: "c", label: "18h, depois do expediente" },
];
const foto = "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=200&auto=format&fit=crop";

const meta = {
  title: "Builder/AnswerOptions",
  component: AnswerOptions,
  args: { options, "aria-label": "Horário", value: ["b"] },
  render: (args) => <Controlado {...args} />,
} satisfies Meta<typeof AnswerOptions>;
export default meta;
type Story = StoryObj<typeof meta>;

function Controlado(args: AnswerOptionsProps) {
  const [value, setValue] = React.useState(args.value ?? []);
  const toggle = (v: string) =>
    setValue((atual) => (args.type === "multiple" ? (atual.includes(v) ? atual.filter((x) => x !== v) : [...atual, v]) : [v]));
  return <AnswerOptions {...args} value={value} onToggle={toggle} />;
}

/** Escolha única: rádio, e a linha inteira marca. */
export const Unica: Story = {};

export const Multipla: Story = { args: { type: "multiple", value: ["a", "c"] } };

export const ComImagem: Story = {
  args: {
    options: options.map((o) => ({ ...o, imageUrl: foto, imageLabel: `Ampliar imagem: ${o.label}` })),
    onImageClick: () => undefined,
  },
};

export const Desabilitada: Story = { args: { disabled: true } };

/** Só desenho, para o construtor de páginas e a prévia do cadastro. */
export const Previa: Story = { args: { preview: true, value: [] } };
