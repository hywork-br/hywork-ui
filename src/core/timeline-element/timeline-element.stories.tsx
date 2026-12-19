import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { TimelineElement } from "./index";

const meta = { title: "Core/TimelineElement", component: TimelineElement } satisfies Meta<typeof TimelineElement>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("TimelineElement");

const dated = [
  { marker: "1992", icon: "factory", title: "Fábrica em Manaus", text: "Começa a produção própria." },
  { marker: "2003", icon: "watch", title: "Relógios", text: "Nova linha de produtos." },
  { marker: "2022", icon: "award", title: "Certificação", text: "Selo internacional.", highlighted: true },
];

/** Como chega ao ser arrastada: Etapas numeradas, 3 itens. */
export const EtapasNumeradas: Story = { args: base };
export const GradeDeMarcos: Story = { args: { ...base, model: "milestones", items: dated } };
export const VerticalComImagem: Story = {
  args: {
    ...base,
    model: "vertical",
    items: [
      { ...dated[0], periodTitle: "As origens", periodRange: "Anos 60 a 2000" },
      { ...dated[1], image: "data:image/gif;base64,R0lGODlhAQABAAAAACw=" },
      { ...dated[2], periodTitle: "Crescimento", periodRange: "2007 a 2019" },
    ],
  },
};
export const EtapasComIcones: Story = {
  args: {
    ...base,
    model: "icons",
    items: [
      { icon: "lightbulb", title: "Criação" },
      { icon: "truck", title: "Logística" },
      { icon: "store", title: "Comercialização" },
    ],
  },
};
export const MaisRecentePrimeiro: Story = { args: { ...base, order: "newest", numbering: "I" } };
/** Sem itens, o editor mostra a dica; o colaborador não vê nada. */
export const VazioNoEditor: Story = { args: { ...base, items: [], editing: true } };
