import { CloudServicesPanel } from "./CloudServicesPanel";
import { SecurityPanel } from "./SecurityPanel";
import { ArchitectureFlow } from "./ArchitectureFlow";
import { MetricsChart } from "./MetricsChart";
import { ScreenshotSlot } from "./ScreenshotSlot";
import { LessonsLearned } from "./LessonsLearned";

/**
 * Standard write-up template used by every blog post:
 * Overview → Cloud Services → Security → Architecture Flow →
 * Metrics Chart → Screenshot → Body → Lessons Learned
 */
export const BlogPostTemplate = ({ post }) => {
  return (
    <article className="space-y-12">
      <header className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 text-xs rounded-full border bg-secondary text-secondary-foreground capitalize">
            {post.category}
          </span>
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full border border-border text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          {post.title}
        </h1>
        <p className="text-muted-foreground">
          {post.date} · {post.readTime || "6 min read"}
        </p>
        <p className="text-lg text-muted-foreground max-w-3xl">{post.summary}</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Overview</h2>
        {post.overview?.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <CloudServicesPanel services={post.cloudServices} />
      <SecurityPanel controls={post.securityControls} />
      <ArchitectureFlow
        title={post.flow?.title}
        nodes={post.flow?.nodes}
        edges={post.flow?.edges}
      />
      <MetricsChart chart={post.chart} />
      <ScreenshotSlot screenshot={post.screenshot} />

      {post.body?.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Deep Dive</h2>
          {post.body.map((paragraph) => (
            <p key={paragraph} className="text-muted-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      )}

      <LessonsLearned lessons={post.lessonsLearned} />

      <p className="text-xs text-muted-foreground border-t border-border pt-6">
        Scaffold status: draft outline. Replace metrics, screenshots, and deep-dive
        copy with production evidence when ready.
      </p>
    </article>
  );
};
