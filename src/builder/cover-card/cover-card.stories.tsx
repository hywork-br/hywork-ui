import type { Meta, StoryObj } from "@storybook/react-vite";
import { CoverCard } from "./index";

const meta = {
  title: "Builder/CoverCard",
  component: CoverCard,
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  args: {
    title: "Liderança na prática",
    badges: ["Curso", "Aprendizado"],
    imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=800&auto=format&fit=crop",
  },
} satisfies Meta<typeof CoverCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Foto no card todo, texto branco por cima (opção A). */
export const Padrao: Story = {};

export const ComProgresso: Story = { args: { progress: 40 } };

/** Sem capa entra a foto genérica. */
export const SemCapa: Story = { args: { imageUrl: undefined, progress: 100 } };

export const TituloLongo: Story = {
  args: { title: "Liderança na prática: como conduzir conversas difíceis com o time e entregar feedback que muda resultados", progress: 70 },
};
