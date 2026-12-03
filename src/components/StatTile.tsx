/**
 * A headline number with a short label: the number is the figure, so there
 * is no chart. The value stays in the text color (never an accent) and uses
 * the font's proportional figures, which read better at display size.
 */
const StatTile = ({
  value,
  label,
  className = "",
}: {
  value: string;
  label: string;
  className?: string;
}) => (
  <div
    className={`h-full rounded-xl border border-border/60 bg-card/40 p-4 backdrop-blur-xl ${className}`}
  >
    <p className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{value}</p>
    <p className="mt-1 text-sm leading-snug text-muted-foreground">{label}</p>
  </div>
);

export default StatTile;
