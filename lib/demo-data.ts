type Metric = {
  label: string;
  value: string;
  trend: "up" | "flat" | "down";
};

export async function getEdgeMetrics(): Promise<Metric[]> {
  await delay(450);
  return [
    { label: "Edge cache hit", value: "96.4%", trend: "up" },
    { label: "First byte", value: "42 ms", trend: "down" },
    { label: "Cold start", value: "0.8 s", trend: "down" },
  ];
}

export async function getPprFeed(): Promise<string[]> {
  await delay(700);
  return [
    "Static shell ships instantly while async data streams in.",
    "Streaming keeps route transitions responsive.",
    "Revalidate in the background without blocking the UI.",
  ];
}

export async function getDataFetchingSnapshot() {
  await delay(300);
  const now = new Date();
  return {
    generatedAt: now.toISOString(),
    revalidateSeconds: 30,
    payload: {
      roadmap: "Adopt fetch cache + tags to keep responses lean.",
      pattern: "Use async server components to keep data close to the edge.",
    },
  };
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

