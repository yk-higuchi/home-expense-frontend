import type { ElementType, HTMLAttributes, ReactElement } from "react";

import styles from "./VisuallyHidden.module.css";

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

export const VisuallyHidden = ({
  as: Element = "span",
  className,
  ...rest
}: VisuallyHiddenProps): ReactElement => (
  <Element
    className={[styles.hidden, className].filter(Boolean).join(" ")}
    {...rest}
  />
);
