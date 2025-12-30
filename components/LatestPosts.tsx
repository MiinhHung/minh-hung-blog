import Link from "next/link";
import { getRandomPosts } from "@/lib/posts";

export default function LatestPosts() {
  const posts = getRandomPosts(10);

  if (!posts.length) {
    return (
      <div className="small">
        Chưa có bài viết. Bạn tạo file trong <b>content/posts</b> để bài viết hiện ở đây.
      </div>
    );
  }

  return (
    <>
      <div className="small" style={{ marginTop: -6, marginBottom: 12 }}>
        
      </div>

      <div className="postGrid">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card glass postCard">
            <p className="postTitle">{p.title}</p>

            <div className="postMeta">
              <span>{p.date}</span>
              {(p.tags?.length ?? 0) > 0 && (
                <>
                  <span>•</span>
                  <span>{p.tags.slice(0, 3).join(", ")}</span>
                </>
              )}
            </div>

            <div className="postExcerpt">{p.excerpt}</div>

            <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(p.tags ?? []).slice(0, 3).map((t) => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 12, display: "flex", justifyContent: "center" }}>
        <Link className="btn btnPrimary" href="/blog">
          Xem thêm bài viết
        </Link>
      </div>
    </>
  );
}