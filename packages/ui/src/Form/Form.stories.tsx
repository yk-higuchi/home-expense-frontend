import type { Meta, StoryObj } from "@storybook/react-vite";

import { Select } from "../Select/Select";
import { TextInput } from "../TextInput/TextInput";
import { Form, FormActions } from "./Form";

const meta = {
  title: "Components/Form",
  component: Form,
  args: {
    noValidate: true,
    onSubmit: (event) => event.preventDefault(),
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form {...args}>
      <TextInput label="属性名" name="name" required />
      <Select label="分類" name="category">
        <option value="固定費">固定費</option>
        <option value="変動費">変動費</option>
      </Select>
      <FormActions backHref="#">登録</FormActions>
    </Form>
  ),
};
