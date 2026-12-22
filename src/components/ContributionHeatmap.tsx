import { useMemo, useState, type PointerEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchContributions, type ContributionDay } from "@/lib/github";

// Geometry in SVG units; the SVG scales to its container (with a minimum
// width so cells stay readable on phones; the wrapper scrolls sideways).
const CELL = 11;
const GAP = 3;
const PITCH = CELL + GAP;
const LEFT = 30; // room for weekday labels
const TOP = 18; // room for month labels

// Ink getting stronger with the count (GitHub's 0-4 levels). Level 0 is a
// faint step off the panel, so "no activity" recedes instead of competing.
const levelFill = [0.09, 0.3, 0.5, 0.74, 1].map((a) => `hsl(var(--ink) / ${a})`);

const parseDay = (date: string) => new Date(`${date}T00:00:00Z`);

const dayLabel = (date: string) =>
  parseDay(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const plural = (n: number) => `${n.toLocaleString("en-US")} contribution${n === 1 ? "" : "s"}`;

/** On phones the calendar is wider than the screen: start at the latest weeks. */
const showLatest = (el: HTMLDivElement | null) => {
  if (el) el.scrollLeft = el.scrollWidth;
};

const ContributionHeatmap = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["contributions"],
    queryFn: fetchContributions,
  });
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  // Columns are weeks (Sunday first, like GitHub); pad the first week so the
  // first day lands on its weekday row.
  const layout = useMemo(() => {
    if (!data) return null;
    const pad = parseDay(data.days[0].date).getUTCDay();
    const cells = data.days.map((day, i) => {
      const slot = i + pad;
      return { day, col: Math.floor(slot / 7), row: slot % 7 };
    });
    const weeks = Math.floor((data.days.length - 1 + pad) / 7) + 1;

    // A month label over the first column that contains that month's 1st.
    const months: { col: number; label: string }[] = [];
    for (const c of cells) {
      const d = parseDay(c.day.date);
      if (d.getUTCDate() === 1 && c.col < weeks - 1) {
        months.push({
          col: c.col,
          label: d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
        });
      }
    }

    // Monthly totals: the text equivalent of the chart for screen readers.
    const byMonth = new Map<string, number>();
    for (const { date, count } of data.days) {
      const key = parseDay(date).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
      byMonth.set(key, (byMonth.get(key) ?? 0) + count);
    }

    return { cells, weeks, months, byMonth: Array.from(byMonth) };
  }, [data]);

  if (isError) return <p>GitHub didn't return the contribution calendar just now. Reload the page to try again.</p>;
  if (isLoading || !data || !layout) return <Skeleton className="h-44" />;

  const width = LEFT + layout.weeks * PITCH;
  const height = TOP + 7 * PITCH;

  // The whole cell slot (gap included) is the hover target, not just the
  // painted square, so the readout doesn't flicker between cells.
  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * width - LEFT;
    const y = ((e.clientY - box.top) / box.height) * height - TOP;
    const col = Math.floor(x / PITCH);
    const row = Math.floor(y / PITCH);
    const hit = layout.cells.find((c) => c.col === col && c.row === row);
    setHovered(hit ? hit.day : null);
  };

  const hoveredCell = hovered ? layout.cells.find((c) => c.day === hovered) : undefined;

  return (
    <figure>
      {/* Readout: the value leads; the date follows. */}
      <figcaption className="mb-4 flex min-h-[2rem] flex-wrap items-baseline gap-x-2" aria-live="polite">
        {hovered ? (
          <>
            <span className="num text-xl">{plural(hovered.count)}</span>
            <span className="text-ink-2">on {dayLabel(hovered.date)}</span>
          </>
        ) : (
          <>
            <span className="num text-xl">{plural(data.total)}</span>
            <span className="text-ink-2">in the last year</span>
          </>
        )}
      </figcaption>

      <div
        ref={showLatest}
        className="overflow-x-auto"
        tabIndex={0}
        role="group"
        aria-label="Contribution calendar, scrolls sideways on small screens"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[640px] select-none"
          role="img"
          aria-label={`GitHub contribution calendar: ${plural(data.total)} in the last year`}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setHovered(null)}
        >
          {layout.months.map((m) => (
            <text
              key={`${m.label}-${m.col}`}
              x={LEFT + m.col * PITCH}
              y={11}
              className="fill-ink-2"
              fontSize={10}
            >
              {m.label}
            </text>
          ))}
          {[
            { row: 1, label: "Mon" },
            { row: 3, label: "Wed" },
            { row: 5, label: "Fri" },
          ].map((d) => (
            <text
              key={d.label}
              x={0}
              y={TOP + d.row * PITCH + CELL - 2}
              className="fill-ink-2"
              fontSize={10}
            >
              {d.label}
            </text>
          ))}
          {layout.cells.map(({ day, col, row }) => (
            <rect
              key={day.date}
              x={LEFT + col * PITCH}
              y={TOP + row * PITCH}
              width={CELL}
              height={CELL}
              rx={2}
              style={{ fill: levelFill[day.level] ?? levelFill[0] }}
            />
          ))}
          {hoveredCell && (
            <rect
              x={LEFT + hoveredCell.col * PITCH - 1}
              y={TOP + hoveredCell.row * PITCH - 1}
              width={CELL + 2}
              height={CELL + 2}
              rx={3}
              fill="none"
              style={{ stroke: "hsl(var(--ink))" }}
              strokeWidth={2.5}
              pointerEvents="none"
            />
          )}
        </svg>
      </div>

      {/* Scale legend */}
      <div className="mt-3 flex items-center justify-end gap-1.5 text-sm text-ink-2" aria-hidden="true">
        <span className="mr-1">Less</span>
        {levelFill.map((fill) => (
          <span key={fill} className="h-[11px] w-[11px] rounded-[2px]" style={{ background: fill }} />
        ))}
        <span className="ml-1">More</span>
      </div>

      {/* The wrapper is what gets hidden: a table ignores sr-only's 1px width. */}
      <div className="sr-only">
        <table>
          <caption>GitHub contributions per month, last year</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Contributions</th>
            </tr>
          </thead>
          <tbody>
            {layout.byMonth.map(([month, count]) => (
              <tr key={month}>
                <th scope="row">{month}</th>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
};

export default ContributionHeatmap;
