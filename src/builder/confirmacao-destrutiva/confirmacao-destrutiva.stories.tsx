import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "../../core/alert-dialog";
import { buttonVariants } from "../../core/button";

const meta = { title: "Builder/ConfirmacaoDestrutiva", component: AlertDialog } satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Escolha da PO: o `AlertDialog` do core, como está. A ação destrutiva é vermelha
 * fechada: o `AlertDialogAction` nasce no primário, então a tela passa
 * `buttonVariants({ variant: "destructive" })`.
 */
export const Exclusao: Story = {
  render: () => (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir comentário?</AlertDialogTitle>
          <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>Excluir</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};
