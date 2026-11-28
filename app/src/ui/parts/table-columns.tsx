import { type TableColumn, tableColumnWidth } from "@home-expense/ui";

const MONTH_WIDTH = "var(--month-width)";

export const EXPENSE_COLUMNS: readonly TableColumn[] = [
  { label: "No.", width: 72, mobile: "hide" },
  { label: "説明", mobile: "title" },
  { label: "金額", width: 128, align: "end", mobile: "amount" },
  { label: "支払日", width: 120, mobile: "date" },
  { label: "属性名", mobile: "attribute" },
  { label: "分類", width: 96, mobile: "category" },
  {
    label: "編集",
    width: tableColumnWidth.rowActions,
    kind: "action",
    mobile: "actions",
  },
];

export const INCOME_COLUMNS: readonly TableColumn[] = [
  { label: "No.", width: 72, mobile: "hide" },
  { label: "説明", mobile: "title" },
  { label: "金額", width: 128, align: "end", mobile: "amount" },
  { label: "受取日", width: 120, mobile: "date" },
  { label: "属性名", mobile: "attribute" },
  {
    label: "編集",
    width: tableColumnWidth.rowActions,
    kind: "action",
    mobile: "actions",
  },
];

export const EXPENSE_ATTRIBUTE_COLUMNS: readonly TableColumn[] = [
  {
    ariaLabel: "並べ替え",
    width: tableColumnWidth.handle,
    kind: "action",
    mobile: "handle",
  },
  { label: "No.", width: 72, mobile: "hide" },
  { label: "属性名", mobile: "name" },
  { label: "分類", width: 96, mobile: "hide" },
  {
    label: "操作",
    width: tableColumnWidth.reorderActions,
    kind: "action",
    mobile: "menu",
  },
];

export const INCOME_ATTRIBUTE_COLUMNS: readonly TableColumn[] = [
  {
    ariaLabel: "並べ替え",
    width: tableColumnWidth.handle,
    kind: "action",
    mobile: "handle",
  },
  { label: "No.", width: 72, mobile: "hide" },
  { label: "属性名", mobile: "name" },
  {
    label: "操作",
    width: tableColumnWidth.reorderActions,
    kind: "action",
    mobile: "menu",
  },
];

export const ANNUAL_COLUMNS: readonly TableColumn[] = [
  { label: "月", width: MONTH_WIDTH },
  { label: "収入", align: "end", minWidth: 128 },
  { label: "支出", align: "end", minWidth: 128 },
  { label: "収支", align: "end", minWidth: 128 },
];
