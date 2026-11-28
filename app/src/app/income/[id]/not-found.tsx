import { ButtonLink, FormLayout, LoadError } from "@home-expense/ui";
import Link from "next/link";
import type { ReactElement } from "react";
import { PageHeading } from "@/ui/parts/page-heading";

const NotFound = (): ReactElement => (
  <FormLayout>
    <PageHeading>収入が見つかりません</PageHeading>
    <LoadError
      message="この収入は見つかりませんでした。削除された可能性があります。"
      action={
        <ButtonLink href="/income" linkComponent={Link}>
          収入の一覧に戻る
        </ButtonLink>
      }
    />
  </FormLayout>
);
export default NotFound;
