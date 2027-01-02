import { parseDetail, parsePerformance } from "./parse.ts";

self.onmessage = (e: MessageEvent<{ id: number; kind: "detail" | "performance"; html: string }>) => {
  const { id, kind, html } = e.data;
  try {
    self.postMessage({ id, ok: true, data: kind === "detail" ? parseDetail(html) : parsePerformance(html) });
  } catch (x) {
    self.postMessage({ id, ok: false, error: x instanceof Error ? x.message.slice(0, 300) : "格式不合格" });
  }
};
