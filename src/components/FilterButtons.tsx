import { cn } from "@/lib/utils";

const FilterButtons = ({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { label: string; count?: number }[];
  value: string;
  onChange: (label: string) => void;
}) => (
  <div role="group" aria-label={name} className="mt-9 flex flex-wrap gap-x-1.5 gap-y-2">
    {options.map((o) => (
      <button
        key={o.label}
        type="button"
        aria-pressed={value === o.label}
        onClick={() => onChange(o.label)}
        className={cn(
          "min-h-[2.75rem] rounded-full px-3 text-[0.9375rem] font-semibold transition-colors",
          value === o.label ? "bg-ink text-ground" : "bg-ink/[0.07] hover:bg-ink/[0.15]",
        )}
      >
        {o.label}
        {o.count !== undefined && <span className="ml-1.5 font-normal tabular-nums">{o.count}</span>}
      </button>
    ))}
  </div>
);

export default FilterButtons;
