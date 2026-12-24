import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  detail?: string;
}

interface FlowProps {
  steps: Step[];
  /** Columns where there is room; on a phone the steps stack. */
  cols?: number;
  /** For cards: always side by side, and details only where they fit. */
  compact?: boolean;
  numbered?: boolean;
}

/** A process as a strip of numbered steps (styles: .flow in index.css). */
const Flow = ({ steps, cols = 3, compact = false, numbered = true }: FlowProps) => (
  <div className={cn("flow", compact && "flow-compact")}>
    <ol style={{ "--cols": cols } as CSSProperties}>
      {steps.map((s, i) => (
        <li key={s.title} data-end={(i + 1) % cols === 0 || undefined} data-bottom={i >= steps.length - cols || undefined}>
          {numbered && <span className="flow-n">{i + 1}</span>}
          <span className="flow-title">{s.title}</span>
          {s.detail && <span className="flow-detail">{s.detail}</span>}
          {i < steps.length - 1 && <ArrowRight className="flow-arrow" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  </div>
);

export default Flow;
