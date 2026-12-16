import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MultiSelect } from "./index";

const options = ["Marketing", "Vendas", "Pessoas", "Tecnologia", "Financeiro"].map((label) => ({ label, value: label }));

const meta = {
  title: "Builder/MultiSelect",
  component: MultiSelect,
  args: { options, value: [], onChange: () => undefined, "aria-label": "Áreas" },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof MultiSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Escolhidas viram etiquetas cinza dentro do campo (opção A). */
export const Escolhidas: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(["Marketing", "Vendas"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
};

export const Vazio: Story = { args: { placeholder: "Selecione as áreas" } };

export const Desabilitado: Story = { args: { value: ["Pessoas"], disabled: true } };
