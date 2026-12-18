import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { PageTitle } from "./index";

const meta = {
  title: "Builder/PageTitle",
  component: PageTitle,
  args: { title: "Documentos", description: "Consulte e aceite os documentos da empresa." },
} satisfies Meta<typeof PageTitle>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 24px, com uma linha embaixo (HCK-137, opção D). */
export const Padrao: Story = {};

export const ComAcoes: Story = { args: { actions: <Button>Novo documento</Button> } };

export const SoTitulo: Story = { args: { description: undefined } };
