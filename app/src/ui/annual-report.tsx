import {
  Amount,
  Card,
  SummaryList,
  SummaryRow,
  Table,
  TableBody,
  TableCell,
  TableColumnsHead,
  TableRow,
  tableColumnsProps,
} from "@home-expense/ui";
import type { ReactElement } from "react";
import {
  type BalancePoint,
  type BalanceStatistics,
  monthLabel,
} from "@/core/balance";
import BalanceChart from "@/ui/parts/balance-chart";
import ExpenseRanking from "@/ui/parts/expense-ranking";
import { LoadFailed } from "@/ui/parts/load-failed";
import PeriodFilterFrame from "@/ui/parts/period-filter-frame";
import { ANNUAL_COLUMNS } from "@/ui/parts/table-columns";
import style from "./annual-report.module.css";

interface Props {
  year: number;
  report: { statistics: BalanceStatistics; series: BalancePoint[] } | null;
}

const AnnualReport = ({ year, report }: Props): ReactElement => {
  const classes = {
    page: style.page,
    content: style.content,
    pending: style.pending,
  };
  if (report === null) {
    return (
      <PeriodFilterFrame path="/annual-report" year={year} classes={classes}>
        <LoadFailed />
      </PeriodFilterFrame>
    );
  }
  const { statistics, series } = report;
  return (
    <PeriodFilterFrame path="/annual-report" year={year} classes={classes}>
      <SummaryList>
        <SummaryRow
          label="収入合計"
          amount={<Amount value={statistics.income.total} />}
        />
        <SummaryRow
          label="支出合計"
          amount={<Amount value={statistics.expenseTotal} />}
        />
        <SummaryRow
          label="収支合計"
          amount={<Amount value={statistics.net} />}
        />
      </SummaryList>
      <BalanceChart title="月別の推移" points={series} showTable={false} />
      <ExpenseRanking
        statistics={statistics}
        empty="この年の支出はありません"
      />
      <Card title="月別の収支">
        <Table
          variant="plain"
          {...tableColumnsProps(ANNUAL_COLUMNS)}
          layout="fit"
          className={style.monthly}
        >
          <TableColumnsHead columns={ANNUAL_COLUMNS} />
          <TableBody>
            {series.map((point) => (
              <TableRow key={point.from}>
                <TableCell>{monthLabel(point.from)}</TableCell>
                <TableCell align="end">
                  <Amount value={point.incomeTotal} />
                </TableCell>
                <TableCell align="end">
                  <Amount value={point.expenseTotal} />
                </TableCell>
                <TableCell align="end">
                  <Amount value={point.net} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </PeriodFilterFrame>
  );
};
export default AnnualReport;
