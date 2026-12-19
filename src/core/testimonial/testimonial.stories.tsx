import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { Testimonial } from "./index";

const meta = { title: "Core/Testimonial", component: Testimonial } satisfies Meta<typeof Testimonial>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("Testimonial");
const three = [
  base.items[0],
  { quote: "Entrei sem conhecer ninguém e hoje me sinto em casa.", name: "Ana Souza", role: "Atendimento" },
  { quote: "Aprendi mais em um ano do que em cinco.", name: "Carlos Lima", role: "Indústria · Produção" },
];

/** Como chega ao ser arrastado: Destaque, um depoimento sem foto (iniciais). */
export const Destaque: Story = { args: base };
export const Cards: Story = { args: { ...base, model: "cards", items: three } };
export const DoisCards: Story = { args: { ...base, model: "cards", columns: 2, items: three.slice(0, 2) } };
