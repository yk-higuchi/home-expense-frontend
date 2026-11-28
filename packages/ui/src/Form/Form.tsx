import type {
  ComponentPropsWithRef,
  ComponentType,
  ReactElement,
  ReactNode,
} from "react";

import {
  ButtonLink,
  type ButtonLinkComponentProps,
} from "../Button/ButtonLink";
import { SubmitButton } from "../SubmitButton/SubmitButton";
import styles from "./Form.module.css";

const cx = (...names: (string | undefined)[]): string =>
  names.filter(Boolean).join(" ");

export type FormProps = ComponentPropsWithRef<"form">;

export const Form = ({ className, ...rest }: FormProps): ReactElement => (
  <form className={cx(styles.formStyle, className)} {...rest} />
);

export type FormLayoutProps = ComponentPropsWithRef<"div">;

export const FormLayout = ({
  className,
  ...rest
}: FormLayoutProps): ReactElement => (
  <div className={cx(styles.formStyle, className)} {...rest} />
);

export interface FormActionsProps {
  backHref: string;
  backLabel?: string;
  children: ReactNode;
  linkComponent?: ComponentType<ButtonLinkComponentProps>;
}

export const FormActions = ({
  backHref,
  backLabel = "一覧に戻る",
  children,
  linkComponent,
}: FormActionsProps): ReactElement => (
  <div className={styles.actions}>
    <ButtonLink
      href={backHref}
      variant="secondary"
      linkComponent={linkComponent}
      className={styles.action}
    >
      {backLabel}
    </ButtonLink>
    <SubmitButton className={styles.action}>{children}</SubmitButton>
  </div>
);
