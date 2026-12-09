import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Database, FolderOpen, Globe } from "lucide-react";
import { Badge } from "../../core/badge";
import { Button } from "../../core/button";
import { SettingRow, SettingRowList } from "./index";

const meta = {
  title: "Platform/Padrões/SettingRow",
  component: SettingRow,
  args: { title: "Base de dados", switchLabel: "Usar base de dados", checked: false, onCheckedChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Linha de configuração com liga/desliga, dentro de `SettingRowList`. Ícone opcional, selo ao lado do " +
          "título, descrição (cada linha cortada em uma) e uma ação antes do switch. Desabilitada: switch " +
          "travado e linha esmaecida, mas o `badge` fica legível (é ele que diz \"Módulo não contratado\").",
      },
    },
  },
} satisfies Meta<typeof SettingRow>;
export default meta;
type Story = StoryObj<typeof meta>;

function Linha(props: Partial<React.ComponentProps<typeof SettingRow>>) {
  const [on, setOn] = React.useState(props.checked ?? false);
  return (
    <SettingRowList className="w-[640px]">
      <SettingRow title="Base de dados" switchLabel="Usar base de dados" {...props} checked={on} onCheckedChange={setOn} />
    </SettingRowList>
  );
}

export const Desligado: Story = { render: () => <Linha icon={<Database className="h-5 w-5" />} description="Coleções do workspace" /> };
export const Ligado: Story = {
  render: () => (
    <Linha checked icon={<Database className="h-5 w-5" />} badge={<Badge>Indexado</Badge>} description="12 coleções" />
  ),
};
export const SemIcone: Story = { render: () => <Linha checked title="Buscar na web" /> };
export const ComAcaoEDescricoes: Story = {
  render: () => (
    <Linha
      checked
      icon={<FolderOpen className="h-5 w-5" />}
      title="HyDrive"
      action={<Button variant="outline" size="sm">Escolher pastas</Button>}
      description={["Arquivos do HyDrive", "Pastas: RH, Políticas"].map((l) => <p key={l}>{l}</p>)}
    />
  ),
};
export const Desabilitado: Story = {
  render: () => (
    <Linha
      disabled
      icon={<Globe className="h-5 w-5" />}
      title="Agenda"
      badge={<Badge>Módulo não contratado</Badge>}
      description="Consulta eventos da agenda"
    />
  ),
};
export const TituloLongo: Story = {
  render: () => (
    <Linha
      checked
      icon={<Database className="h-5 w-5" />}
      title="Uma ferramenta com um nome extremamente longo que não cabe na largura disponível da linha"
      badge={<Badge>Indexado</Badge>}
      description="Descrição também muito longa para provar que o texto é cortado em uma linha só e não empurra o switch"
      action={<Button variant="outline" size="sm">Escolher</Button>}
    />
  ),
};
