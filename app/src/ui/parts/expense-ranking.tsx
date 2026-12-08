import { BarList, Card } from "@home-expense/ui";
import type { ReactElement } from "react";
import type { BalanceStatistics } from "@/core/balance";

const EXPENSE_SERIES = [
  { id: "fixed", label: "固定費", color: "var(--color-chart-fixed)" },
  { id: "variable", label: "変動費", color: "var(--color-chart-variable)" },
];

interface Props {
  statistics: BalanceStatistics;
  empty: string;
  className?: string;
  scrollClassName?: string;
}

const ExpenseRanking = ({
  statistics: { fixedExpense, variableExpense, expenseTotal },
  empty,
  className,
  scrollClassName,
}: Props): ReactElement => {
  const ranking = [
    ...fixedExpense.items.map((item) => ({ ...item, series: "fixed" })),
    ...variableExpense.items.map((item) => ({ ...item, series: "variable" })),
  ]
    .filter(({ amount }) => amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .map(({ id, name, amount, series }) => ({
      id,
      label: name,
      value: amount,
      series,
    }));
  const list = (
    <BarList
      items={ranking}
      total={expenseTotal}
      series={EXPENSE_SERIES}
      empty={empty}
    />
  );
  return (
    <Card title="支出の多い順" className={className}>
      {scrollClassName === undefined ? (
        list
      ) : (
        <section
          className={scrollClassName}
          aria-label="支出の多い順の一覧"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: 中だけスクロールする領域を、キーボードでもスクロールできるようにする
          tabIndex={0}
        >
          {list}
        </section>
      )}
    </Card>
  );
};
export default ExpenseRanking;
