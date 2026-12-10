import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Building2, Users } from "lucide-react";
import { Button } from "../../core/button";
import { TreeSelect, type TreeSelectNode } from "./index";

const nodes: TreeSelectNode[] = [
  {
    id: "hywork", label: "Hywork", icon: <Building2 className="h-4 w-4" />, meta: "120 pessoas",
    children: [
      { id: "cs", label: "CS", meta: "18 pessoas" },
      {
        id: "produto", label: "Produto", meta: "26 pessoas",
        children: [
          { id: "eng", label: "Engenharia", icon: <Users className="h-4 w-4" />, meta: "17 pessoas" },
          { id: "delivery", label: "Delivery", icon: <Users className="h-4 w-4" />, meta: "9 pessoas" },
        ],
      },
      { id: "revenue", label: "Revenue", meta: "22 pessoas" },
    ],
  },
];

const meta = {
  title: "Platform/Padrões/TreeSelect",
  component: TreeSelect,
  args: { nodes, selected: [], onChange: () => {}, searchPlaceholder: "Pesquisar time, departamento ou filial" },
  parameters: {
    docs: {
      description: {
        component:
          "Seletor em árvore com caixas de marcar. Marcar um nó marca os filhos; desmarcar um filho tira só ele e o " +
          "pai fica indeterminado; o pai vira marcado quando todos os filhos estão. Busca embutida (mostra o caminho " +
          "até quem casa), setas para abrir e fechar e rodapé configurável. `selected` traz os ids marcados, pais inclusive.",
      },
    },
  },
} satisfies Meta<typeof TreeSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

function Controlado(props: Partial<React.ComponentProps<typeof TreeSelect>>) {
  const [sel, setSel] = React.useState<string[]>(props.selected ?? []);
  return (
    <div className="w-[480px]">
      <TreeSelect {...meta.args} {...props} selected={sel} onChange={setSel} />
    </div>
  );
}

export const Vazio: Story = { render: () => <Controlado /> };
export const ComRodape: Story = {
  render: () => (
    <Controlado
      selected={["delivery"]}
      footer={(s) => (
        <div className="flex items-center justify-between">
          <span className="text-sm">{s.length} selecionado(s)</span>
          <Button size="sm">Adicionar ao grupo</Button>
        </div>
      )}
    />
  ),
};
export const PaiMarcado: Story = { render: () => <Controlado selected={["produto", "eng", "delivery"]} /> };
export const SemResultado: Story = { render: () => <Controlado emptyMessage="Nada encontrado." nodes={[]} /> };
