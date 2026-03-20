import { type ComponentProps, type ReactNode } from "react";

export type TableColumn<T> = {
  label: string;
  key: keyof T | string;
  render?: (value: unknown, row: T, key: string) => ReactNode;
};

export interface TableProps<T> extends Omit<
  ComponentProps<"table">,
  "children"
> {
  columns: TableColumn<T>[];
  data: T[];
}
