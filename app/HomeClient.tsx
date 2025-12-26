"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AvatarPanel from "@/components/AvatarPanel";
import QrModal from "@/components/QrModal";
import { profile } from "@/lib/profile";

export default function HomeClient() {
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <>
      <div className="gridHero" style={{ marginTop: 16 }}>
        <motion.div
          className="card glass"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="section">
            <span className="badge">Xin chào, mình là</span>
            <h1 className="h1" style={{ marginTop: 10 }}>{profile.name}</h1>
            <div className="small" style={{ fontSize: 16 }}>{profile.title}</div>

            <hr className="sep" />

            <div className="small">
              {profile.bio.map((line, idx) => (
                <p key={idx} style={{ margin: "10px 0" }}>{line}</p>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
              <a className="btn btnPrimary" href="#projects">Xem dự án</a>
              <a className="btn" href="#certs">Chứng chỉ</a>
              <button className="btn" onClick={() => setQrOpen(true)}>QR liên hệ</button>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
              <span className="badge">3 Certificates</span>
              <span className="badge">Portfolio</span>
            </div>
          </div>
        </motion.div>

        {/* Cột phải: chỉ render 1 lần + hạ xuống */}
        <div className="heroRightOffset">
          <AvatarPanel onOpenQr={() => setQrOpen(true)} />
        </div>
      </div>

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </>
  );
}