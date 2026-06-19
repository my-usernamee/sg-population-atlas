import { Search, X } from "lucide-react";
import MetricToggle from "@/components/MetricToggle";

export default function TopBar({
  mode,
  onModeChange,
  metricCategory,
  onMetricCategoryChange,
  metric,
  onMetricChange,
  query,
  onQueryChange,
  results,
  onSelectResult
}) {
  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 px-3 pt-3 lg:px-5 lg:pt-4">
      <div className="mx-auto flex max-w-[1580px] flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="civic-panel pointer-events-auto w-[276px] rounded-lg px-4 py-3">
          <h1 className="font-display text-[24px] font-bold leading-7 text-white">
            SG Population Atlas
          </h1>
          <p className="mt-0.5 text-[12px] font-medium text-slate-400 sm:text-[13px]">
            Explore Singapore&apos;s resident population density by subzone.
          </p>
        </div>

        <div className="civic-panel pointer-events-auto w-full rounded-lg p-3 lg:w-[690px]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={17}
            />
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder={mode === "electoral" ? "Search GRC or SMC" : "Search planning area or subzone"}
              className="h-11 w-full rounded-lg border border-white/10 bg-black/45 px-9 text-[14px] font-medium text-white outline-none transition placeholder:text-slate-500 focus:border-teal-300/80 focus:bg-black/60"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            ) : null}

            {query && results.length ? (
              <div className="thin-scrollbar absolute left-0 right-0 top-[112px] z-50 max-h-80 overflow-auto rounded-lg border border-teal-200/25 bg-[#020617] p-2 shadow-civic">
                {results.map((result) => (
                  <button
                    key={`${result.type}-${result.label}`}
                    type="button"
                    onClick={() => onSelectResult(result)}
                    className="block w-full rounded-md px-3 py-2 text-left transition hover:bg-white/10"
                  >
                    <span className="block text-[13px] font-semibold text-white">
                      {result.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                      {result.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-3">
            <MetricToggle
              mode={mode}
              onModeChange={onModeChange}
              metricCategory={metricCategory}
              onMetricCategoryChange={onMetricCategoryChange}
              metric={metric}
              onMetricChange={onMetricChange}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
