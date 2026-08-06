import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { Footer } from "@/components/Footer";
import { blogCategories, blogPosts } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

export const BlogIndex = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    const list =
      activeCategory === "all"
        ? blogPosts
        : blogPosts.filter((p) => p.category === activeCategory);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <Navbar />
      <main className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            Blog & <span className="text-primary">Write-ups</span>
          </h1>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            {blogPosts.length} scaffolded posts. Every article uses the same
            sections so architecture, security, charts, and lessons stay easy
            to scan.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {["all", ...blogCategories].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm capitalize transition-colors",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/70 hover:bg-secondary"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="bg-card rounded-lg border border-border/60 p-6 card-hover block"
              >
                <p className="text-xs uppercase tracking-wide text-primary mb-2 capitalize">
                  {post.category}
                </p>
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {post.summary}
                </p>
                <p className="text-xs text-muted-foreground">
                  {post.date} · {post.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
