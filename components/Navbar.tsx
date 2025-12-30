"use client";

import Link from "next/link";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") === "dark";

  return (
    <div className="nav">
      <div className="container navInner">
        <div className="brand">
          <span className="brandDot" />
          <div style={{ fontWeight: 700 }}>Minh Hùng</div>
        </div>

        <div className="navLinks">
          <Link className="btn" href="/#blog">Blog</Link>
          <Link className="btn" href="/#about">Giới thiệu</Link>
          <Link className="btn" href="/#skills">Kỹ năng</Link>
          <Link className="btn" href="/#projects">Dự án</Link>
          <Link className="btn" href="/#certs">Chứng chỉ</Link>
          <Link className="btn" href="/#contact">Liên hệ</Link>

          <button
            className="btn"
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {isDark ? "Light mode" : "Dark mode"}
          </button>

          <Link className="btn btnPrimary" href="/#contact">Liên hệ</Link>
        </div>
      </div>
    </div>
  );
}