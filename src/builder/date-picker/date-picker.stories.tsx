import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DatePicker } from "./index";

const meta = {
  title: "Builder/DatePicker",
  component: DatePicker,
  args: { label: "Data de início", value: null, onChange: () => undefined },
  decorators: [(Story) => <div className="w-96 max-w-full"><Story /></div>],
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Só a data, como no core: dd/mm/aaaa, com calendário. */
export const SoData: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string | null>("2026-10-12");
    return <DatePicker {...args} value={value} onChange={setValue} />;
  },
};

/** Com `withTime`, a hora (`HH:mm`) fica ao lado, em valor separado. */
export const ComHora: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string | null>("2026-10-12");
    const [time, setTime] = React.useState<string | null>("09:30");
    return <DatePicker {...args} withTime value={value} onChange={setValue} time={time} onTimeChange={setTime} />;
  },
};

export const ComErro: Story = {
  args: { withTime: true, error: "Informe a data de início." },
};
