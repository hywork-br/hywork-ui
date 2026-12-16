import type { Meta, StoryObj } from "@storybook/react-vite";
import { BackButton } from "./index";

const meta = { title: "Builder/BackButton", component: BackButton } satisfies Meta<typeof BackButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Texto escuro em negrito, com seta (HCK-137, opção E). */
export const Padrao: Story = {};

export const TextoProprio: Story = { args: { children: "Voltar para álbuns" } };

/** No portal, com o `Link` do Next: `<BackButton asChild><Link href="/albuns">Voltar</Link></BackButton>`. */
export const ComoLink: Story = {
  render: () => (
    <BackButton asChild>
      <a href="#">Voltar</a>
    </BackButton>
  ),
};
