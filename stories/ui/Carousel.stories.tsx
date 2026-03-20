import type { Meta, StoryObj } from "@storybook/react";
import { Carousel } from "@/components/ui/carousel";

const meta: Meta<typeof Carousel> = {
  title: "UI/Complex/Carousel",
  component: Carousel,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Carousel>;

const slides = [
  { id: 1, text: "Slide 1" },
  { id: 2, text: "Slide 2" },
  { id: 3, text: "Slide 3" },
  { id: 4, text: "Slide 4" },
  { id: 5, text: "Slide 5" },
];

export const Default: Story = {
  args: {
    showButtons: true,
    className: "w-full max-w-xs",
    previousProps: { className: "left-2" },
    nextProps: { className: "right-2" },
    items: slides.map((item) => (
      <div className="p-1" key={item.id}>
        <div className="flex aspect-video items-center justify-center rounded-xl border bg-slate-100 dark:bg-slate-800">
          <span className="text-3xl font-black text-slate-400">
            {item.text}
          </span>
        </div>
      </div>
    )),
  },
  render: (args) => (
    <div className="flex w-full justify-center p-12">
      <Carousel {...args} />
    </div>
  ),
};

export const AutoPlay: Story = {
  args: {
    autoPlay: true,
    showButtons: false,
    className: "w-full max-w-sm",
    items: slides.map((item) => (
      <div className="p-1" key={item.id}>
        <div className="bg-primary/10 border-primary/20 flex aspect-video items-center justify-center rounded-xl border">
          <span className="text-primary/40 text-3xl font-black">
            {item.text}
          </span>
        </div>
      </div>
    )),
  },
  render: (args) => (
    <div className="flex w-full justify-center p-12">
      <Carousel {...args} />
    </div>
  ),
};
