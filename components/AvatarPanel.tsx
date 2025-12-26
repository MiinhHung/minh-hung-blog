"use client";

import { profile } from "@/lib/profile";
import { motion } from "framer-motion";

export default function AvatarPanel({ onOpenQr }: { onOpenQr: () => void }) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="card glass avatarCard"
    >
      {/* Bạn thay ảnh vào public/avatar.jpg */}
      <motion.img
        src="/avatar.jpg"
        alt="Avatar"
        className="avatarImg"
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
      />

      <div className="avatarMeta">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
          <div>
            <div style={{ fontWeight: 700 }}>{profile.name}</div>
            <div className="small" style={{ marginTop: 2 }}>{profile.title}</div>
          </div>
          <span className="badge">Profile</span>
        </div>

        <div className="tags">
          <span className="tag">HTML/CSS</span>
          <span className="tag">JavaScript</span>
          <span className="tag">GitHub</span>
          <span className="tag">Networking basics</span>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
  <button className="btn btnPrimary" onClick={onOpenQr}>Kết nối với mình</button>
  <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
  <a className="btn" href={profile.facebook} target="_blank" rel="noreferrer">Facebook</a>
  <a className="btn" href={profile.zaloLink} target="_blank" rel="noreferrer">Zalo</a>
</div>

        <div className="qrBox">
          <div className="small" style={{ margin: 0 }}>
            Quét QR để lưu liên hệ (vCard) • Email/Facebook/Zalo
          </div>
          <button className="btn" onClick={onOpenQr}>Mở QR</button>
        </div>
      </div>
    </motion.aside>
  );
}