import { ChevronLeft, ChevronRight } from "lucide-react";

type ProjectPaginationProps = {
  page: number;
  pageSize: number;
  totalProjects: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

const pageSizes = [6,10, 20, 50];

export default function ProjectPagination({
  page,
  pageSize,
  totalProjects,
  onPageChange,
  onPageSizeChange,
}: ProjectPaginationProps) {
  const pageCount = Math.ceil(totalProjects / pageSize);
  const firstProject = totalProjects === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastProject = Math.min(page * pageSize, totalProjects);

  return (
    <div className="flex flex-col gap-3 border-t border-gray-200 px-4 py-4 text-sm text-gray-600 dark:border-white/15 dark:text-gray-300 sm:flex-row sm:items-center sm:justify-between lg:px-6">
      <p aria-live="polite">
        Showing <span className="font-semibold text-primary">{firstProject}–{lastProject}</span>
        {" of "}<span className="font-semibold text-primary">{totalProjects}</span> projects
      </p>

      <div className="flex flex-wrap items-center gap-3 sm:justify-end">
        <label className="flex items-center gap-2 whitespace-nowrap">
          <span>Projects per page</span>
          <select
            aria-label="Projects per page"
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="min-h-9 rounded-md border border-gray-300 bg-white px-2 text-sm text-foreground dark:border-white/15 dark:bg-slate-900"
          >
            {pageSizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>

        <span className="whitespace-nowrap" aria-live="polite">
          Page {pageCount === 0 ? 0 : page} of {pageCount}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1 || pageCount === 0}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            className="grid size-9 place-items-center rounded-md border border-gray-300 bg-white text-foreground hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-slate-900 dark:hover:bg-white/10"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next page"
            disabled={pageCount === 0 || page >= pageCount}
            onClick={() => onPageChange(Math.min(pageCount, page + 1))}
            className="grid size-9 place-items-center rounded-md border border-gray-300 bg-white text-foreground hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-slate-900 dark:hover:bg-white/10"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
