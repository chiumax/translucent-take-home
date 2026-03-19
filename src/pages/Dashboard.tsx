import React, { useState, useEffect, useRef } from "react";
import DenialChart from "../components/DenialChart";
import { useDenials } from "../hooks/useDenials";

export default function Dashboard() {
  const [department, setDepartment] = useState("All");
  const {
    loading,
    error,
    departments,
    allItems,
    items,
    total,
    hasMore,
    ready,
    loadMore,
  } = useDenials(department);

  const sentinelRef = useRef<HTMLDivElement>(null);

  const canLoad = hasMore && !loading;

  useEffect(() => {
    if (!canLoad) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && canLoad) {
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore, canLoad]);

  if (loading && !ready) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-cb-gray-500 font-sans text-lg">Loading...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-red-500 font-sans text-lg">Error loading data</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cb-gray-50 font-sans">
      <header className="bg-white border-b border-cb-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-cb-dark tracking-tight">
            Denial Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <label
              htmlFor="dept-filter"
              className="text-sm font-medium text-cb-gray-500"
            >
              Department
            </label>
            <select
              id="dept-filter"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="appearance-none bg-cb-gray-50 border border-cb-gray-200 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-cb-dark cursor-pointer hover:border-cb-gray-300 focus:outline-none focus:ring-2 focus:ring-cb-blue focus:border-transparent transition-colors"
            >
              <option value="All">All departments</option>
              {departments.map((dept: string) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {allItems.length > 0 && (
          <DenialChart data={allItems} activeDepartment={department} />
        )}

        <div
          className="bg-white rounded-2xl border border-cb-gray-100 overflow-hidden"
          aria-busy={loading}
        >
          <div className="px-6 py-4 border-b border-cb-gray-100 flex items-center justify-between">
            <h2 className="text-base font-semibold text-cb-dark">Denials</h2>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="text-sm font-data text-cb-gray-500"
            >
              Showing {items.length} of {total}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full" aria-label="Denial claims">
              <caption className="sr-only">
                Denial claims{department !== "All" ? ` filtered by ${department}` : ""}, showing {items.length} of {total} records
              </caption>
              <thead>
                <tr className="border-b border-cb-gray-100">
                  <th className="px-6 py-3 text-left text-xs font-medium text-cb-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-cb-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-cb-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-cb-gray-500 uppercase tracking-wider">
                    Reason
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-cb-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cb-gray-100">
                {items.map((d: any) => (
                  <tr
                    key={d.id}
                    className="hover:bg-cb-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-data text-cb-gray-500">
                      {d.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-cb-dark">
                      {d.department}
                    </td>
                    <td className="px-6 py-4 text-sm font-data text-cb-dark text-right tabular-nums">
                      $
                      {d.amount.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm text-cb-gray-500">
                      {d.reason}
                    </td>
                    <td className="px-6 py-4 text-sm font-data text-cb-gray-500 tabular-nums">
                      {d.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {hasMore && (
            <div
              ref={sentinelRef}
              className="px-6 py-4 border-t border-cb-gray-100 text-center"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm text-cb-gray-500">
                {loading ? "Loading more rows..." : ""}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
