import type { Meta, StoryObj } from "@storybook/react-vite";

import { DetailList } from "./DetailList";

const meta = {
  title: "Components/DetailList",
  component: DetailList,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/k99TXVIrWbQ9YYSNBnbaFW/?node-id=2023-433",
    },
  },
  args: {
    items: [
      { label: "説明", value: "家賃" },
      { label: "金額", value: "80,000円" },
      { label: "支払日", value: "2026-03-27" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: 402 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DetailList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: { loading: true },
};
