"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";

function GroupCard({
  title,
  items,
}: {
  title: string;
  items: { name: string; percent: number }[];
}) {
  return (
    <div className="card glass skillCard">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontWeight: 700 }}>{title}</div>
        <span className="badge">%</span>
      </div>

      {items.map((s) => (
        <div key={s.name} style={{ marginTop: 14 }}>
          {/* Top row: name left, percent right (giống ảnh bạn gửi) */}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <div className="skillName" style={{ minWidth: "unset" }}>{s.name}</div>
            <div className="skillPct">{s.percent}%</div>
          </div>

          {/* Bar */}
          <div className="bar" style={{ marginTop: 10 }} aria-label={`${s.name} ${s.percent}%`}>
            <motion.div
              className="barFill"
              initial={{ width: 0 }}
              whileInView={{ width: `${s.percent}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SkillsBars() {
  const { frontend, backend, tools } = profile.skills;

  return (
    <div className="skillsGrid">
      <GroupCard title="Frontend" items={frontend} />
      <GroupCard title="Backend" items={backend} />

      <div className="card glass skillCard">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
          <div style={{ fontWeight: 700 }}>Tools</div>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <div className="small" style={{ marginTop: 10 }}>
          Công cụ:
        </div>

        {tools.map((t) => (
          <div key={t.name} style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <div className="skillName" style={{ minWidth: "unset" }}>{t.name}</div>
              <div className="skillPct">{t.percent}%</div>
            </div>

            <div className="bar" style={{ marginTop: 10 }} aria-label={`${t.name} ${t.percent}%`}>
              <motion.div
                className="barFill"
                initial={{ width: 0 }}
                whileInView={{ width: `${t.percent}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}