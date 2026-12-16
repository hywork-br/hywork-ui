import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageWithFallback } from "./index";

const meta = {
  title: "Builder/ImageWithFallback",
  component: ImageWithFallback,
  args: { alt: "Capa da notícia" },
  decorators: [(Story) => <div className="h-40 w-72 overflow-hidden rounded-xl"><Story /></div>],
} satisfies Meta<typeof ImageWithFallback>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Sem capa: a foto genérica de banco de imagens (opção A). */
export const SemCapa: Story = {};

/** A URL falha: cai na alternativa. */
export const UrlQuebrada: Story = { args: { src: "https://exemplo.invalid/capa.png" } };

/** Alternativa também fora do ar: área neutra. */
export const SemNada: Story = { args: { src: null, fallbackSrc: "https://exemplo.invalid/x.png" } };
