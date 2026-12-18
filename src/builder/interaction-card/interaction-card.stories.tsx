import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListChecks, Trophy, Vote } from "lucide-react";

import { AnswerOptions } from "../answer-options";
import { Badge } from "../badge";
import { Button } from "../button";
import { InteractionCard } from "./index";

const pontos = (n: number) => (
  <Badge variant="success">
    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
    Vale {n} pontos
  </Badge>
);

const meta = {
  title: "Builder/InteractionCard",
  component: InteractionCard,
  args: {
    label: "Enquete",
    icon: <Vote aria-hidden="true" />,
    badges: pontos(10),
    title: "Qual atividade da Semana da cultura você quer mais?",
    description: "Escolha uma opção. O resultado aparece logo após votar.",
    actions: <Button disabled>Votar</Button>,
    footer: "Encerra em 08/01/2027",
    footerAside: "74 votos",
    children: (
      <AnswerOptions
        aria-label="Opções"
        options={[
          { value: "a", label: "Oficina de história da Vale Norte" },
          { value: "b", label: "Café com os fundadores" },
          { value: "c", label: "Gincana entre áreas" },
        ]}
      />
    ),
  },
} satisfies Meta<typeof InteractionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Enquete: tipo com ícone, selo de pontos à direita e rodapé depois do filete. */
export const Enquete: Story = {};

const quiz = {
  label: "Quiz",
  icon: undefined,
  title: "Quanto você sabe sobre a cultura Vale Norte?",
  description: "Nota mínima 70% · até 3 tentativas · vale a melhor nota",
  children: undefined,
  footer: undefined,
  footerAside: undefined,
};

/** Quiz sem imagem: a capa é a cor do cliente com o ícone. */
export const QuizComCapa: Story = {
  args: { ...quiz, meta: "9 perguntas · até 31/01", cover: { icon: <ListChecks aria-hidden="true" /> }, actions: <Button>Responder</Button> },
};

/** Capa ao lado, para o bloco em notícia. No celular ela sobe. */
export const QuizCapaAoLado: Story = {
  args: {
    ...quiz,
    badges: undefined,
    meta: "9 perguntas · até 31/01/2027",
    cover: { icon: <ListChecks aria-hidden="true" />, position: "side" },
    actions: (
      <>
        <Button>Começar</Button>
        {pontos(30)}
      </>
    ),
  },
};
