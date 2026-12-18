import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { HighlightCard } from "./index";

const meta = { title: "Core/HighlightCard", component: HighlightCard } satisfies Meta<typeof HighlightCard>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("HighlightCard");

/** Como chega ao ser arrastado: Destaque escuro, com conteúdo de exemplo. */
export const DestaqueEscuro: Story = { args: base };
export const DestaqueClaro: Story = { args: { ...base, model: "light" } };
export const Nota: Story = { args: { ...base, model: "note", title: "Atenção", titleHighlight: "", titleSize: 18 } };
export const ComDadosSelosEBotao: Story = {
  args: {
    ...base,
    stats: [{ value: "60", caption: "anos" }, { value: "+162%", caption: "no e-commerce" }, { value: "97%", caption: "NPS" }],
    badges: [{ text: "Própria fábrica", icon: "factory" }, { text: "Qualidade" }],
    buttonLabel: "Saiba mais",
    buttonHref: "https://exemplo.com",
  },
};
