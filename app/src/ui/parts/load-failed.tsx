import { FormLayout, LoadError } from "@home-expense/ui";
import type { ReactElement } from "react";
import RetryButton from "@/ui/parts/retry-button";

export const LoadFailed = (): ReactElement => (
  <LoadError action={<RetryButton />} />
);

export const FormLoadFailed = (): ReactElement => (
  <FormLayout>
    <LoadFailed />
  </FormLayout>
);
