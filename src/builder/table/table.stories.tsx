import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table, TableBody, TableCell, TableHead, TableHeader, TablePersonCell, TableRow } from "./index";

const meta = { title: "Builder/Table", component: Table } satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

const pessoas = [
  { nome: "Ana Ribeiro", cargo: "Designer", situacao: "Ativa" },
  { nome: "Bruno Lima", cargo: "Analista", situacao: "Ativo" },
  { nome: "Carla Souza", cargo: "Coordenadora", situacao: "Ativa" },
];

/** Linhas altas, sem colunas de verdade (HCK-137, opção E): a pessoa aparece com foto. */
export const Padrao: Story = {
  render: (args) => (
    <Table {...args} aria-label="Pessoas">
      <TableHeader>
        <TableRow>
          <TableHead className="w-28">Data</TableHead>
          <TableHead>Responsável</TableHead>
          <TableHead className="w-24">Situação</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pessoas.map((p) => (
          <TableRow key={p.nome} className="cursor-pointer">
            <TableCell>12/12/2026</TableCell>
            <TablePersonCell name={p.nome} description={p.cargo} />
            <TableCell className="text-xs font-medium text-slate-400">{p.situacao}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/** Com listra, como no core. */
export const Listrada: Story = { ...Padrao, args: { striped: true } };

/** Em 390 px o texto quebra dentro das células; a rolagem horizontal é só o último recurso. */
export const Celular: Story = {
  ...Padrao,
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
