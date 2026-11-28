import { FormActions as FormActionsBase } from "@home-expense/ui";
import Link from "next/link";
import type { ReactElement, ReactNode } from "react";

export const listHref = (path: string, query?: string): string =>
  query ? `${path}?${query}` : path;

const FormActions = ({
  backHref,
  children,
}: {
  backHref: string;
  children: ReactNode;
}): ReactElement => (
  <FormActionsBase backHref={backHref} linkComponent={Link}>
    {children}
  </FormActionsBase>
);
export default FormActions;
