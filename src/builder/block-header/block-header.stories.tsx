import type { Meta, StoryObj } from "@storybook/react-vite";
import { BlockHeader } from "./index";

const meta = {
  title: "Builder/BlockHeader",
  component: BlockHeader,
  decorators: [(Story) => <div className="w-[480px]"><Story /></div>],
  args: { title: "Minhas pendências" },
} satisfies Meta<typeof BlockHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Título de 20, linha de apoio e link com seta (opção C). */
export const Padrao: Story = { args: { description: "3 itens, 1 atrasado", actionLabel: "Ver todas", href: "#todas" } };

export const SoTitulo: Story = {};

export const TituloLongo: Story = {
  args: { title: "Comunicados importantes da diretoria e da área de pessoas", description: "12 novos desde sua última visita", actionLabel: "Ver todos", href: "#" },
};

/** Cor e tamanho do título escolhidos pelo administrador. */
export const ComEscolhaDoAdministrador: Story = {
  args: { description: "3 itens", actionLabel: "Ver todas", href: "#", styles: { title: { color: "#be185d", fontSize: 28 } } },
};

/** Elementos do construtor (HCK-888): h3 de 18 / 600 pelos BLOCK_TOKENS, apoio a 60% do texto. */
export const ElementoDoConstrutor: Story = {
  args: { variant: "element", description: "5 neste mês", actionLabel: "Ver todos", href: "#" },
};
