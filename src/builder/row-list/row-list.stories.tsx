import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { Badge } from "../badge";
import { RowList, RowListItem } from "./index";

const meta = { title: "Builder/RowList", component: RowList } satisfies Meta<typeof RowList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Só um filete entre as linhas (HCK-137, opção A). */
export const Padrao: Story = {
  render: (args) => (
    <RowList {...args} aria-label="Documentos">
      <RowListItem
        title="Política de férias"
        badge={<Badge variant="neutral">v2</Badge>}
        description="Publicado em 10/12/2026 · confirmação obrigatória"
        actions={
          <>
            <Badge variant="attention">Aceite pendente</Badge>
            <Button variant="outline" size="sm">Abrir</Button>
          </>
        }
      />
      <RowListItem
        title="Código de conduta"
        description="Aceito em 02/11/2026"
        actions={<Button variant="outline" size="sm">Abrir</Button>}
      />
    </RowList>
  ),
};

/** Linha só com título. */
export const SoTitulo: Story = {
  render: () => (
    <RowList>
      <RowListItem title="Manual do colaborador" />
      <RowListItem title="Política de viagens" />
    </RowList>
  ),
};
