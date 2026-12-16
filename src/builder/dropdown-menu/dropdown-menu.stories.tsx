import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger } from "../../core/dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem } from "./index";

const meta = { title: "Builder/DropdownMenu", component: DropdownMenu } satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Cantos 12, itens em negrito; o destaque segue a cor do cliente. Excluir continua vermelho. */
export const Padrao: Story = {
  render: () => (
    <DropdownMenu open>
      <DropdownMenuTrigger>Ações</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem><Download className="h-4 w-4" />Baixar</DropdownMenuItem>
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <Trash2 className="h-4 w-4" />Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
