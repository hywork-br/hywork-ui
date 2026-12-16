import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileThumbnail } from "../../core/file-thumbnail";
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

/** Em lista ou visualização menor, a escolha é o `FileThumbnail` (opção C), que vive no core. */
export const EmListaUsaFileThumbnail: Story = {
  render: () => <FileThumbnail name="Relatório trimestral.pdf" mime="application/pdf" sizeLabel="2,4 MB" onOpen={() => {}} />,
};
