import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlertCircle } from "lucide-react";
import { Button } from "../../core/button";
import { Input } from "../../core/input";
import { Label } from "../../core/label";
import { Dialog } from "../../core/dialog";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle } from "./index";

const meta = { title: "Builder/Dialog", component: Dialog } satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Forma curta (escolha da PO "E"): aviso ou confirmação, ícone no centro e botão largo. */
export const Aviso: Story = {
  render: () => (
    <Dialog open>
      <DialogContent compact>
        <DialogIcon tone="error">
          <AlertCircle />
        </DialogIcon>
        <DialogHeader>
          <DialogTitle>Domínio não autorizado</DialogTitle>
          <DialogDescription>Este domínio não está autorizado a acessar esse tipo de autenticação.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Voltar para o login</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/** Forma padrão: formulário e conteúdo. Mesmo estilo, alinhada à esquerda, rolagem por dentro. */
export const Formulario: Story = {
  render: () => (
    <Dialog open>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Alterar telefone</DialogTitle>
          <DialogDescription>Enviaremos um código para confirmar.</DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="tel">Telefone</Label>
          <Input id="tel" placeholder="(11) 99999-9999" />
        </div>
        <DialogFooter>
          <Button variant="outline">Cancelar</Button>
          <Button>Enviar código</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
