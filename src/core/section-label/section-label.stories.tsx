import type { Meta, StoryObj } from "@storybook/react-vite";

import { standardProps } from "../block-element/standard";
import { SectionLabel } from "./index";

const meta = { title: "Core/SectionLabel", component: SectionLabel } satisfies Meta<typeof SectionLabel>;
export default meta;
type Story = StoryObj<typeof meta>;
const base = standardProps("SectionLabel");

/** Como chega ao ser arrastada: Preenchida, "NOVA SEÇÃO", pequena. */
export const Padrao: Story = { args: base };
export const Contorno: Story = { args: { ...base, variant: "outline", text: "nossa história" } };
export const Suave: Story = { args: { ...base, variant: "soft", icon: "star", size: "md" } };
export const Centralizada: Story = { args: { ...base, align: "center" } };
