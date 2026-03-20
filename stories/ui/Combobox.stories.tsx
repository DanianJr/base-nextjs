import type { Meta, StoryObj } from "@storybook/react";
import { Combobox } from "@/components/ui/combobox";

const meta: Meta<typeof Combobox> = {
  title: "UI/Form/Combobox",
  component: Combobox,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Combobox>;

const options = [
  { label: "Next.js", value: "nextjs" },
  { label: "SvelteKit", value: "svelte" },
  { label: "Nuxt.js", value: "nuxt" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
];

export const Default: Story = {
  args: {
    placeholder: "Select framework...",
    options,
  },
  render: (args) => (
    <div className="flex h-[300px] w-full justify-center pt-10">
      <Combobox {...args} />
    </div>
  ),
};

export const WithSearch: Story = {
  args: {
    placeholder: "Search framework...",
    isSearch: true,
    options,
  },
  render: (args) => (
    <div className="flex h-[300px] w-full justify-center pt-10">
      <Combobox {...args} />
    </div>
  ),
};

export const CustomTrigger: Story = {
  args: {
    placeholder: "Select framework...",
    options,
    className: "w-[300px] border-primary",
  },
  render: (args) => (
    <div className="flex h-[300px] w-full justify-center pt-10">
      <Combobox {...args} />
    </div>
  ),
};
