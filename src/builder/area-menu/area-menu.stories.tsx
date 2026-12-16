import type { Meta, StoryObj } from "@storybook/react-vite";
import { MessageSquare, Shield, User } from "lucide-react";
import { AreaMenu, AreaMenuGroup, AreaMenuItem } from "./index";

const meta = { title: "Builder/AreaMenu", component: AreaMenu } satisfies Meta<typeof AreaMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Ícone e texto, com o ativo em tom suave da cor do cliente (HCK-137, opção A). */
export const Padrao: Story = {
  render: () => (
    <AreaMenu aria-label="Seções do perfil" className="w-[250px]">
      <AreaMenuItem icon={<User />} active>
        Sobre
      </AreaMenuItem>
      <AreaMenuItem icon={<MessageSquare />}>Mural</AreaMenuItem>
      <AreaMenuGroup title="Segurança">
        <AreaMenuItem icon={<Shield />}>Senha e acesso</AreaMenuItem>
      </AreaMenuGroup>
    </AreaMenu>
  ),
};

/** No portal, o item é o `Link` do Next: `<AreaMenuItem asChild><Link href="...">Sobre</Link></AreaMenuItem>`. */
export const ComoLink: Story = {
  render: () => (
    <AreaMenu aria-label="Seções" className="w-[250px]">
      <AreaMenuItem asChild icon={<User />} active>
        <a href="#">Sobre</a>
      </AreaMenuItem>
      <AreaMenuItem asChild icon={<MessageSquare />}>
        <a href="#">Mural</a>
      </AreaMenuItem>
    </AreaMenu>
  ),
};
