import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const meta = { title: "Builder/Tabs", component: Tabs } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Pílulas soltas (HCK-137, opção C): a ativa na cor do cliente. */
export const Padrao: Story = {
  render: () => (
    <Tabs defaultValue="tudo">
      <TabsList aria-label="Tipo de resultado">
        <TabsTrigger value="tudo">Tudo</TabsTrigger>
        <TabsTrigger value="pessoas">Pessoas</TabsTrigger>
        <TabsTrigger value="noticias">Notícias</TabsTrigger>
      </TabsList>
      <TabsContent value="tudo">Todos os resultados.</TabsContent>
      <TabsContent value="pessoas">Só pessoas.</TabsContent>
      <TabsContent value="noticias">Só notícias.</TabsContent>
    </Tabs>
  ),
};

/** Muitas abas: no celular a linha rola na horizontal, e a aba ativa fica à vista. */
export const MuitasAbas: Story = {
  render: () => (
    <Tabs defaultValue="a6" className="max-w-sm">
      <TabsList aria-label="Áreas">
        {["Comunicados", "Documentos", "Campanhas", "Reconhecimentos", "Galeria de mídia", "Arquivos"].map((nome, i) => (
          <TabsTrigger key={nome} value={`a${i + 1}`}>
            {nome}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  ),
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
