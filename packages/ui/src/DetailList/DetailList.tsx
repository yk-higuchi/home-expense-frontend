import type { ReactElement, ReactNode } from "react";

import styles from "./DetailList.module.css";

export interface DetailListItem {
  label: string;
  value: ReactNode;
}

export interface DetailListProps {
  items?: readonly DetailListItem[];
  loading?: boolean;
  loadingText?: string;
}

export const DetailList = ({
  items = [],
  loading = false,
  loadingText = "読み込み中…",
}: DetailListProps): ReactElement =>
  loading ? (
    <p className={styles.loading}>{loadingText}</p>
  ) : (
    <dl className={styles.list}>
      {items.map(({ label, value }) => (
        <div key={label} className={styles.item}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
