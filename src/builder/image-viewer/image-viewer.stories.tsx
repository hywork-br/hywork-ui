import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import { Comment, CommentComposer } from "../comment";
import { LikeButton } from "../like-button";
import { ImageViewer } from "./index";

const fotos = [
  "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop",
];

const meta = { title: "Builder/ImageViewer", component: ImageViewer, args: { open: true, onOpenChange: () => {}, src: "", alt: "" } } satisfies Meta<typeof ImageViewer>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ activity = true }: { activity?: boolean }) {
  const [open, setOpen] = React.useState(true);
  const [i, setI] = React.useState(0);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir foto</Button>
      <ImageViewer
        open={open}
        onOpenChange={setOpen}
        src={fotos[i]}
        alt={`Foto ${i + 1} do evento`}
        onPrevious={i > 0 ? () => setI(i - 1) : undefined}
        onNext={i < fotos.length - 1 ? () => setI(i + 1) : undefined}
      >
        {activity && (
          <div className="space-y-4">
            <p className="font-medium">Atividade &amp; Comentários</p>
            <LikeButton count={12} onToggle={() => {}} className="bg-slate-800" />
            <Comment authorName="Ana Ribeiro" timeLabel="2h" text="Que dia bom!" onLike={() => {}} onReply={() => {}} />
            <CommentComposer onSubmit={() => {}} />
          </div>
        )}
      </ImageViewer>
    </>
  );
}

/** Fundo claro, atividade ao lado; Esc fecha e as setas trocam de foto (opção D). */
export const ComAtividade: Story = { render: () => <Demo /> };

export const SoAFoto: Story = { render: () => <Demo activity={false} /> };
