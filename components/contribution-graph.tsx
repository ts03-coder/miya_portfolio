"use client";

import { useMemo } from "react";

// Pre-computed pixel art: "I ❤ React" mapped onto 52×7 contribution grid
const PIXEL_ART_WEEKS: number[][] = [[4,0,0,0,0,0,4],[4,0,0,0,0,0,4],[4,4,4,4,4,4,4],[4,0,0,0,0,0,4],[4,0,0,0,0,0,4],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,4,4,4,0,0,0],[4,4,4,4,4,0,0],[0,4,4,4,4,4,0],[4,4,4,4,4,0,0],[0,4,4,4,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[4,4,4,4,4,4,4],[4,0,0,4,0,0,0],[4,0,0,4,4,0,0],[4,0,0,4,0,4,0],[0,4,4,0,0,0,4],[0,0,0,0,0,0,0],[0,0,0,4,4,4,0],[0,0,4,0,4,0,4],[0,0,4,0,4,0,4],[0,0,4,0,4,0,4],[0,0,0,4,4,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,4,0],[0,0,4,0,4,0,4],[0,0,4,0,4,0,4],[0,0,4,0,4,0,4],[0,0,0,4,4,4,4],[0,0,0,0,0,0,0],[0,0,0,4,4,4,0],[0,0,4,0,0,0,4],[0,0,4,0,0,0,4],[0,0,4,0,0,0,4],[0,0,0,4,0,4,0],[0,0,0,0,0,0,0],[0,0,4,0,0,0,0],[0,0,4,0,0,0,0],[4,4,4,4,4,4,0],[0,0,4,0,0,0,4]];

const LEVELS = [
  "bg-secondary",
  "bg-primary/20",
  "bg-primary/40",
  "bg-primary/70",
  "bg-primary",
];

export function ContributionGraph() {
  const totalContributions = useMemo(() => {
    return PIXEL_ART_WEEKS.flat().reduce((acc, level) => acc + level * 3, 0);
  }, []);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h2 className="text-sm font-medium text-foreground mb-2">
        {totalContributions} contributions in the last year
      </h2>

      {/* Graph */}
      <div className="overflow-x-auto">
        <div className="inline-block">
          {/* Month labels */}
          <div className="flex mb-1 text-xs text-muted-foreground pl-8">
            {months.map((month) => (
              <span key={month} className="flex-1" style={{ minWidth: `${(52 / 12) * 13}px` }}>
                {month}
              </span>
            ))}
          </div>

          <div className="flex gap-1">
            {/* Day labels */}
            <div className="flex flex-col justify-between text-xs text-muted-foreground pr-2 py-0.5">
              <span className="h-3 leading-3">Mon</span>
              <span className="h-3 leading-3">Wed</span>
              <span className="h-3 leading-3">Fri</span>
            </div>

            {/* Contribution cells */}
            <div className="flex gap-[3px]">
              {PIXEL_ART_WEEKS.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((level, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`w-[11px] h-[11px] rounded-sm ${LEVELS[level]} hover:ring-1 hover:ring-foreground/50 transition-all cursor-pointer`}
                      title={`${level * 3} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-3 text-xs text-muted-foreground">
        <span>Less</span>
        {LEVELS.map((bg, i) => (
          <div key={i} className={`w-[11px] h-[11px] rounded-sm ${bg}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}