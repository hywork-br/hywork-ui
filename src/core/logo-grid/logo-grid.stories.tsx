import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { LogoGrid } from "./index";

const meta = { title: "Core/LogoGrid", component: LogoGrid } satisfies Meta<typeof LogoGrid>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("LogoGrid");
const logo = (w: number, name: string) => ({
  name,
  image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40"><rect width="${w}" height="40" rx="6" fill="%23e11d48"/></svg>`,
});
const items = [logo(120, "Marca A"), logo(80, "Marca B"), logo(160, "Marca C"), logo(100, "Marca D"), logo(140, "Marca E"), logo(90, "Marca F")];

/** Como chega ao ser arrastada: vazia (o editor pede os logos). */
export const Vazia: Story = { args: { ...base, editing: true } };
export const Original: Story = { args: { ...base, items } };
export const EmCinza: Story = { args: { ...base, items, tone: "gray" } };
export const EmCards: Story = { args: { ...base, items, background: "card", logoHeight: 40 } };
export const OitoPorLinha: Story = { args: { ...base, items: [...items, ...items], columns: 8, logoHeight: 40 } };
