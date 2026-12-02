import { PageContainer } from "@/components/page-container";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

type StatusScreenProps = {
  title: string;
  description: string;
  action: React.ReactNode;
};

function StatusScreen({ title, description, action }: StatusScreenProps) {
  return (
    <PageContainer centered>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{title}</EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>{action}</EmptyContent>
      </Empty>
    </PageContainer>
  );
}

export { StatusScreen };
