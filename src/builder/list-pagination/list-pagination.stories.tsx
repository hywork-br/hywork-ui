import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { ListPagination } from "./index";

const meta = {
  title: "Builder/ListPagination",
  component: ListPagination,
  args: { page: 1, perPage: 20, total: 143, onPageChange: () => undefined },
} satisfies Meta<typeof ListPagination>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Botões "Anterior" e "Próxima" com texto (HCK-137, opção C). */
export const Padrao: Story = {
  render: function Render(args) {
    const [page, setPage] = React.useState(1);
    return <ListPagination {...args} page={page} onPageChange={setPage} itemLabel="registros" />;
  },
};

export const UltimaPagina: Story = { args: { page: 8, itemLabel: "registros" } };

/** Sem total no servidor: só a página e a existência da próxima. */
export const Sequencial: Story = { args: { page: 3, hasNext: true, total: undefined, perPage: undefined } };

export const Carregando: Story = { args: { page: 3, disabled: true, itemLabel: "registros" } };
