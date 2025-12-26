"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/posts";

export default function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string>("all");

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [posts]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return posts.filter((p) => {
      const okTag = tag === "all" ? true : (p.tags ?? []).includes(tag);
      const hay = `${p.title} ${p.excerpt} ${(p.tags ?? []).join(" ")}`.toLowerCase();
      const okQ = query ? hay.includes(query) : true;
      return okTag && okQ;
    });
  }, [posts, q, tag]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      {/* Controls */}
      <div className="blogControls" style={{ marginTop: 12 }}>
        <input
          className="input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm bài viết (title, tag, excerpt)..."
        />
        <button className="btn" onClick={() => { setQ(""); setTag("all"); }}>
          Reset
        </button>
      </div>

      {/* Tag pills */}
      <div className="tagPills">
        {tags.map((t) => (
          <span
            key={t}
            className={`pill ${tag === t ? "pillActive" : ""}`}
            onClick={() => setTag(t)}
          >
            {t === "all" ? "Tất cả" : t}
          </span>
        ))}
      </div>

      <hr className="sep" />

      {/* Featured + KPIs */}
      <div className="blogLayout">
        <div className="card glass featuredCard">
          <span className="badge">Bài nổi bật</span>

          {featured ? (
            <>
              <p className="featuredTitle">{featured.title}</p>
              <div className="blogPostMeta">
                <span>{featured.date}</span>
                {featured.tags?.length ? (
                  <>
                    <span>•</span>
                    <span>{featured.tags.slice(0, 3).join(", ")}</span>
                  </>
                ) : null}
              </div>
              <div className="featuredExcerpt">{featured.excerpt}</div>

              <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link className="btn btnPrimary" href={`/blog/${featured.slug}`}>Đọc ngay</Link>
                <Link className="btn" href="/#blog">Về Trang chủ</Link>
              </div>
            </>
          ) : (
            <div className="blogEmpty">Không có bài viết phù hợp.</div>
          )}
        </div>

        <div className="card glass featuredCard">
          <span className="badge">Thống kê</span>
          <div className="kpiRow">
            <div className="kpi">
              <div className="kpiNum">{posts.length}</div>
              <div className="kpiLabel">Tổng bài viết</div>
            </div>
            <div className="kpi">
              <div className="kpiNum">{tags.length - 1}</div>
              <div className="kpiLabel">Tags</div>
            </div>
            <div className="kpi">
              <div className="kpiNum">{filtered.length}</div>
              <div className="kpiLabel">Đang hiển thị</div>
            </div>
          </div>

          <hr className="sep" />

          <div className="small">
            Mẹo: đặt <b>excerpt</b> trong frontmatter để card blog nhìn “đầy đủ” hơn.
          </div>
        </div>
      </div>

      <hr className="sep" />

      {/* Grid posts */}
      {rest.length === 0 ? (
        <div className="blogEmpty">Không còn bài nào khác.</div>
      ) : (
        <div className="blogGrid">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card glass blogPostCard">
              <p className="blogPostTitle">{p.title}</p>

              <div className="blogPostMeta">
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
      )}
    </>
  );
}