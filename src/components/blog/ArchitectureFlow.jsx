export const ArchitectureFlow = ({ title, nodes = [], edges = [] }) => {
  if (!nodes.length) return null;

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold">{title || "Architecture Flow"}</h3>
      <div className="overflow-x-auto rounded-lg border border-border bg-secondary/20 p-4">
        <div className="flex flex-wrap items-center justify-center gap-3 min-w-[280px]">
          {nodes.map((node, index) => (
            <div key={node.id} className="flex items-center gap-3">
              <div
                className={`px-4 py-3 rounded-lg border text-center min-w-[120px] ${
                  node.emphasis
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card text-foreground"
                }`}
              >
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {node.layer || "Step"}
                </p>
                <p className="font-medium text-sm mt-1">{node.label}</p>
              </div>
              {index < nodes.length - 1 && (
                <span className="text-primary hidden sm:inline" aria-hidden>
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        {edges.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border/60 space-y-1">
            {edges.map((edge) => (
              <p key={`${edge.from}-${edge.to}`} className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {nodeMap[edge.from]?.label || edge.from}
                </span>
                {" → "}
                <span className="font-medium text-foreground">
                  {nodeMap[edge.to]?.label || edge.to}
                </span>
                {edge.label ? ` · ${edge.label}` : ""}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
