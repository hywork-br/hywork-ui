import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell } from "lucide-react";
import { Counter } from "./index";

const meta = {
  title: "Builder/Counter",
  component: Counter,
  args: { count: 3 },
  render: (args) => (
    <Counter {...args}>
      <Bell className="h-5 w-5" aria-hidden="true" />
    </Counter>
  ),
} satisfies Meta<typeof Counter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

/** Passando de 99, vira "99+"; o círculo cresce para uma pílula. */
export const Passou: Story = { args: { count: 120, label: "Mais de 99 notificações" } };

/** Sem itens, o círculo não aparece. */
export const Zerado: Story = { args: { count: 0 } };
