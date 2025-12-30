import Link from "next/link";
import { profile } from "@/lib/profile";

type Status = "Completed" | "In progress" | string;

function StatusBadge({ status }: { status: Status }) {
  const cls =
    status === "Completed"
      ? "statusPill statusDone"
      : status === "In progress"
      ? "statusPill statusProg"
      : "statusPill";

  return <span className={cls}>{status}</span>;
}

export default function ProjectsGrid() {
  const projects = profile.projects ?? [];
  const mini = profile.miniProjectsNote;

  return (
    <div className="projectGrid">
      {projects.map((p) => (
        <div key={p.id} className="card glass projectCard">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <p className="projectTitle">{p.name}</p>
            <StatusBadge status={p.status} />
          </div>

          <div className="projectDesc">{p.desc}</div>

          <div className="projectTagRow">
            {(p.tags ?? []).slice(0, 4).map((t: string) => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>

          <div className="projectFooter">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="btn" href={p.source} target="_blank" rel="noreferrer">
                Source
              </a>
{p.demoVideo ? (
  <a className="btn btnPrimary" href={p.demoVideo} target="_blank" rel="noreferrer">
    Video demo
  </a>
) : null}
              
            </div>
          </div>
        </div>
      ))}

      {/* Card mini projects */}
      <div className="card glass projectCard">
        <span className="badge">Mini Projects</span>
        <p className="projectTitle" style={{ marginTop: 10 }}>{mini?.title ?? "Mini Projects sắp bổ sung"}</p>
        <div className="projectDesc">{mini?.desc ?? "Mình sẽ cập nhật thêm mini projects."}</div>

        <div className="projectTagRow">
          {(mini?.chips ?? ["JS", "API", "UI"]).map((t: string) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>

        <div className="projectFooter">
          <Link className="btn btnPrimary" href={mini?.link ?? profile.github}>
            {mini?.linkText ?? "Xem tất cả repo"}
          </Link>
        </div>
      </div>
    </div>
  );
  
}
