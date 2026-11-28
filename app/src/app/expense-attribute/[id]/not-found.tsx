import { ButtonLink, FormLayout, LoadError } from "@home-expense/ui";
import Link from "next/link";
import type { ReactElement } from "react";
import { PageHeading } from "@/ui/parts/page-heading";

const NotFound = (): ReactElement => (
  <FormLayout>
    <PageHeading>支出属性が見つかりません</PageHeading>
    <LoadError
      message="この支出属性は見つかりませんでした。削除された可能性があります。"
      action={
        <ButtonLink href="/expense-attribute" linkComponent={Link}>
          支出属性の一覧に戻る
        </ButtonLink>
      }
    />
  </FormLayout>
);
export default NotFound;
