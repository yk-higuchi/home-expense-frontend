import type { CSSProperties, ReactElement, ReactNode } from "react";

import { Skeleton } from "../Skeleton/Skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  type TableLayout,
  type TableMobileArea,
  type TableProps,
  TableRow,
} from "./Table";

export interface TableColumn {
  label?: string;
  ariaLabel?: string;
  width?: number | string;
  minWidth?: number;
  align?: "start" | "end";
  kind?: "text" | "action";
  mobile?: TableMobileArea;
}

const FLEX_MIN_WIDTH = 100;

export const tableColumnWidth = {
  handle: "var(--handle-width)",
  rowActions: "var(--row-actions-width)",
  reorderActions: "var(--reorder-actions-width)",
} as const;

export const tableColumnsProps = (
  columns: readonly TableColumn[],
): { layout: TableLayout; style: CSSProperties } => {
  const fixed = columns.reduce(
    (sum, column) =>
      typeof column.width === "number"
        ? sum + column.width
        : column.width === undefined
          ? sum + (column.minWidth ?? FLEX_MIN_WIDTH)
          : sum,
    0,
  );
  const variables = columns.flatMap((column) =>
    typeof column.width === "string" ? [column.width] : [],
  );
  const layout: TableLayout = columns.some(
    (column) => column.mobile === "handle",
  )
    ? "compact"
    : columns.some((column) => column.mobile !== undefined)
      ? "stacked"
      : "columns";
  return {
    layout,
    style: {
      "--table-min-width": `calc(${[`${fixed}px`, ...variables].join(" + ")})`,
    } as CSSProperties,
  };
};

export interface TableColumnsHeadProps {
  columns: readonly TableColumn[];
}

export const TableColumnsHead = ({
  columns,
}: TableColumnsHeadProps): ReactElement => (
  <TableHead>
    <TableRow>
      {columns.map((column, index) => (
        <TableHeaderCell
          // biome-ignore lint/suspicious/noArrayIndexKey: 列の並びは固定
          key={index}
          width={column.width}
          align={column.align}
          aria-label={column.ariaLabel}
        >
          {column.label}
        </TableHeaderCell>
      ))}
    </TableRow>
  </TableHead>
);

export interface TableSkeletonProps extends Omit<TableProps, "children"> {
  columns: readonly TableColumn[];
  rows?: number;
}

export const TableSkeleton = ({
  columns,
  rows = 5,
  ...rest
}: TableSkeletonProps): ReactElement => (
  <Table {...tableColumnsProps(columns)} {...rest}>
    <TableColumnsHead columns={columns} />
    <TableBody>
      {Array.from({ length: rows }, (_, row) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 中身のない行
        <TableRow key={row}>
          {columns.map((column, index) => (
            <TableCell
              // biome-ignore lint/suspicious/noArrayIndexKey: 列の並びは固定
              key={index}
              align={column.align}
              mobile={column.mobile}
            >
              {column.kind !== "action" && <Skeleton />}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export interface TableErrorProps extends Omit<TableProps, "children"> {
  columns: readonly TableColumn[];
  children: ReactNode;
}

export const TableError = ({
  columns,
  children,
  ...rest
}: TableErrorProps): ReactElement => (
  <Table {...tableColumnsProps(columns)} {...rest}>
    <TableColumnsHead columns={columns} />
    <TableBody>
      <TableRow>
        <TableCell colSpan={columns.length}>{children}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
