import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./index";

const meta = { title: "Builder/Skeleton", component: Skeleton } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Blocos bem claros, com borda (HCK-137, opção B). A medida é de quem usa. */
export const Padrao: Story = {
  render: () => (
    <div className="space-y-3" aria-busy="true">
      <Skeleton className="h-24" />
      <Skeleton className="h-24" />
      <Skeleton className="h-12" />
    </div>
  ),
};
