import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent } from "./index";

const meta = { title: "Builder/Card", component: Card } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Canto de 16, sem borda, sombra leve (opção C). Mesma API do Card do core. */
export const Padrao: Story = {
  render: () => (
    <Card className="w-[380px]">
      <CardContent>
        <p className="text-base font-semibold">Resumo do mês</p>
        <p className="mt-1 text-sm text-muted-foreground">Você concluiu 4 tarefas e recebeu 2 reconhecimentos.</p>
      </CardContent>
    </Card>
  ),
};

/** O administrador manda: o `style` vence o padrão. */
export const ComEscolhaDoAdministrador: Story = {
  render: () => (
    <Card className="w-[380px]" style={{ borderRadius: 4, boxShadow: "none", border: "1px solid #e5e7eb" }}>
      <CardContent>Raio 4, borda e sem sombra.</CardContent>
    </Card>
  ),
};
