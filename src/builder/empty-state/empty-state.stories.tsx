import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpen } from "lucide-react";
import { Button } from "../button";
import { EmptyState } from "./index";

const meta = {
  title: "Builder/EmptyState",
  component: EmptyState,
  args: { title: "Nenhum álbum encontrado", description: "Nenhum álbum disponível para visualização." },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Caixa com borda e ícone apagado (HCK-137, opção D). */
export const Padrao: Story = { args: { icon: <FolderOpen /> } };

export const SemIcone: Story = {};

export const ComAcao: Story = {
  args: { icon: <FolderOpen />, action: <Button variant="outline" size="sm">Criar álbum</Button> },
};
