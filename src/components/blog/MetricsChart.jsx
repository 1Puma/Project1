export const MetricsChart = ({ chart }) => {
  if (!chart || !chart.values?.length) return null;

  const max = Math.max(...chart.values.map((v) => v.value), 1);

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold">{chart.title || "Key Metrics"}</h3>
      {chart.subtitle && (
        <p className="text-sm text-muted-foreground">{chart.subtitle}</p>
      )}
      <div className="rounded-lg border border-border bg-card/60 p-5 space-y-4">
        {chart.values.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.label}</span>
              <span className="text-muted-foreground">
                {item.display ?? item.value}
                {chart.unit ? ` ${chart.unit}` : ""}
              </span>
            </div>
            <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
