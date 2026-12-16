import type { Meta, StoryObj } from "@storybook/react-vite";
import { NewsCard } from "./index";

const meta = {
  title: "Builder/NewsCard",
  component: NewsCard,
  args: {
    title: "Nova política de trabalho híbrido começa em março",
    excerpt: "Entenda o que muda na rotina das equipes e como pedir o ajuste de dias presenciais.",
    category: "Novidades",
    dateLabel: "12 de mar. 2026",
    imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=800&auto=format&fit=crop",
  },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof NewsCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Capa grande, categoria sobre a foto (opção B). */
export const Grade: Story = {};

/** Miniatura quadrada e linha divisória (opção A). */
export const Lista: Story = {
  args: { layout: "list" },
  decorators: [(Story) => <div className="w-[480px]"><Story /></div>],
};

/** Sem capa: entra a foto genérica. */
export const SemCapa: Story = { args: { imageUrl: undefined } };

export const Clicavel: Story = { args: { href: "#noticia" } };

/** Título e fundo escolhidos pelo administrador. */
export const ComEscolhaDoAdministrador: Story = {
  args: { styles: { title: { fontSize: 20, color: "#be185d" }, root: { backgroundColor: "#fdf2f8", borderRadius: 16 } } },
};
