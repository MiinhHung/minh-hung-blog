import Navbar from "@/components/Navbar";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import { notFound } from "next/navigation";
import Link from "next/link";
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

function estimateReadingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return { words, minutes };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug?: string } | Promise<{ slug?: string }>;
}) {
  const resolved = await Promise.resolve(params);
  const slug = resolved?.slug;

  if (!slug || typeof slug !== "string") notFound();

  let meta: ReturnType<typeof getPostBySlug>["meta"];
  let content: string;

  try {
    ({ meta, content } = getPostBySlug(slug));
  } catch {
    notFound();
  }

  const rt = estimateReadingTime(content);

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: "18px 0 60px 0" }}>
        <div className="card glass">
          <div className="section">
           <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
  <Link className="btn" href="/#blog">← Trang chủ</Link>
  <Link className="btn" href="/blog">Blog</Link>
</div>

            <hr className="sep" />

            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <h1 className="h1" style={{ margin: 0 }}>{meta.title}</h1>
                <div className="small" style={{ marginTop: 6 }}>
                  {meta.date} • {rt.minutes} phút đọc • {rt.words} từ
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                {meta.tags.slice(0, 6).map((t) => (
                  <span key={t} className="badge">{t}</span>
                ))}
              </div>
            </div>

            <hr className="sep" />

            <article className="prose">
              <MDXRemote
                source={content}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      [
                        rehypePrettyCode,
                        {
                          theme: "github-dark",
                          keepBackground: true,
                        },
                      ],
                    ],
                  },
                }}
              />
            </article>
          </div>
        </div>
      </main>
    </>
  );
}