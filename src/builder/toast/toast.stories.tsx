import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../core/button";
import { toast } from "../../core/toast";
import { Toaster } from "./index";

const meta = { title: "Builder/Toast", component: Toaster } satisfies Meta<typeof Toaster>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Cartão menor, uma linha, ícone por tipo: confirmação (padrão) e erro (`destructive`). */
export const Tipos: Story = {
  render: () => (
    <>
      <div className="flex gap-2">
        <Button onClick={() => toast({ title: "Evidência enviada. Ela está em análise." })}>Confirmação</Button>
        <Button variant="outline" onClick={() => toast({ variant: "destructive", title: "Não foi possível salvar" })}>
          Erro
        </Button>
      </div>
      <Toaster />
    </>
  ),
};
