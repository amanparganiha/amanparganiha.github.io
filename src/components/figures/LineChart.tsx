import { useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export interface Series {
  name: string;
  values: number[];
  look: "solid" | "dashed" | "faint";
  /** The line's name sits next to this point, above or below it. */
  label: { at: number; side: "above" | "below" };
}

interface LineChartProps {
  x: number[];
  series: Series[];
  range: { x: [number, number]; y: [number, number] };
  ticks: { x: { at: number; label: string }[]; y: number[] };
  axis: { x: string; y: string };
  /** One sentence on what the chart shows, for screen readers. */
  summary: string;
  /** For cards: no axes text to read, no hover. */
  compact?: boolean;
}

const strokes = {
  solid: { className: "stroke-ink", strokeWidth: 2.5 },
  dashed: { className: "stroke-ink", strokeWidth: 2, strokeDasharray: "5 5" },
  faint: { className: "stroke-ink/45", strokeWidth: 2 },
};
const dots = {
  solid: "bg-ink",
  dashed: "border-2 border-ink bg-surface",
  faint: "bg-ink/45",
};

const Key = ({ look }: { look: Series["look"] }) => (
  <svg width="20" height="8" aria-hidden="true" className="shrink-0">
    <line x1="0" x2="20" y1="4" y2="4" {...strokes[look]} />
  </svg>
);

/**
 * Lines on a logarithmic x axis. Only the lines are SVG, stretched to fit; the
 * points and all text are HTML placed by percentage, so type keeps its size on
 * a phone.
 */
const LineChart = ({ x, series, range, ticks, axis, summary, compact = false }: LineChartProps) => {
  const [at, setAt] = useState<number | null>(null);
  const [lo, hi] = range.x.map(Math.log10);
  const px = (v: number) => ((Math.log10(v) - lo) / (hi - lo)) * 100;
  const py = (v: number) => (1 - (v - range.y[0]) / (range.y[1] - range.y[0])) * 100;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const p = ((e.clientX - box.left) / box.width) * 100;
    const gaps = x.map((v) => Math.abs(px(v) - p));
    setAt(gaps.indexOf(Math.min(...gaps)));
  };

  return (
    <div className={cn("w-full", compact && "fig-text flex h-full flex-col")}>
      <p className={cn("text-ink-2", compact ? "leading-tight" : "t-small")}>{axis.y}</p>
      <div className={cn("mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3", compact && "min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto]")}>
        <div className={cn("relative w-[2.4em] text-right tabular-nums text-ink-2", !compact && "text-[0.875rem]")} aria-hidden="true">
          {ticks.y.map((v) => (
            <span key={v} className="absolute right-0 -translate-y-1/2" style={{ top: `${py(v)}%` }}>
              {v.toFixed(2)}
            </span>
          ))}
        </div>
        <div
          role="img"
          aria-label={summary}
          className={cn("relative", !compact && "aspect-[4/3] sm:aspect-[2/1]")}
          onPointerMove={compact ? undefined : onMove}
          onPointerLeave={compact ? undefined : () => setAt(null)}
        >
          {ticks.y.map((v) => (
            <span key={v} className="absolute inset-x-0 border-t" style={{ top: `${py(v)}%` }} />
          ))}
          {at !== null && <span className="absolute inset-y-0 border-l border-ink/50" style={{ left: `${px(x[at])}%` }} />}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            {series.map((s) => (
              <polyline
                key={s.name}
                points={s.values.map((v, i) => `${px(x[i])},${py(v)}`).join(" ")}
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                {...strokes[s.look]}
              />
            ))}
          </svg>
          {series.map((s) =>
            s.values.map((v, i) => (
              <span
                key={`${s.name}-${i}`}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                  compact ? "h-[7px] w-[7px]" : "h-[9px] w-[9px]",
                  dots[s.look],
                )}
                style={{ left: `${px(x[i])}%`, top: `${py(v)}%` }}
              />
            )),
          )}
          {series.map((s) => (
            <span
              key={s.name}
              className={cn(
                "halo absolute -translate-x-1/2 whitespace-nowrap font-semibold",
                !compact && "text-[0.9375rem]",
                s.look === "faint" && "text-ink-2",
              )}
              style={{
                left: `${px(x[s.label.at])}%`,
                top: `${py(s.values[s.label.at])}%`,
                marginTop: s.label.side === "above" ? "-2.25em" : "0.65em",
              }}
            >
              {s.name}
            </span>
          ))}
          {at !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 min-w-[12rem] rounded-control bg-ink px-4 py-3 text-[0.9375rem] text-ground"
              style={px(x[at]) > 55 ? { right: `calc(${100 - px(x[at])}% + 14px)` } : { left: `calc(${px(x[at])}% + 14px)` }}
            >
              <p>{x[at]} per second</p>
              {series.map((s) => (
                <p key={s.name} className="mt-1 flex justify-between gap-6">
                  <span>{s.name}</span> <span className="num">{s.values[at].toFixed(3)}</span>
                </p>
              ))}
            </div>
          )}
        </div>
        <span />
        <div className={cn("relative mt-2.5 h-[1.5em] tabular-nums text-ink-2", !compact && "text-[0.875rem]")} aria-hidden="true">
          {ticks.x.map((t) => (
            <span key={t.at} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${px(t.at)}%` }}>
              {t.label}
            </span>
          ))}
        </div>
      </div>
      <p className={cn("text-right text-ink-2", compact ? "mt-1 leading-tight" : "t-small mt-1.5")}>{axis.x}</p>

      {!compact && (
        <details className="mt-5 text-[0.9688rem]">
          <summary className="cursor-pointer font-semibold">Show the numbers</summary>
          <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="The chart's numbers">
            <table className="w-full max-w-[36rem] text-left tabular-nums">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-6 font-semibold">{axis.x}</th>
                  {series.map((s) => (
                    <th key={s.name} className="py-2 pr-6 font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <Key look={s.look} /> {s.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {x.map((v, i) => (
                  <tr key={v} className="border-b last:border-b-0">
                    <td className="py-1.5 pr-6">{v}</td>
                    {series.map((s) => (
                      <td key={s.name} className="py-1.5 pr-6">
                        {s.values[i].toFixed(3)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </div>
  );
};

export default LineChart;
