import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./index";

const meta = { title: "Builder/Alert", component: Alert } satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tons: Story = {
  render: () => (
    <div className="space-y-3">
      <Alert variant="destructive"><XCircle className="h-4 w-4" /><AlertTitle>Erro</AlertTitle><AlertDescription>Não foi possível carregar os documentos.</AlertDescription></Alert>
      <Alert variant="warning"><AlertTriangle className="h-4 w-4" /><AlertTitle>Atenção</AlertTitle><AlertDescription>Este arquivo ainda está sendo processado.</AlertDescription></Alert>
      <Alert variant="success"><CheckCircle2 className="h-4 w-4" /><AlertTitle>Pronto</AlertTitle><AlertDescription>Telefone confirmado com sucesso.</AlertDescription></Alert>
      <Alert variant="info"><Info className="h-4 w-4" /><AlertTitle>Informação</AlertTitle><AlertDescription>O perfil é atualizado em alguns minutos.</AlertDescription></Alert>
    </div>
  ),
};
