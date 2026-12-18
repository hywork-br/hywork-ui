import type { Meta, StoryObj } from "@storybook/react-vite";
import { EventCard } from "./index";

const meta = {
  title: "Builder/EventCard",
  component: EventCard,
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  args: { title: "Reunião de alinhamento do time", category: "Reunião", dateLabel: "12 mar, 14:00" },
} satisfies Meta<typeof EventCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Sem cor de categoria, a barra e os selos usam a cor do cliente. */
export const Padrao: Story = {};

/** Cor da categoria definida pelo administrador. */
export const ComCorDaCategoria: Story = { args: { color: "#3b82f6" } };

export const Clicavel: Story = { args: { onOpen: () => {} } };

export const TituloLongo: Story = {
  args: { title: "Reunião trimestral de planejamento estratégico com todas as lideranças das áreas e convidados externos", category: "Planejamento estratégico" },
};
