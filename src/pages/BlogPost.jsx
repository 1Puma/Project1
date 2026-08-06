import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { Footer } from "@/components/Footer";
import { BlogPostTemplate } from "@/components/blog/BlogPostTemplate";
import { getPostBySlug } from "@/data/blogPosts";

export const BlogPost = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <ThemeToggle />
        <StarBackground />
        <Navbar />
        <main className="pt-28 pb-16 px-4 container mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold mb-4">Post not found</h1>
          <Link to="/blog" className="text-primary hover:underline">
            Back to blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <Navbar />
      <main className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8"
          >
            <ArrowLeft size={16} /> All posts
          </Link>
          <BlogPostTemplate post={post} />
        </div>
      </main>
      <Footer />
    </div>
  );
};
