import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download, Plus, X } from "lucide-react";
import { Button } from "./index";

const meta = {
  title: "Builder/Button",
  component: Button,
  args: { children: "Novo documento" },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Ação principal: cantos arredondados (HCK-137, opção C), na cor da marca. */
export const Principal: Story = {
  render: (args) => (
    <Button {...args}>
      <Plus className="mr-2 h-4 w-4" />
      Novo documento
    </Button>
  ),
};

/** Secundário: contorno com cantos arredondados (12px), em negrito (opção C). */
export const Secundario: Story = {
  render: () => (
    <Button variant="outline">
      <Download className="mr-2 h-4 w-4" />
      Baixar imagem
    </Button>
  ),
};

/** Só ícone: sem fundo, 32px (opção A). O nome acessível é obrigatório. */
export const Icone: Story = {
  render: () => (
    <Button variant="ghost" size="icon" aria-label="Fechar">
      <X className="h-4 w-4" />
    </Button>
  ),
};

/** Link de ação: texto na cor do cliente, sem seta (padrão do design system). */
export const Link: Story = { render: () => <Button variant="link">Ver todos</Button> };

/** Todas as variantes, no raio do portal. */
export const Variantes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Padrão</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Excluir</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Desabilitado</Button>
    </div>
  ),
};
