import type { Meta, StoryObj } from "@storybook/react-vite";
import { Comment, CommentComposer } from "./index";

const meta = {
  title: "Builder/Comment",
  component: Comment,
  decorators: [(Story) => <div className="w-96"><Story /></div>],
  args: { authorName: "Ana Ribeiro", timeLabel: "2h", text: "Parabéns pela entrega, time!" },
} satisfies Meta<typeof Comment>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Cartão cinza com Gostei e Responder (opção A). */
export const Padrao: Story = { args: { onLike: () => {}, onReply: () => {} } };

export const Curtido: Story = { args: { onLike: () => {}, onReply: () => {}, liked: true } };

/** Respostas: foto de 30, sem fundo. */
export const ComRespostas: Story = {
  args: { onLike: () => {}, onReply: () => {} },
  render: (args) => (
    <Comment {...args}>
      <Comment reply authorName="Bruno Lima" timeLabel="1h" text="Concordo, ficou ótimo." onLike={() => {}} />
    </Comment>
  ),
};

/** O campo para comentar. */
export const Campo: Story = {
  render: () => <CommentComposer onSubmit={() => {}} />,
};
