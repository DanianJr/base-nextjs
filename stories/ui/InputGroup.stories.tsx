import type { Meta, StoryObj } from "@storybook/react";
import { Mail, Search, MapPin } from "lucide-react";
import { InputGroup } from "@/components/ui/input-group";

const meta: Meta<typeof InputGroup> = {
  title: "UI/Form/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputGroup>;

export const Default: Story = {
  args: {
    placeholder: "Search...",
    icon: <Search className="size-4" />,
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "Enter email",
    icon: <Mail className="size-4" />,
  },
};

export const Location: Story = {
  args: {
    placeholder: "Find location",
    icon: <MapPin className="size-4" />,
  },
};

export const CustomContainer: Story = {
  args: {
    placeholder: "Custom styling",
    icon: <Search className="text-primary size-4" />,
    className: "border-primary/50 bg-primary/5 shadow-sm",
  },
};
