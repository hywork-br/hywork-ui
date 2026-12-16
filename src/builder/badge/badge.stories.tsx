import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./index";

const meta = {
  title: "Builder/Badge",
  component: Badge,
  args: { children: "Pendente" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Indicador de status: pílula em tom suave por estado (opção B). */
export const Status: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="attention">Pendente</Badge>
      <Badge variant="informative">Em andamento</Badge>
      <Badge variant="positive">Concluído</Badge>
      <Badge variant="negative">Rejeitado</Badge>
      <Badge variant="neutral">Rascunho</Badge>
    </div>
  ),
};

/**
 * Etiqueta de categoria: `color` é a cor cadastrada pelo cliente. O fundo é a
 * cor a 15% e o texto é a mesma cor, escurecida até 4,5:1. Sem `color`, vira a
 * pílula cinza neutra.
 */
export const Categoria: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge color="#2563eb">Comunicação</Badge>
      <Badge color="#f59e0b">Eventos</Badge>
      <Badge color="#10b981">Benefícios</Badge>
      <Badge color="#ec4899">Cultura</Badge>
      <Badge color="#facc15">Cor muito clara</Badge>
      <Badge variant="neutral">Sem cor</Badge>
    </div>
  ),
};
