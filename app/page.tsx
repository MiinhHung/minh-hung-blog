import Navbar from "@/components/Navbar";
import SkillsBars from "@/components/SkillsBars";
import CertificateGrid from "@/components/CertificateGrid";
import LatestPosts from "@/components/LatestPosts";

import Section from "@/components/Section"; // client motion (dùng cho các section khác nếu muốn)
import SectionServer from "@/components/SectionServer"; // server section cho blog

import HomeClient from "./HomeClient";
import { profile } from "@/lib/profile";
import ContactCard from "@/components/ContactCard";
import ContactClient from "@/components/ContactClient";
import ProjectsGrid from "@/components/ProjectsGrid";


export default function Page() {
  return (
    <>
      <Navbar />

      <main className="container" style={{ padding: "26px 0 90px 0" }}>
        {/* HERO + QR modal (client) */}
        <HomeClient />

        {/* BLOG phải là server để đọc fs */}
        <SectionServer id="blog" title="Bài viết mới">
          <div className="small" style={{ marginTop: -6, marginBottom: 12 }}>
            Nơi chia sẻ kiến thức & trải nghiệm.
          </div>
          <LatestPosts />
        </SectionServer>

        {/* Các section còn lại: bạn muốn animation thì dùng Section (client) */}
        <Section id="about" title="Giới thiệu">
          <div className="small">
            <div className="badge">{profile.about.headline}</div>

            {profile.about.summary.map((t: string, i: number) => (
              <p key={i} style={{ marginTop: i === 0 ? 12 : 10, marginBottom: 0 }}>
                {t}
              </p>
            ))}

            <hr className="sep" />

            <div className="aboutGrid">
              <div className="card glass" style={{ padding: 14 }}>
                <div style={{ fontWeight: 700, color: "rgba(244,212,132,0.95)" }}>Nhận làm</div>
                <ul style={{ margin: "10px 0 0 18px" }}>
                  {profile.about.services.map((t: string, i: number) => (
                    <li key={i} style={{ margin: "6px 0" }}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="card glass" style={{ padding: 14 }}>
                <div style={{ fontWeight: 700, color: "rgba(244,212,132,0.95)" }}>Quy trình</div>
                <ol style={{ margin: "10px 0 0 18px" }}>
                  {profile.about.workflow.map((t: string, i: number) => (
                    <li key={i} style={{ margin: "6px 0" }}>{t}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
              <a className="btn btnPrimary" href="#contact">Liên hệ</a>
              <a className="btn" href={profile.facebook} target="_blank" rel="noreferrer">Facebook</a>
              <a className="btn" href={profile.zaloLink} target="_blank" rel="noreferrer">Zalo</a>
              <a className="btn" href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>

          
        </Section>

        <Section id="skills" title="Kỹ năng">
          <SkillsBars />
        </Section>

        <Section id="projects" title="Dự án">
  <div className="small" style={{ marginBottom: 12 }}>
    Một vài dự án nổi bật của mình. Mình sẽ cập nhật thêm theo thời gian.
  </div>
  <ProjectsGrid />
</Section>

        <Section id="certs" title="Chứng chỉ">
          <CertificateGrid />
        </Section>

        <div id="contact" style={{ marginTop: 16 }}>
  <ContactClient />
</div>

        <div className="small" style={{ marginTop: 18, textAlign: "center" }}>
          © {new Date().getFullYear()} {profile.name}.
        </div>
      </main>
    </>
  );
}