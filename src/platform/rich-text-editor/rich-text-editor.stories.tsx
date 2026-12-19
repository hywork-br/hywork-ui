import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RichTextEditor } from "./index";

const meta = { title: "Platform/RichTextEditor", component: RichTextEditor } satisfies Meta<typeof RichTextEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  args: { value: "<p>Texto inicial</p>", onChange: () => undefined },
  render: function Render(args) {
    const [html, setHtml] = React.useState(args.value);
    return <div className="w-[640px]"><RichTextEditor value={html} onChange={setHtml} /></div>;
  },
};

/** Barra do Texto Editável (US-02): estilos do tema, fontes, cores do tema (`accent` grava a classe), tamanho de 10 a 120. */
export const ComBarraDeTexto: Story = {
  args: { value: '<p><span class="hw-text-display">A Vivara vai </span><em><span class="hw-text-accent">além das joias.</span></em></p>', onChange: () => undefined },
  render: function Render(args) {
    const [html, setHtml] = React.useState(args.value);
    return (
      <div className="w-[880px]">
        <RichTextEditor
          value={html}
          onChange={setHtml}
          textStyles={[
            { key: "display", label: "Display" }, { key: "title-large", label: "Título grande" }, { key: "title", label: "Título" },
            { key: "subtitle", label: "Subtítulo" }, { key: "body", label: "Texto" }, { key: "overline", label: "Sobretítulo" }, { key: "caption", label: "Legenda" },
          ]}
          fonts={{ heading: "Georgia, serif", body: "Inter, sans-serif" }}
          colors={[{ key: "accent", label: "Cor principal", value: "#c026d3" }, { key: "text", label: "Texto", value: "#1f2937" }]}
        />
        <pre className="mt-2 text-xs whitespace-pre-wrap">{html}</pre>
      </div>
    );
  },
};
