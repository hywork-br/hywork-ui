import type { Meta, StoryObj } from "@storybook/react-vite";
import { Megaphone } from "lucide-react";
import { AvatarBadge, BadgeIcon } from "./index";

const badge = { text: "Embaixador", color: "#e0207a", icon: <Megaphone /> };
const src = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#475569'/><circle cx='100' cy='80' r='36' fill='#cbd5e1'/><ellipse cx='100' cy='190' rx='64' ry='60' fill='#cbd5e1'/></svg>",
);

const meta = {
  title: "Platform/Padrões/AvatarBadge",
  component: AvatarBadge,
  args: { name: "Luiza Vieira", src, size: 128, badge },
  parameters: {
    docs: {
      description: {
        component:
          "Foto circular com moldura de selo (decisão da PO, protótipo do HCK-503): meia-lua de vidro fosco (blur da foto + cor do selo translúcida, realce claro na borda interna), mais grossa embaixo, na metade " +
          "inferior, com o texto curvo em maiúsculas, branco e bold, e borda branca em volta. A partir de 64px mostra " +
          "o texto; abaixo, só o anel colorido. `BadgeIcon` é a versão pequena, ao lado de um nome, com tooltip.",
      },
    },
  },
} satisfies Meta<typeof AvatarBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grande: Story = {};
export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      {[36, 48, 63, 64, 96, 128].map((s) => <AvatarBadge key={s} {...args} size={s} />)}
    </div>
  ),
};
export const SemFoto: Story = { args: { src: undefined } };
export const SemSelo: Story = { args: { badge: undefined } };
export const TextoLongo: Story = { args: { badge: { ...badge, text: "Embaixadores" }, size: 96 } };
export const IconeAoLadoDoNome: Story = {
  render: () => (
    <div className="flex items-center gap-1.5 text-sm font-semibold">
      Luiza Vieira <BadgeIcon badge={badge} />
    </div>
  ),
};
