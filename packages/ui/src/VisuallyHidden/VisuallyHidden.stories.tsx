import type { Meta, StoryObj } from "@storybook/react-vite";

import { VisuallyHidden } from "./VisuallyHidden";

const meta = {
  title: "Components/VisuallyHidden",
  component: VisuallyHidden,
  args: {
    as: "h1",
    children: "支出",
  },
} satisfies Meta<typeof VisuallyHidden>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
