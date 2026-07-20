import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, MessageSquare, Send } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { blogPosts } from "@/data/mock";
import { formatDate } from "@/lib/format";
import { toast } from "react-toastify";

const mockComments = [
  { id: 1, author: "Sarah K.", date: "2026-06-05", text: "Great guide — used this for our SF to LA EV trip!" },
  { id: 2, author: "Mike D.", date: "2026-06-04", text: "Supercharger stops were spot on. Thanks DriveLux team." },
];

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(mockComments);

  const recent = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-2xl font-semibold">Article not found</h1>
          <Button asChild className="mt-4 rounded-xl">
            <Link to="/blog">Back to blog</Link>
          </Button>
        </div>
      </PublicLayout>
    );
  }

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments([
      { id: Date.now(), author: "You", date: new Date().toISOString().slice(0, 10), text: comment },
      ...comments,
    ]);
    toast.success("Comment posted!");
    setComment("");
  };

  return (
    <PublicLayout>
      <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/blog" className="hover:text-foreground">Blog</Link>
          <span>/</span>
          <span className="text-foreground">{post.title}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Badge variant="secondary" className="rounded-lg">{post.category}</Badge>
            <h1 className="mt-4 text-3xl font-bold md:text-4xl">{post.title}</h1>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" /> {formatDate(post.date)}
              </span>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl">
              <img src={post.image} alt={post.title} className="aspect-[21/9] w-full object-cover" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="rounded-lg">
                  #{tag}
                </Badge>
              ))}
            </div>
            <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
              <p className="text-lg text-muted-foreground">{post.excerpt}</p>
              <p className="mt-4 leading-relaxed">{post.content}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Whether you are planning a coastal escape or a corporate roadshow, DriveLux fleet and branch network
                keep you moving with confidence. Book online or speak with our concierge for personalized routing.
              </p>
            </div>

            {/* Comments */}
            <section className="mt-12 border-t pt-10">
              <h2 className="flex items-center gap-2 text-xl font-semibold">
                <MessageSquare className="h-5 w-5" /> Comments ({comments.length})
              </h2>
              <form onSubmit={handleComment} className="mt-6 space-y-4 rounded-2xl border bg-card p-5">
                <Textarea
                  placeholder="Share your thoughts..."
                  className="min-h-24 rounded-xl"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <Button type="submit" className="rounded-xl gap-2 bg-accent hover:bg-accent/90">
                  <Send className="h-4 w-4" /> Post comment
                </Button>
              </form>
              <ul className="mt-8 space-y-6">
                {comments.map((c) => (
                  <li key={c.id} className="rounded-xl border bg-muted/30 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{c.author}</span>
                      <span className="text-muted-foreground">{formatDate(c.date)}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-24 rounded-2xl border bg-card p-6">
              <h3 className="font-semibold">Recent posts</h3>
              <ul className="mt-4 space-y-4">
                {recent.map((r) => (
                  <li key={r.id}>
                    <Link to={`/blog/${r.slug}`} className="group flex gap-3">
                      <img src={r.image} alt="" className="h-16 w-20 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-medium leading-snug group-hover:text-accent">{r.title}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(r.date)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 w-full rounded-xl">
                <Link to="/blog">All articles</Link>
              </Button>
            </div>
          </aside>
        </div>
      </article>
    </PublicLayout>
  );
}
