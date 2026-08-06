import { Shield } from "lucide-react";

export const SecurityPanel = ({ controls = [] }) => {
  if (!controls.length) {
    return (
      <section className="space-y-3">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Security Controls
        </h3>
        <p className="text-sm text-muted-foreground">
          No dedicated security controls called out in this write-up yet.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        <Shield className="h-5 w-5 text-primary" />
        Security Controls
      </h3>
      <ul className="space-y-3">
        {controls.map((control) => (
          <li
            key={control.name}
            className="rounded-lg border border-border bg-card/60 p-4"
          >
            <p className="font-medium">{control.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {control.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};
