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
export const NumeroAoLado: Story = { args: { ...base, model: "side", valueSize: "title_large" } };
export const QuatroNumeros: Story = { args: { ...base, columns: 4, items: [...base.items, { value: "4", caption: "grandes sazonalidades" }] } };

/** Título do elemento com o estilo do tema (HCK-898): a classe `hw-text-<chave>` manda, sem fontSize inline. */
export const TituloComEstiloDoTema: Story = { args: { ...base, title: "Nossos números", titleTextStyle: "title_large", titleSize: undefined, titleWeight: undefined, titleColor: undefined } };
