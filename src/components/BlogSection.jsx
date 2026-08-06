import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getFeaturedPosts } from "@/data/blogPosts";

export const BlogSection = () => {
  const posts = getFeaturedPosts(6);

  return (
    <section id="blog" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Write-ups & <span className="text-primary"> Lessons</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Case studies, tutorials, comparisons, and architecture notes — every
          post follows the same template: cloud services, security, flow,
          chart, screenshot, and lessons learned.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover block"
            >
              <div className="p-6 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary capitalize">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {post.summary}
                </p>
                <p className="text-xs text-muted-foreground">
                  {post.date} · {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Browse All Posts <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};
