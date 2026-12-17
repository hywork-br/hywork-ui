import type { Meta, StoryObj } from "@storybook/react-vite";
import { BlockFrame } from "./index";

const meta = { title: "Builder/BlockFrame", component: BlockFrame } satisfies Meta<typeof BlockFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Fundo branco, canto de 8, sem borda, respiro de 24 (opção A). */
export const Padrao: Story = {
  render: () => (
    <div className="bg-gray-100 p-6">
      <BlockFrame>
        <h3 className="text-xl font-bold text-gray-900">Título do bloco</h3>
        <p className="mt-2 text-sm text-gray-700">Conteúdo do bloco com texto de exemplo.</p>
      </BlockFrame>
    </div>
  ),
};

/** Configuração do administrador: fundo, raio, borda e sombra por `style`. */
export const ComEscolhaDoAdministrador: Story = {
  render: () => (
    <div className="bg-gray-100 p-6">
      <BlockFrame style={{ backgroundColor: "#fdf2f8", borderRadius: 20, border: "1px solid #fbcfe8", boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>
        Bloco com a escolha do administrador.
      </BlockFrame>
    </div>
  ),
};

/** Elementos do construtor (HCK-888): transparente, borda 1px #E5E7EB, canto 8, sem sombra, respiro 24. */
export const ElementoDoConstrutor: Story = {
  render: () => <BlockFrame variant="element">Elemento com borda.</BlockFrame>,
};
