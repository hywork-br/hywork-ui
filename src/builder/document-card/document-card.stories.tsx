import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../badge";
import { DocumentCard } from "./index";

const meta = {
  title: "Builder/DocumentCard",
  component: DocumentCard,
  decorators: [(Story) => <div className="w-48"><Story /></div>],
  args: { name: "Relatório trimestral.pdf", sizeLabel: "2,4 MB" },
} satisfies Meta<typeof DocumentCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Prévia grande em fundo creme (opção A). */
export const Padrao: Story = {};

export const Clicavel: Story = { args: { onOpen: () => {} } };

export const NomeLongo: Story = {
  args: { name: "Relatório trimestral de resultados consolidados da operação nacional.pdf" },
};

/** Em lista ou visualização menor: opção C. */
export const EmLista: Story = {
  render: () => (
    <DocumentCard layout="list" name="Políticas internas" sizeLabel="8 documentos" status={<Badge variant="warning">2 pendentes</Badge>} onOpen={() => {}} />
  ),
};
