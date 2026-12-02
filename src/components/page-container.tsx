import { cn } from "cn";

const pageWidthClassName = "mx-auto w-full max-w-3xl";

type PageContainerProps = React.ComponentProps<"main"> & {
  centered?: boolean;
};

function PageContainer({
  centered = false,
  className,
  ...props
}: PageContainerProps) {
  return (
    <main
      className={cn(
        "flex flex-1 p-4",
        centered
          ? "items-center justify-center"
          : [pageWidthClassName, "flex-col gap-4"],
        className,
      )}
      {...props}
    />
  );
}

export { PageContainer, pageWidthClassName };
