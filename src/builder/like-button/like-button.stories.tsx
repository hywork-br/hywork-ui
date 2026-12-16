import type { Meta, StoryObj } from "@storybook/react-vite";
import { LikeButton } from "./index";

const meta = {
  title: "Builder/LikeButton",
  component: LikeButton,
  args: { count: 12, onToggle: () => {} },
  decorators: [
    (Story) => (
      <div className="flex h-24 w-48 items-start justify-end bg-gradient-to-br from-slate-500 to-slate-800 p-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LikeButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Coração sobre a foto, em fundo escuro (opção D). */
export const Padrao: Story = {};

export const Curtido: Story = { args: { liked: true, count: 13 } };

export const SemContagem: Story = { args: { count: undefined } };
