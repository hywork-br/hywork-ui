import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThumbsUp, Heart } from "lucide-react";
import { Button } from "../button";
import { ReactionsList, ReactionsPopover } from "./index";

const reactions = [
  { id: "like", label: "Gostei", icon: <ThumbsUp className="h-2.5 w-2.5" /> },
  { id: "love", label: "Amei", icon: <Heart className="h-2.5 w-2.5" /> },
];
const people = [
  { id: "1", name: "Bruno Lima", reaction: "like" },
  { id: "2", name: "Carla Souza", reaction: "love" },
  { id: "3", name: "Diego Alves", reaction: "like" },
  { id: "4", name: "Eduarda Ferreira Nogueira de Albuquerque", reaction: "love" },
];

const meta = { title: "Builder/ReactionsList", component: ReactionsList, args: { reactions, people } } satisfies Meta<typeof ReactionsList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Janela com abas por reação (opção A). */
export const Padrao: Story = {};

/** Popover no computador; no celular (menos de 640px) vira folha de baixo. */
export const EmJanela: Story = {
  render: (args) => <ReactionsPopover {...args} trigger={<Button variant="outline">4 reações</Button>} />,
};
