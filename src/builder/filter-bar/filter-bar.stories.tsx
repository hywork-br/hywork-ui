import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { FilterBar } from "./index";

const meta = { title: "Builder/FilterBar", component: FilterBar } satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

const documentos = [
  { value: "todos", label: "Todos os documentos" },
  { value: "politica", label: "Políticas" },
  { value: "contrato", label: "Contratos" },
];
const pessoas = [
  { value: "todas", label: "Todas as pessoas" },
  { value: "ana", label: "Ana Ribeiro" },
];

/** Caixa cinza com o nome em cima de cada campo (HCK-137, opção E). "Limpar" aparece com filtro ativo. */
export const Padrao: Story = {
  args: { onClear: () => undefined },
  render: function Render() {
    const [busca, setBusca] = React.useState("");
    const [documento, setDocumento] = React.useState("todos");
    const [pessoa, setPessoa] = React.useState("todas");
    return (
      <FilterBar
        onClear={() => {
          setBusca("");
          setDocumento("todos");
          setPessoa("todas");
        }}
      >
        <FilterBar.Search value={busca} onChange={setBusca} placeholder="Buscar documento" />
        <FilterBar.Select label="Nome do documento" value={documento} onChange={setDocumento} options={documentos} />
        <FilterBar.Select label="Pessoa" value={pessoa} onChange={setPessoa} options={pessoas} />
      </FilterBar>
    );
  },
};

/** Durante o carregamento os controles ficam inativos. */
export const Carregando: Story = {
  args: { onClear: () => undefined, loading: true },
  render: (args) => (
    <FilterBar {...args}>
      <FilterBar.Select label="Pessoa" value="ana" onChange={() => undefined} options={pessoas} />
    </FilterBar>
  ),
};
