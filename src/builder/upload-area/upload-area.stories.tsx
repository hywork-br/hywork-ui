import type { Meta, StoryObj } from "@storybook/react-vite";
import { UploadArea } from "./index";

const meta = {
  title: "Builder/UploadArea",
  component: UploadArea,
  args: { title: "Arraste e solte arquivos aqui ou", onSelect: () => undefined },
  decorators: [(Story) => <div className="w-[520px] max-w-full"><Story /></div>],
} satisfies Meta<typeof UploadArea>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Vertical, com o link na cor do cliente (opção B). Arraste um arquivo sobre ela para ver o estado ativo. */
export const Padrao: Story = {};

export const ComDescricao: Story = { args: { description: "Tamanho máximo: 50 MB" } };

export const Desabilitada: Story = { args: { disabled: true } };
