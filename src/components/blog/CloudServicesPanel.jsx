import { Cloud } from "lucide-react";

export const CloudServicesPanel = ({ services = [] }) => {
  if (!services.length) return null;

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        <Cloud className="h-5 w-5 text-primary" />
        Cloud Services Used
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service) => (
          <div
            key={service.name}
            className="rounded-lg border border-border bg-card/60 p-4"
          >
            <p className="font-medium">{service.name}</p>
            <p className="text-sm text-muted-foreground mt-1">{service.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
