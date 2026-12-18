import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { ImageCards } from "./index";

const meta = { title: "Core/ImageCards", component: ImageCards } satisfies Meta<typeof ImageCards>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("ImageCards");
const image = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="%23cbd5e1"/></svg>';
const items = base.items.map((item: object, i: number) => ({ ...item, image, label: i === 0 ? "Novo" : undefined }));

/** Como chega ao ser arrastado: Imagem em cima, 3 cards (aqui já com imagem). */
export const ImagemEmCima: Story = { args: { ...base, items } };
export const ImagemAoLado: Story = { args: { ...base, items, model: "side", columns: 2 } };
export const TextoSobreAImagem: Story = { args: { ...base, items, model: "overlay", aspect: "4:3" } };
export const ComBotaoNoRodape: Story = {
  args: { ...base, items: items.map((item: object) => ({ ...item, href: "https://exemplo.com", linkLabel: "Saiba mais" })), linkMode: "button" },
};
/** Card sem imagem: o editor mostra o aviso e não deixa salvar. */
export const SemImagemNoEditor: Story = { args: { ...base, editing: true } };
