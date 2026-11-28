"use client";

import type { ReactElement } from "react";

import { ActionMenu } from "../ActionMenu/ActionMenu";
import { TableActions } from "../Table/TableActions";
import { ReorderButtons } from "./Sortable";
import styles from "./SortableRowActions.module.css";

export interface SortableRowActionsProps {
  label: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const SortableRowActions = ({
  label,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
}: SortableRowActionsProps): ReactElement => (
  <>
    <div className={styles.desktop}>
      <ReorderButtons
        label={label}
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        canMoveUp={canMoveUp}
        canMoveDown={canMoveDown}
      />
      {onEdit && onDelete && (
        <TableActions
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel={`${label}を編集`}
          deleteLabel={`${label}を削除`}
        />
      )}
    </div>
    <span className={styles.mobile}>
      <ActionMenu
        label={`${label}の操作`}
        items={[
          { label: "上へ移動", onSelect: onMoveUp, disabled: !canMoveUp },
          { label: "下へ移動", onSelect: onMoveDown, disabled: !canMoveDown },
          ...(onEdit && onDelete
            ? [
                { label: "編集", onSelect: onEdit },
                { label: "削除", onSelect: onDelete, tone: "danger" as const },
              ]
            : []),
        ]}
      />
    </span>
  </>
);
