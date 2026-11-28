"use client";

import {
  DragHandle,
  SortableRowActions,
  SortableStatus,
  Table,
  TableBody,
  TableCell,
  TableColumnsHead,
  TableEmpty,
  TableRow,
  Toast,
  tableColumnsProps,
  useSortableList,
  useToast,
} from "@home-expense/ui";
import type { ReactElement } from "react";
import type { IncomeAttributes } from "@/core/income-attribute";
import {
  deleteIncomeAttribute,
  loadIncomeAttributeForDelete,
  reorderIncomeAttributes,
} from "@/server/actions/income-attribute";
import { useOptimisticDelete } from "@/ui/hooks/use-optimistic-delete";
import {
  REORDER_SAVING_NOTICE,
  useOptimisticReorder,
} from "@/ui/hooks/use-optimistic-reorder";
import { useSavedHighlight } from "@/ui/hooks/use-saved-highlight";
import DeleteDialog from "@/ui/parts/delete-dialog";
import { useListNavigation } from "@/ui/parts/list-frame";
import { usePageTransition } from "@/ui/parts/page-transition";
import { INCOME_ATTRIBUTE_COLUMNS } from "@/ui/parts/table-columns";

interface Props {
  incomeAttributes: IncomeAttributes;
  version: string;
  savedId?: string;
}

const IncomeAttributeTable = ({
  incomeAttributes,
  version,
  savedId,
}: Props): ReactElement => {
  const { navigate } = usePageTransition();
  const { isPending: loading } = useListNavigation();
  const onEdit = (id: string): void => {
    navigate(`/income-attribute/${id}`);
  };
  const saved = useSavedHighlight(savedId, incomeAttributes, (row) => row.name);
  const toast = useToast(saved.notice);
  const reordering = useOptimisticReorder({
    source: incomeAttributes,
    version,
    save: (move) => reorderIncomeAttributes({ ...move }),
    onError: toast.error,
    onSuccess: toast.clear,
  });
  const { rows, requestDelete, dialogProps } = useOptimisticDelete(
    reordering.rows,
    (row) => row.name,
    toast,
    loadIncomeAttributeForDelete,
  );
  const { handleProps, rowProps, canMove, moveBy, announcement } =
    useSortableList({
      items: rows,
      getId: (row) => row.id ?? "",
      getLabel: (row) => row.name,
      onReorder: reordering.reorder,
      disabled: reordering.isPending || loading,
    });

  return (
    <>
      <Table
        {...tableColumnsProps(INCOME_ATTRIBUTE_COLUMNS)}
        loading={loading}
        stickyHeader
      >
        <TableColumnsHead columns={INCOME_ATTRIBUTE_COLUMNS} />
        <TableBody>
          {rows.length === 0 && <TableEmpty colSpan={4} />}
          {rows.map((row, index) => (
            <TableRow
              key={row.id ?? index}
              {...rowProps(row)}
              id={`row-${row.id}`}
              highlighted={saved.highlightedId === row.id}
            >
              <TableCell mobile="handle">
                <DragHandle {...handleProps(row)} />
              </TableCell>
              <TableCell mobile="hide">{index + 1}</TableCell>
              <TableCell mobile="name">{row.name}</TableCell>
              <TableCell mobile="menu">
                <SortableRowActions
                  label={row.name}
                  canMoveUp={canMove(row, -1)}
                  canMoveDown={canMove(row, 1)}
                  onMoveUp={() => moveBy(row, -1)}
                  onMoveDown={() => moveBy(row, 1)}
                  onEdit={row.id ? () => onEdit(row.id ?? "") : undefined}
                  onDelete={
                    row.id ? () => requestDelete(row.id ?? "") : undefined
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <SortableStatus message={announcement} />
      <Toast
        notice={reordering.isPending ? REORDER_SAVING_NOTICE : toast.notice}
      />
      <DeleteDialog
        {...dialogProps}
        title="収入属性の削除"
        idFieldName="incomeAttributeId"
        action={deleteIncomeAttribute}
      />
    </>
  );
};
export default IncomeAttributeTable;
