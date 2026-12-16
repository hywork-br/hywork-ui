import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./index";

const meta = {
  title: "Builder/Progress",
  component: Progress,
  args: { value: 60, "aria-label": "Avanço do curso" },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Barra de 8px na cor do cliente, trilha cinza (opção A). */
export const Padrao: Story = {};

export const Marca: Story = { args: { value: 45, marker: 70 } };

export const Atencao: Story = { args: { value: 85, tone: "attention" } };
