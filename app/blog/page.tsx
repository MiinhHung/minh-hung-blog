import Navbar from "@/components/Navbar";
import BlogExplorer from "@/components/BlogExplorer";
import { getAllPosts } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: "18px 0 60px 0" }}>
        <div className="card glass">
          <div className="section">
            <div className="blogHeader">
              <div>
                <h1 className="blogTitle">Blog</h1>
                <div className="blogSub">Nơi chia sẻ kiến thức & trải nghiệm.</div>
              </div>
            </div>

            <BlogExplorer posts={posts} />
          </div>
        </div>
      </main>
    </>
  );
}