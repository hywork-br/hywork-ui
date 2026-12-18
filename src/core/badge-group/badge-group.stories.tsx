import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { BadgeGroup } from "./index";

const meta = { title: "Core/BadgeGroup", component: BadgeGroup } satisfies Meta<typeof BadgeGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("BadgeGroup");

export const Padrao: Story = { args: base };
export const Contorno: Story = { args: { ...base, variant: "outline", shape: "square" } };
export const SobreFundoEscuro: Story = {
  args: { ...base, variant: "dark" },
  render: (args) => (
    <div className="bg-foreground p-6">
      <BadgeGroup {...args} />
    </div>
  ),
};
/** Seis selos que não cabem na linha quebram para a de baixo. */
export const Quebrando: Story = {
  args: { ...base, items: Array.from({ length: 6 }, (_, i) => ({ text: `Selo com texto longo ${i + 1}`, icon: "check" })) },
  render: (args) => (
    <div style={{ width: 320 }}>
      <BadgeGroup {...args} />
    </div>
  ),
};
