import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cake } from "lucide-react";

import { BlockEmpty, BlockError, BlockLoading } from "./index";

const meta: Meta = { title: "Core/BlockStates", tags: ["autodocs"] };
export default meta;
type Story = StoryObj;

export const Carregando: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 32 }}>
      <BlockLoading variant="list" />
      <BlockLoading variant="cards" />
      <BlockLoading variant="carousel" count={5} />
    </div>
  ),
};
export const SemItens: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <BlockEmpty icon={<Cake />} />
      <BlockEmpty icon={<Cake />} message="Nenhum aniversariante este mês." />
    </div>
  ),
};
export const Erro: Story = { render: () => <BlockError /> };
