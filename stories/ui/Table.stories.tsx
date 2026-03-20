import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "@/components/ui/table";

const meta: Meta<typeof Table> = {
  title: "UI/Data/Table",
  component: Table,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Table>;

type Invoice = {
  invoice: string;
  status: string;
  method: string;
  amount: string;
};

const tableData: Invoice[] = [
  {
    invoice: "INV001",
    status: "Paid",
    method: "Credit Card",
    amount: "$250.00",
  },
  {
    invoice: "INV002",
    status: "Pending",
    method: "PayPal",
    amount: "$150.00",
  },
  {
    invoice: "INV003",
    status: "Unpaid",
    method: "Bank Transfer",
    amount: "$350.00",
  },
];

export const Default: Story = {
  args: {
    data: tableData,
    columns: [
      {
        label: "Invoice",
        key: "invoice",
        render: (value) => (
          <span className="font-medium">{value as string}</span>
        ),
      },
      { label: "Status", key: "status" },
      { label: "Method", key: "method" },
      {
        label: "Amount",
        key: "amount",
        render: (value) => <div className="text-right">{value as string}</div>,
      },
    ],
  },
  render: (args) => (
    <div className="border-ring mx-auto max-w-2xl overflow-hidden rounded-xl border">
      <Table {...args} />
    </div>
  ),
};
