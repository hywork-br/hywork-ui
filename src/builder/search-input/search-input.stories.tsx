import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { SearchInput } from "./index";

const meta = {
  title: "Builder/SearchInput",
  component: SearchInput,
  args: { value: "", onChange: () => undefined, placeholder: "Buscar documento" },
} satisfies Meta<typeof SearchInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Pílula com lupa e borda cinza (HCK-137, opção A). O botão de limpar aparece com texto. */
export const Padrao: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState("");
    return <SearchInput {...args} value={value} onChange={setValue} className="w-72" />;
  },
};

export const ComTexto: Story = { args: { value: "Política de férias", className: "w-72" } };

export const Desabilitado: Story = { args: { disabled: true, className: "w-72" } };
