import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { IconList } from "./index";

const meta = { title: "Core/IconList", component: IconList } satisfies Meta<typeof IconList>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("IconList");

/** Como chega ao ser arrastada: Lista simples, ícone de check, 3 itens. */
export const ListaSimples: Story = { args: base };
export const ListaDeMateriais: Story = {
  args: {
    ...base,
    model: "materials",
    icon: "file-text",
    items: [
      { title: "Manual do Apoiador", description: "Guia de bolso · PDF", buttonLabel: "Baixar manual", buttonHref: "/manual.pdf", buttonIcon: "download" },
      { title: "Política de reembolso", buttonLabel: "Abrir", buttonHref: "https://exemplo.com", buttonIcon: "arrow-right" },
    ],
  },
};
