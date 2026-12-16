import type { Meta, StoryObj } from "@storybook/react-vite";
import { PersonRow } from "./index";

const meta = {
  title: "Builder/PersonRow",
  component: PersonRow,
  decorators: [(Story) => <ul className="w-80"><Story /></ul>],
  args: { name: "Ana Ribeiro", description: "Analista de Marketing" },
} satisfies Meta<typeof PersonRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Foto de 32, nome, cargo e botão pequeno na cor do cliente (opção A). */
export const ComBotao: Story = { args: { actionLabel: "Parabenizar" } };

export const SemBotao: Story = {};

export const NomeLongo: Story = {
  args: { name: "Maria Fernanda de Albuquerque Montenegro", description: "Coordenadora de Relacionamento com Clientes", actionLabel: "Parabenizar" },
};
