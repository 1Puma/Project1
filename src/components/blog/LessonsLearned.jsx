import { Lightbulb } from "lucide-react";

export const LessonsLearned = ({ lessons = [] }) => {
  if (!lessons.length) return null;

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-primary" />
        Lessons Learned
      </h3>
      <ol className="space-y-3 list-decimal list-inside">
        {lessons.map((lesson) => (
          <li
            key={lesson}
            className="rounded-lg border border-border bg-card/60 p-4 text-sm text-muted-foreground marker:text-primary marker:font-semibold"
          >
            <span className="text-foreground">{lesson}</span>
          </li>
        ))}
      </ol>
    </section>
  );
};
