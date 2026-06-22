import React, { useState, useMemo } from "react";

export interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (value: any, row: T) => React.ReactNode;
}

export interface FilterConfig<T> {
  key: keyof T | string;
  label: string;
  options: { label: string; value: string }[];
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchKeys?: (keyof T | string)[];
  searchPlaceholder?: string;
  filters?: FilterConfig<T>[];
  pageSize?: number;
  isLoading?: boolean;
  emptyStateMessage?: string;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  searchKeys = [],
  searchPlaceholder = "Search...",
  filters = [],
  pageSize = 10,
  isLoading = false,
  emptyStateMessage = "No data found",
}: TableProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(1);

  // Helper to access nested object properties
  const getNestedValue = (obj: any, path: string) => {
    return path.split(".").reduce((acc, part) => acc && acc[part], obj);
  };

  // Filter and Search data
  const filteredData = useMemo(() => {
    let result = [...data];

    // Search query matching
    if (searchQuery.trim() !== "" && searchKeys.length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter((row) =>
        searchKeys.some((key) => {
          const val = getNestedValue(row, key as string);
          return (
            val !== undefined &&
            val !== null &&
            String(val).toLowerCase().includes(query)
          );
        }),
      );
    }

    // Filter matching
    Object.entries(activeFilters).forEach(([filterKey, filterValue]) => {
      if (filterValue !== "") {
        result = result.filter((row) => {
          const val = getNestedValue(row, filterKey);
          return String(val) === filterValue;
        });
      }
    });

    return result;
  }, [data, searchQuery, searchKeys, activeFilters]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredData.length);

  return (
    <div className="flex flex-col gap-4 w-full bg-white rounded-lg shadow border border-gray-200 p-4">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {searchKeys.length > 0 && (
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500 focus:border-slate-500"
            />
          </div>
        )}

        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <select
                key={filter.key as string}
                value={activeFilters[filter.key as string] || ""}
                onChange={(e) => {
                  setActiveFilters((prev) => ({
                    ...prev,
                    [filter.key as string]: e.target.value,
                  }));
                  setCurrentPage(1);
                }}
                className="px-2 py-1.5 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 focus:outline-none cursor-pointer"
              >
                <option value="">All {filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ))}
          </div>
        )}
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase font-semibold text-xs tracking-wider">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-4 py-3 font-semibold">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white text-gray-700">
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-400"
                >
                  Loading...
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 text-center text-gray-400"
                >
                  {emptyStateMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => (
                <tr
                  key={row.id || rowIdx}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {columns.map((col, colIdx) => {
                    const value = getNestedValue(row, String(col.accessorKey));
                    return (
                      <td key={colIdx} className="px-4 py-3 whitespace-nowrap">
                        {col.cell ? col.cell(value, row) : String(value ?? "")}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {!isLoading && filteredData.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-gray-500 font-medium">
          <div>
            Showing{" "}
            <span className="font-semibold text-gray-800">{startIndex}</span> to{" "}
            <span className="font-semibold text-gray-800">{endIndex}</span> of{" "}
            <span className="font-semibold text-gray-800">
              {filteredData.length}
            </span>{" "}
            entries
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white text-gray-600 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-2.5 py-1 rounded transition-colors ${
                  currentPage === page
                    ? "bg-slate-700 text-white font-semibold"
                    : "border border-gray-300 hover:bg-gray-50 text-gray-600"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white text-gray-600 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
