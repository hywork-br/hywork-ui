import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "../../core/checkbox";
import { SelectAllRow } from "./index";

const meta = {
  title: "Platform/Padrões/SelectAllRow",
  component: SelectAllRow,
  args: { ids: [], selected: [], onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Linha \"Selecionar tudo\" dos diálogos de escolha. Age só sobre `ids` (os itens visíveis e " +
          "marcáveis): marcar une, desmarcar tira só eles — a seleção fora da busca fica. " +
          "Parcial = estado misto (`aria-checked=\"mixed\"`).",
      },
    },
  },
} satisfies Meta<typeof SelectAllRow>;
export default meta;
type Story = StoryObj<typeof meta>;

const todos = ["Início", "Benefícios", "Políticas", "Contato"];

function Lista({ inicial, disabled }: { inicial: string[]; disabled?: boolean }) {
  const [sel, setSel] = React.useState(new Set(inicial));
  return (
    <div className="flex w-72 flex-col gap-3">
      <SelectAllRow ids={todos} selected={sel} onChange={setSel} disabled={disabled} />
      {todos.map((t) => (
        <label key={t} className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={sel.has(t)}
            onCheckedChange={(v) => setSel((s) => { const n = new Set(s); if (v) n.add(t); else n.delete(t); return n; })}
          />
          {t}
        </label>
      ))}
    </div>
  );
}

export const Padrao: Story = { render: () => <Lista inicial={[]} /> };
export const Parcial: Story = { render: () => <Lista inicial={["Início"]} /> };
export const Tudo: Story = { render: () => <Lista inicial={todos} /> };
export const Desabilitado: Story = { render: () => <Lista inicial={["Início"]} disabled /> };
