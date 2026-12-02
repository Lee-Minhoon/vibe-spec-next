"use client";

import {
  type ColumnDef,
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  functionalUpdate,
  type PaginationState,
  type RowData,
  rowPaginationFeature,
  rowSortingFeature,
  type SortingState,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { cn } from "cn";
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

type DataTableFeatures = typeof dataTableFeatures;

type DataTableColumn<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  // biome-ignore lint/suspicious/noExplicitAny: each column carries its own value type
  any
>;

function createDataTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>();
}

const sortIcons = {
  asc: ArrowUpIcon,
  desc: ArrowDownIcon,
  none: ChevronsUpDownIcon,
};

const ariaSortValues = {
  asc: "ascending",
  desc: "descending",
  none: "none",
} as const;

type DataTableManualState = {
  rowCount: number;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
  sorting: SortingState;
  onSortingChange: (sorting: SortingState) => void;
};

type DataTableProps<TData extends RowData> = {
  columns: DataTableColumn<TData>[];
  data: TData[];
  pageSize?: number;
  emptyMessage?: React.ReactNode;
  className?: string;
  manual?: DataTableManualState;
  onRowClick?: (row: TData) => void;
};

const INTERACTIVE_SELECTOR = "a, button, input, select, textarea, label";

function isPlainRowClick(event: React.MouseEvent<HTMLTableRowElement>) {
  const startedOnControl =
    event.target instanceof Element &&
    event.target.closest(INTERACTIVE_SELECTOR) !== null;
  const isSelectingText = Boolean(window.getSelection()?.toString());

  return !startedOnControl && !isSelectingText;
}

function DataTable<TData extends RowData>({
  columns,
  data,
  pageSize = 10,
  emptyMessage,
  className,
  manual,
  onRowClick,
}: DataTableProps<TData>) {
  const t = useTranslations("DataTable");
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    initialState: { pagination: { pageIndex: 0, pageSize } },
    ...(manual && {
      manualPagination: true,
      manualSorting: true,
      rowCount: manual.rowCount,
      state: { pagination: manual.pagination, sorting: manual.sorting },
      onPaginationChange: (updater) =>
        manual.onPaginationChange(functionalUpdate(updater, manual.pagination)),
      onSortingChange: (updater) =>
        manual.onSortingChange(functionalUpdate(updater, manual.sorting)),
    }),
  });

  const rows = table.getRowModel().rows;
  const pageCount = table.getPageCount();
  const { pageIndex } = table.state.pagination;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sortDirection = header.column.getIsSorted() || "none";
                  const SortIcon = sortIcons[sortDirection];

                  if (header.isPlaceholder) {
                    return <TableHead key={header.id} />;
                  }

                  if (!header.column.getCanSort()) {
                    return (
                      <TableHead key={header.id} colSpan={header.colSpan}>
                        <table.FlexRender header={header} />
                      </TableHead>
                    );
                  }

                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      aria-sort={ariaSortValues[sortDirection]}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-2"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                        <SortIcon data-icon="inline-end" />
                      </Button>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={cn(onRowClick && "cursor-pointer")}
                  onClick={
                    onRowClick &&
                    ((event) => {
                      if (isPlainRowClick(event)) {
                        onRowClick(row.original);
                      }
                    })
                  }
                >
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllLeafColumns().length}
                  className="h-24 text-center text-muted-foreground"
                >
                  {emptyMessage ?? t("empty")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {t("rowCount", { count: table.getRowCount() })}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground">
            {t("page", {
              page: pageCount === 0 ? 0 : pageIndex + 1,
              pageCount,
            })}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            {t("previous")}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            {t("next")}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { createDataTableColumnHelper, DataTable, dataTableFeatures };
export type {
  DataTableColumn,
  DataTableFeatures,
  DataTableManualState,
  DataTableProps,
};
