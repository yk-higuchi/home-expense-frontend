import type { ButtonHTMLAttributes, ReactElement } from "react";

import { MenuIcon } from "../icons/icons";
import styles from "./MenuButton.module.css";

export interface MenuButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> {
  expanded: boolean;
  controls: string;
  label?: string;
}

export const MenuButton = ({
  expanded,
  controls,
  label = "メニュー",
  className,
  ...rest
}: MenuButtonProps): ReactElement => (
  <button
    type="button"
    className={[styles.button, className].filter(Boolean).join(" ")}
    aria-expanded={expanded}
    aria-controls={controls}
    {...rest}
  >
    <MenuIcon size={20} />
    <span>{label}</span>
  </button>
);
