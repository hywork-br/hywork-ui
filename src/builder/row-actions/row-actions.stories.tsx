import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pencil, Trash2 } from "lucide-react";
import { RowActions } from "./index";

const meta = { title: "Builder/RowActions", component: RowActions, args: { actions: [] } } satisfies Meta<typeof RowActions>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Botão redondo sobre a imagem; posicionado pela tela. */
export const SobreAImagem: Story = {
  render: () => (
    <div className="relative h-24 w-56 rounded-lg bg-slate-300">
      <RowActions
        className="absolute right-2 top-2"
        actions={[
          { label: "Editar", icon: <Pencil className="h-4 w-4" />, onSelect: () => {} },
          { label: "Excluir", icon: <Trash2 className="h-4 w-4" />, onSelect: () => {}, destructive: true },
        ]}
      />
    </div>
  ),
};
