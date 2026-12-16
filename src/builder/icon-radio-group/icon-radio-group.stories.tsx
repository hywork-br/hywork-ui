import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { LayoutGrid, List } from "lucide-react";
import { IconRadioGroup } from "./index";

const meta = { title: "Builder/IconRadioGroup", component: IconRadioGroup } satisfies Meta<typeof IconRadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: "grade", label: "Grade", icon: <LayoutGrid /> },
  { value: "lista", label: "Lista", icon: <List /> },
];

/** Trilho cinza só com ícones (HCK-137, opção B). */
export const Padrao: Story = {
  args: { value: "grade", onChange: () => undefined, options },
  render: function Render(args) {
    const [value, setValue] = React.useState("grade");
    return <IconRadioGroup {...args} value={value} onChange={setValue} />;
  },
};

export const Desabilitado: Story = { args: { value: "lista", onChange: () => undefined, options, disabled: true } };
