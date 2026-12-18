import type { Meta, StoryObj } from "@storybook/react-vite";
import { Database, RefreshCw } from "lucide-react";
import { Button } from "../button";
import { ErrorState } from "./index";

const meta = {
  title: "Builder/ErrorState",
  component: ErrorState,
  args: { title: "Erro ao carregar dados", description: "Tente novamente em instantes." },
} satisfies Meta<typeof ErrorState>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Ícone em quadrado rosa de vidro, com botão para tentar de novo (HCK-137, opção F). */
export const Padrao: Story = {
  args: {
    icon: <Database />,
    action: (
      <Button variant="outline">
        <RefreshCw className="mr-2 h-3 w-3" />
        Tentar novamente
      </Button>
    ),
  },
};

export const SemAcao: Story = { args: { icon: <Database /> } };
