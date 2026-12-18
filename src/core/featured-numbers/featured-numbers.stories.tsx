import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { FeaturedNumbers } from "./index";

const meta = { title: "Core/FeaturedNumbers", component: FeaturedNumbers } satisfies Meta<typeof FeaturedNumbers>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("FeaturedNumbers");

/** Como chega ao ser arrastado: Em linha, 3 números. */
export const EmLinha: Story = { args: base };
export const EmCaixa: Story = { args: { ...base, model: "boxed" } };
export const NumeroAoLado: Story = { args: { ...base, model: "side", valueSize: "title" } };
export const QuatroNumeros: Story = { args: { ...base, columns: 4, items: [...base.items, { value: "4", caption: "grandes sazonalidades" }] } };
