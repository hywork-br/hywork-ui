import type { Meta, StoryObj } from "@storybook/react-vite";
import { AvatarImage } from "../../core/avatar";
import { Avatar, AvatarFallback } from "./index";

const meta = { title: "Builder/Avatar", component: Avatar } satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Iniciais em branco sobre a cor do cliente; o tamanho vem do className. */
export const Padrao: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {["h-6 w-6 text-[10px]", "h-10 w-10 text-sm", "h-16 w-16 text-lg"].map((c) => (
        <Avatar key={c} className={c}>
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

/** Foto de perfil: borda branca de 6px e sombra (opção C), no tamanho grande. */
export const ComMoldura: Story = {
  render: () => (
    <div className="flex items-center gap-4 bg-slate-100 p-6">
      <Avatar framed className="h-24 w-24 text-xl">
        <AvatarImage src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=300&auto=format&fit=crop" alt="Ana Ribeiro" />
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar framed className="h-24 w-24 text-xl">
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
    </div>
  ),
};
