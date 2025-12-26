import Link from "next/link";
import { getLatestPosts } from "@/lib/posts";

export default function LatestPosts() {
  const posts = getLatestPosts(3);

  return (
    <div className="postGrid">
      {posts.map((p) => (
        <Link
          key={p.slug}
          href={`/blog/${p.slug}`}
          className="card glass postCard"
          prefetch={false}
        >
          <p className="postTitle">{p.title}</p>

          <div className="postMeta">
            <span>{p.date}</span>

            {(p.tags?.length ?? 0) > 0 && (
              <>
                <span>•</span>
                <span>{p.tags!.slice(0, 3).join(", ")}</span>
              </>
            )}
          </div>

          <div className="postExcerpt">{p.excerpt}</div>
        </Link>
      ))}
    </div>
  );
}