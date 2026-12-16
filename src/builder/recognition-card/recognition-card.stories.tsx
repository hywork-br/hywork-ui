import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecognitionCard } from "./index";

const meta = {
  title: "Builder/RecognitionCard",
  component: RecognitionCard,
  decorators: [(Story) => <div className="w-72 bg-gray-50 p-6"><Story /></div>],
  args: {
    name: "Ana Ribeiro",
    message: "Obrigada por organizar o lançamento com tanto cuidado. Foi essencial para o resultado do time.",
  },
} satisfies Meta<typeof RecognitionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Foto em estilo polaroid (opção D). */
export const SemFoto: Story = {};

export const ComFoto: Story = {
  args: { imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=300&auto=format&fit=crop" },
};
