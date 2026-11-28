import { VisuallyHidden } from "@home-expense/ui";
import type { ReactElement, ReactNode } from "react";

export const PageHeading = ({
  children,
}: {
  children: ReactNode;
}): ReactElement => <VisuallyHidden as="h1">{children}</VisuallyHidden>;

export const withHeading =
  <P,>(
    title: string,
    Page: (props: P) => ReactElement | Promise<ReactElement>,
  ) =>
  async (props: P): Promise<ReactElement> => (
    <>
      <PageHeading>{title}</PageHeading>
      {await Page(props)}
    </>
  );
