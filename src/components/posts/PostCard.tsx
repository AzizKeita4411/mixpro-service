import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatPostDate, type Post } from "@/content/posts";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

const accentStyles: Record<
  Post["accent"],
  { header: string; glow: string; pill: string; text: string; icon: string }
> = {
  orange: {
    header: "from-[#1B2C55] via-[#14213D] to-[#4A2A12]",
    glow: "bg-accent-500/40",
    pill: "border-accent-300/35 bg-navy-950/50 text-accent-200",
    text: "text-accent-400",
    icon: "bg-accent-500 text-navy-950",
  },
  emerald: {
    header: "from-[#0E2A3A] via-[#0B1B33] to-[#0C3B31]",
    glow: "bg-emerald-400/35",
    pill: "border-emerald-300/35 bg-navy-950/50 text-emerald-200",
    text: "text-emerald-300",
    icon: "bg-emerald-400 text-navy-950",
  },
  violet: {
    header: "from-[#221B4A] via-[#141A3A] to-[#3B1F52]",
    glow: "bg-violet-400/35",
    pill: "border-violet-300/35 bg-navy-950/50 text-violet-200",
    text: "text-violet-300",
    icon: "bg-violet-300 text-navy-950",
  },
};

const categoryIcons: Record<string, string> = {
  Produit: "store",
  "Intelligence artificielle": "ai",
  Cybersécurité: "shield",
};

type PostCardProps = {
  post: Post;
  className?: string;
};

/** Carte d’article pour la liste des actualités et les suggestions de lecture. */
export function PostCard({ post, className }: PostCardProps) {
  const style = accentStyles[post.accent];
  const href = `/actualites/${post.slug}`;

  return (
    <article
      className={cn(
        "glass-card group relative flex h-full flex-col overflow-hidden rounded-[28px] transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-500/30 hover:shadow-lift",
        className,
      )}
    >
      <div className={cn("relative h-[164px] overflow-hidden bg-gradient-to-br", style.header)}>
        <div aria-hidden="true" className="absolute inset-0 bg-blueprint-dark opacity-60" />
        <div
          aria-hidden="true"
          className={cn("absolute -right-10 -top-10 h-44 w-44 rounded-full blur-[60px]", style.glow)}
        />
        <div aria-hidden="true" className="absolute -bottom-14 -left-10 h-40 w-40 rounded-full border border-white/10" />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] backdrop-blur-md",
              style.pill,
            )}
          >
            {post.category}
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">
            {post.readingTime}
          </span>
        </div>
        <span
          className={cn(
            "absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-2xl shadow-[0_16px_30px_-14px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]",
            style.icon,
          )}
        >
          <Icon name={categoryIcons[post.category] ?? "sparkles"} className="h-5 w-5" />
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-5 right-5 font-display text-[2.5rem] font-bold leading-none tracking-[-0.06em] text-white/15"
        >
          {post.date.slice(8, 10)}.{post.date.slice(5, 7)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-navy-300">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="h-3 w-3" />
            {post.readingTime} de lecture
          </span>
        </p>
        <h2 className="mt-3 font-display text-[1.22rem] font-semibold leading-[1.25] tracking-[-0.025em] text-ink">
          <Link href={href} className="transition-colors hover:text-accent-200">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link
            href={href}
            aria-label={`Lire l’article : ${post.title}`}
            className="group/link inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent-300"
          >
            Lire l’article
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
            />
          </Link>
          <span className={cn("font-mono text-[0.6rem] uppercase tracking-[0.14em]", style.text)}>
            {post.author}
          </span>
        </div>
      </div>
    </article>
  );
}
