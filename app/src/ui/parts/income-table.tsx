"use client";

import {
  Amount,
  Table,
  TableActions,
  TableBody,
  TableCell,
  TableColumnsHead,
  TableEmpty,
  TableRow,
  Toast,
  tableColumnsProps,
  useToast,
} from "@home-expense/ui";
import { useSearchParams } from "next/navigation";
import type { ReactElement, ReactNode } from "react";
import type { Incomes } from "@/core/income";
import type { Pagination } from "@/core/pagination";
import { deleteIncome, loadIncomeForDelete } from "@/server/actions/income";
import { useEmptyPageFallback } from "@/ui/hooks/use-empty-page-fallback";
import { useOptimisticDelete } from "@/ui/hooks/use-optimistic-delete";
import { useSavedHighlight } from "@/ui/hooks/use-saved-highlight";
import DeleteDialog from "@/ui/parts/delete-dialog";
import { useListNavigation } from "@/ui/parts/list-frame";
import { usePageTransition } from "@/ui/parts/page-transition";
import { INCOME_COLUMNS } from "@/ui/parts/table-columns";

interface Props {
  incomes: Incomes;
  pagination: Pagination;
  footer?: ReactNode;
  savedId?: string;
}

const IncomeTable = ({
  incomes,
  pagination,
  footer,
  savedId,
}: Props): ReactElement => {
  const { navigate } = usePageTransition();
  const searchParams = useSearchParams();
  const { isPending: loading } = useListNavigation();
  const onEdit = (id: string): void => {
    navigate(
      `/income/${id}?${new URLSearchParams({ from: searchParams.toString() })}`,
    );
  };
  const saved = useSavedHighlight(savedId, incomes, (row) => row.description);
  const toast = useToast(saved.notice);
  const {
    rows: optimisticIncomes,
    requestDelete,
    dialogProps,
  } = useOptimisticDelete(
    incomes,
    (row) => row.description,
    toast,
    loadIncomeForDelete,
  );
  const { page, perPage } = pagination.current;
  useEmptyPageFallback("/income", incomes.length, page);

  return (
    <>
      <Table
        {...tableColumnsProps(INCOME_COLUMNS)}
        footer={footer}
        loading={loading}
        stickyHeader
      >
        <TableColumnsHead columns={INCOME_COLUMNS} />
        <TableBody>
          {optimisticIncomes.length === 0 && <TableEmpty colSpan={6} />}
          {optimisticIncomes.map(
            (
              { id, description, amount, attributeName, receiveDate },
              index,
            ) => {
              const no = index + 1 + (page - 1) * perPage;
              return (
                <TableRow
                  key={id ?? no}
                  id={`row-${id}`}
                  highlighted={saved.highlightedId === id}
                >
                  <TableCell mobile="hide">{no}</TableCell>
                  <TableCell mobile="title">{description}</TableCell>
                  <TableCell align="end" mobile="amount">
                    <Amount value={amount} />
                  </TableCell>
                  <TableCell mobile="date">{receiveDate}</TableCell>
                  <TableCell mobile="attribute">{attributeName}</TableCell>
                  <TableCell mobile="actions">
                    {id && (
                      <TableActions
                        onEdit={() => onEdit(id)}
                        onDelete={() => requestDelete(id)}
                        editLabel={`${description}を編集`}
                        deleteLabel={`${description}を削除`}
                      />
                    )}
                  </TableCell>
                </TableRow>
              );
            },
          )}
        </TableBody>
      </Table>
      <Toast notice={toast.notice} />
      <DeleteDialog
        {...dialogProps}
        title="収入の削除"
        idFieldName="incomeId"
        action={deleteIncome}
      />
    </>
  );
};
export default IncomeTable;
