import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sheet, SheetHeader } from "../../core/sheet";
import { SheetContent, SheetDescription, SheetTitle } from "./index";

const meta = { title: "Builder/Sheet", component: Sheet } satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Painel à direita de 480px (tela cheia no celular), título maior. */
export const Direita: Story = {
  render: () => (
    <Sheet open>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Carla Souza</SheetTitle>
          <SheetDescription>Gerente de Operações</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};
