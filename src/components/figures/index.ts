import type { ComponentType } from "react";
import {
  CtrQueues,
  DdpmEpochs,
  LivejepaLoop,
  LivejepaQuality,
  MouldPipeline,
  RagEvents,
  SayshipLoop,
  type FigureProps,
} from "./drawings";

/** Drawn figures by address: `![caption](/figures/ctr-queues)` in markdown, or a project's `cover`. */
export const figures: Record<string, ComponentType<FigureProps>> = {
  "/figures/mould-pipeline": MouldPipeline,
  "/figures/livejepa-loop": LivejepaLoop,
  "/figures/livejepa-quality": LivejepaQuality,
  "/figures/ctr-queues": CtrQueues,
  "/figures/sayship-loop": SayshipLoop,
  "/figures/rag-events": RagEvents,
  "/figures/ddpm-epochs": DdpmEpochs,
};
