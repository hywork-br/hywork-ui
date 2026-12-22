import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpCircle, Vote } from "lucide-react";
import { Button } from "../button";
import { Badge } from "../badge";
import { RowList, RowListItem } from "./index";

const meta = { title: "Builder/RowList", component: RowList } satisfies Meta<typeof RowList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Só um filete entre as linhas (HCK-137, opção A). */
export const Padrao: Story = {
  render: (args) => (
    <RowList {...args} aria-label="Documentos">
      <RowListItem
        title="Política de férias"
        badge={<Badge variant="neutral">v2</Badge>}
        description="Publicado em 10/12/2026 · confirmação obrigatória"
        actions={
          <>
            <Badge variant="attention">Aceite pendente</Badge>
            <Button variant="outline" size="sm">Abrir</Button>
          </>
        }
      />
      <RowListItem
        title="Código de conduta"
        description="Aceito em 02/11/2026"
        actions={<Button variant="outline" size="sm">Abrir</Button>}
      />
    </RowList>
  ),
};

/** Linha só com título. */
export const SoTitulo: Story = {
  render: () => (
    <RowList>
      <RowListItem title="Manual do colaborador" />
      <RowListItem title="Política de viagens" />
    </RowList>
  ),
};

/** Tipos diferentes na mesma lista: ícone, tipo acima e título inteiro (HCK-917). */
export const ComIcone: Story = {
  render: () => (
    <RowList aria-label="Minhas pendências">
      <RowListItem
        icon={<Vote />}
        iconTone="informative"
        eyebrow="Enquete"
        wrapTitle
        title="Você usa o estacionamento da sede?"
        description="até 23/12/2026"
        actions={<Button size="sm">Votar</Button>}
      />
      <RowListItem
        icon={<HelpCircle />}
        iconTone="attention"
        eyebrow="Quiz"
        wrapTitle
        title="Segurança da informação: phishing e senhas"
        description="até 15/01/2027"
        actions={<Button size="sm">Responder</Button>}
      />
    </RowList>
  ),
};
