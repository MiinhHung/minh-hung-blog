export default function Navbar() {
  return (
    <div className="nav">
      <div className="container navInner">
        <div className="brand">
          <span className="brandDot" />
          <div style={{ fontWeight: 700 }}>Minh Hùng</div>
        </div>

        <div className="navLinks">
            <a className="btn" href="#blog">Blog</a>
          <a className="btn" href="#about">Giới thiệu</a>
          <a className="btn" href="#skills">Kỹ năng</a>
          <a className="btn" href="#projects">Dự án</a>
          <a className="btn" href="#certs">Chứng chỉ</a>
          <a className="btn" href="#contact">Liên hệ</a>
          <button className="btn">Dark mode</button>
          <a className="btn btnPrimary" href="#contact">Liên hệ</a>
        </div>
      </div>
    </div>
  );
}