import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { IconCards } from "./index";

const meta = { title: "Core/IconCards", component: IconCards } satisfies Meta<typeof IconCards>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("IconCards");
const five = Array.from({ length: 5 }, (_, i) => ({ icon: "star", iconBackground: "light", title: `Valor ${i + 1}`, text: "Texto curto do card." }));

/** Como chega ao ser arrastado: Ícone ao lado, 3 cards. */
export const IconeAoLado: Story = { args: base };
export const IconeEmCima: Story = { args: { ...base, model: "top", align: "center" } };
export const IconeESubtitulo: Story = {
  args: { ...base, model: "subtitle", items: [{ icon: "heart", iconBackground: "dark", title: "Fascínio", subtitle: "Pelo cliente", text: "Texto." }] },
};
export const Modulos: Story = {
  args: { ...base, model: "modules", items: [{ overtitle: "Módulo 01", title: "Padrão", text: "Texto." }, { overtitle: "Módulo 02", title: "Atendimento", text: "Texto." }] },
};
/** 5 cards, 3 por linha: os 2 de baixo ficam no centro. */
export const UltimaLinhaCentralizada: Story = { args: { ...base, items: five, centerLastRow: true } };
export const ComLinkEDestaque: Story = {
  args: { ...base, items: [{ ...five[0], href: "https://exemplo.com", highlighted: true }, five[1], { title: "Sem ícone" }] },
};
