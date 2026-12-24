import Flow from "./Flow";
import LineChart from "./LineChart";
import { cn } from "@/lib/utils";

// Figures drawn from real project numbers and code. Each one works large in an
// article and small on a card (`compact`).

export interface FigureProps {
  compact?: boolean;
}

export const MouldPipeline = ({ compact }: FigureProps) => (
  <div className="w-full">
    <Flow
      compact={compact}
      steps={[
        { title: "Camera", detail: "Live frames from the line" },
        { title: "Pose model", detail: "YOLO11s-pose finds four corners per mould" },
        { title: "Track and measure", detail: "IDs, conveyor speed, pixels to millimetres" },
        { title: "Trigger line", detail: "A pulse with the mould's offsets and angle" },
        { title: "Line PLC", detail: "Over EtherNet/IP, with a heartbeat" },
        { title: "Robots skim", detail: "Dross comes off each mould" },
      ]}
    />
    <p
      className={cn(
        "rounded-[12px] border border-dashed border-ink/50 text-ink-2",
        compact ? "fig-note mt-[0.6em] px-[0.9em] py-[0.65em] leading-tight" : "mt-4 px-5 py-4",
      )}
    >
      <span className="font-semibold text-ink">Monitoring dashboard</span>
      {compact ? (
        <>
          : reads only<span className="fig-more">, never writes to the line</span>
        </>
      ) : (
        ": reads detections and robot feedback, and never writes to the PLC."
      )}
    </p>
  </div>
);

export const LivejepaLoop = ({ compact }: FigureProps) => (
  <Flow
    compact={compact}
    cols={4}
    steps={[
      { title: "Watch", detail: "V-JEPA 2 encodes the last 8 seconds" },
      { title: "Predict", detail: "My 29.9M-parameter predictor maps them to a sentence embedding" },
      { title: "Decide", detail: "A trigger checks whether the meaning has moved" },
      { title: "Speak", detail: "Only then does the 1.37B-parameter decoder write a caption" },
    ]}
  />
);

/** 40 held-out EgoExo4D takes, predicted stream, time-aligned CIDEr-D. */
export const LivejepaQuality = ({ compact }: FigureProps) => (
  <LineChart
    compact={compact}
    x={[0.011, 0.02, 0.05, 0.1, 0.199, 0.333, 0.499, 0.998]}
    series={[
      {
        name: "Uniform",
        values: [0.305, 0.249, 0.278, 0.282, 0.287, 0.299, 0.31, 0.296],
        look: "faint",
        label: { at: 3, side: "below" },
      },
      {
        name: "Uniform, pooled",
        values: [0.322, 0.314, 0.319, 0.338, 0.341, 0.358, 0.342, 0.335],
        look: "dashed",
        label: { at: 5, side: "above" },
      },
      {
        name: "Adaptive",
        values: [0.302, 0.312, 0.338, 0.331, 0.333, 0.34, 0.348, 0.33],
        look: "solid",
        label: { at: 2, side: "above" },
      },
    ]}
    range={{ x: [0.0095, 1.15], y: [0.235, 0.375] }}
    ticks={{
      x: [
        { at: 0.01, label: "0.01" },
        { at: 0.1, label: "0.1" },
        { at: 1, label: "1" },
      ],
      y: [0.25, 0.3, 0.35],
    }}
    axis={{ x: "Decodes per second", y: "Caption quality (CIDEr-D)" }}
    summary="Caption quality against decoding rate for three schedules. Adaptive and pooled uniform stay close together, both above plain uniform at almost every rate."
  />
);

const queues = [
  { name: "Rule", clicks: 50880, weak: 135 },
  { name: "Model", clicks: 18980, weak: 2 },
  { name: "Playbook", clicks: 47789, weak: 0 },
];

/** June 2026 test month. */
export const CtrQueues = ({ compact }: FigureProps) => (
  <div className="w-full">
    <p className={cn("text-ink-2", compact ? "fig-note leading-tight" : "t-small")}>
      The first 1,000 pages of each queue
    </p>
    <table className={cn("w-full table-fixed", compact ? "mt-[0.9em] leading-normal" : "mt-3 text-[0.9375rem] sm:mt-5 sm:text-[1.0625rem]")}>
      <thead>
        <tr className="text-left">
          <th className={compact ? "w-[5.9em]" : "w-[4.75rem] sm:w-[6.75rem]"}>
            <span className="sr-only">Queue</span>
          </th>
          <th className={cn("font-semibold leading-tight", compact ? "pb-[0.6em] pr-[1.2em]" : "pb-2 pr-4 sm:pb-3 sm:pr-8")}>Clicks at stake</th>
          <th className={cn("font-semibold leading-tight", compact ? "pb-[0.6em]" : "pb-2 sm:pb-3")}>Weak picks</th>
        </tr>
      </thead>
      <tbody>
        {queues.map((q) => {
          const picked = q.name === "Playbook";
          return (
            <tr key={q.name} className="border-t">
              <th className={cn("text-left", picked ? "font-bold" : "font-medium", compact ? "py-[0.8em]" : "py-4 sm:py-6")}>
                {q.name}
              </th>
              {[
                { value: q.clicks, max: 50880, pad: compact ? "pr-[1.2em]" : "pr-4 sm:pr-8" },
                { value: q.weak, max: 135, pad: "" },
              ].map((c) => (
                <td key={c.max} className={c.pad}>
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "block shrink-0 rounded-r-[4px]",
                        compact ? "h-[1.4em]" : "h-6 sm:h-8",
                        picked ? "bg-ink" : "bg-ink/35",
                      )}
                      style={{ width: `max(2px, calc((100% - 4em) * ${c.value / c.max}))` }}
                    />
                    <span className={cn("tabular-nums", picked && "font-bold")}>{c.value.toLocaleString("en-US")}</span>
                  </span>
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export const SayshipLoop = ({ compact }: FigureProps) => (
  <Flow
    compact={compact}
    steps={[
      { title: "Plan", detail: "Data, features and files, as structured output" },
      { title: "Write", detail: "One file at a time, streamed as it is written" },
      { title: "Build", detail: "An esbuild check, with the preview's own bundler" },
      { title: "Repair", detail: "Compiler errors go back to the model" },
      { title: "Run", detail: "In a sandboxed preview with its own data API" },
      { title: "Fix", detail: "Runtime errors go to a fixer agent, at most twice in a row" },
    ]}
  />
);

/** The two Inngest functions in main.py. */
export const RagEvents = ({ compact }: FigureProps) => (
  <div className={cn("w-full", compact ? "space-y-[1.2em]" : "space-y-8")}>
    {[
      {
        event: "rag/ingest_pdf",
        steps: [
          { title: compact ? "Chunk" : "Load and chunk", detail: "1,000-token chunks that overlap by 200" },
          { title: compact ? "Embed" : "Embed and store", detail: "3,072-dimension vectors, stable ids" },
          { title: compact ? "Store" : "Qdrant", detail: "One collection for all documents" },
        ],
      },
      {
        event: "rag/query_pdf_ai",
        steps: [
          { title: compact ? "Search" : "Embed and search", detail: "The five closest chunks" },
          { title: compact ? "Prompt" : "Ask the model", detail: "Only the retrieved text as context" },
          { title: "Answer", detail: "With the source files it used" },
        ],
      },
    ].map((lane) => (
      <div key={lane.event}>
        <p className={cn("font-mono text-ink-2", compact ? "fig-code mb-[0.5em] leading-tight" : "mb-2.5 text-[0.875rem]")}>{lane.event}</p>
        <Flow compact={compact} numbered={false} steps={lane.steps} />
      </div>
    ))}
  </div>
);

export const DdpmEpochs = () => (
  <div className="grid w-full grid-cols-3 gap-3 sm:gap-6">
    {[5, 15, 30].map((epoch) => (
      <div key={epoch}>
        <img
          src={`/work/ddpm-from-scratch/epoch-${String(epoch).padStart(2, "0")}.webp`}
          alt={`64 generated samples after ${epoch} epochs`}
          width={242}
          height={242}
          loading="lazy"
          className="h-auto w-full rounded-[8px] [image-rendering:pixelated]"
        />
        <p className="t-small mt-2.5 text-ink-2">Epoch {epoch}</p>
      </div>
    ))}
  </div>
);
