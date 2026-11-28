import type { Meta, StoryObj } from "@storybook/react-vite";

import { BackToTop } from "./BackToTop";

const meta = {
  title: "Components/BackToTop",
  component: BackToTop,
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/k99TXVIrWbQ9YYSNBnbaFW/?node-id=2538-6084",
    },
  },
  args: {
    watch: "#back-to-top-sentinel",
  },
  decorators: [
    (Story) => (
      <div style={{ position: "relative", minHeight: 240 }}>
        <div
          id="back-to-top-sentinel"
          style={{ position: "absolute", top: -1000 }}
        />
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BackToTop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
