import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenuButton } from "./MenuButton";
import { NavBar } from "./NavBar";

const meta = {
  title: "Components/MenuButton",
  component: MenuButton,
  args: {
    expanded: false,
    controls: "site-menu",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/k99TXVIrWbQ9YYSNBnbaFW/?node-id=2575-6576",
    },
  },
  globals: {
    backgrounds: { value: "background" },
  },
  decorators: [
    (Story, { args }) => (
      <>
        <Story />
        <nav id="site-menu" aria-label="メインメニュー" hidden={!args.expanded}>
          <p>メニューの中身</p>
        </nav>
      </>
    ),
  ],
} satisfies Meta<typeof MenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Expanded: Story = {
  args: { expanded: true },
};

export const InNavBar: Story = {
  render: (args) => (
    <div style={{ width: 811 }}>
      <NavBar title="家計簿" start={<MenuButton {...args} />} />
    </div>
  ),
};
