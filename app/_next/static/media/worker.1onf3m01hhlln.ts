import type { Kind } from "./api.ts";
import { parseDetail, parseLive, parseMarkers, parsePerformance } from "./parse.ts";

const RUN: Record<Kind, (x: any) => unknown> = { detail: parseDetail, performance: parsePerformance, live: parseLive, eat: parseMarkers };
self.onmessage = (e: MessageEvent<{ id: number; kind: Kind; body: unknown }>) => {
  const { id, kind, body } = e.data;
  try {
    self.postMessage({ id, ok: true, data: RUN[kind](body) });
  } catch (x) {
    self.postMessage({ id, ok: false, error: x instanceof Error ? x.message.slice(0, 300) : "格式不合格" });
  }
};
