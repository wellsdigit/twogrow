type MetricPayload = Record<string, number | string | boolean | undefined>;

type Metric = {
  name: string;
  value?: number;
  payload?: MetricPayload;
};

export function track(metric: Metric) {
  // Stubbed metrics hook; swap with real vendor client.
  const { name, value = 1, payload } = metric;
  if (process.env.NODE_ENV !== "production") {
    console.debug("[metric]", name, value, payload ?? {});
  }
}
