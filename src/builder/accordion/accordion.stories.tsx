import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "../../core/accordion";
import { AccordionContent, AccordionItem, AccordionTrigger } from "./index";

const meta = { title: "Builder/Accordion", component: Accordion, args: { type: "single" as const, collapsible: true } } satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Blocos: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="m1">
      <AccordionItem value="m1">
        <AccordionTrigger>1. Fundamentos da liderança</AccordionTrigger>
        <AccordionContent>3 aulas</AccordionContent>
      </AccordionItem>
      <AccordionItem value="m2">
        <AccordionTrigger>2. Conversas difíceis</AccordionTrigger>
        <AccordionContent>4 aulas</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
