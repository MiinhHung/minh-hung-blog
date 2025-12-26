"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";
import { motion } from "framer-motion";
import ImageModal from "@/components/ImageModal";

export default function CertificateGrid() {
  const [modal, setModal] = useState<{ open: boolean; src: string; title: string }>({
    open: false,
    src: "",
    title: "",
  });

  return (
    <>
      <ImageModal
        open={modal.open}
        src={modal.src}
        title={modal.title}
        onClose={() => setModal({ open: false, src: "", title: "" })}
      />

      <div className="certGrid">
        {profile.certificates.map((c, idx) => (
          <motion.div
            key={c.id}
            className="card glass certCard"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: idx * 0.05 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "start" }}>
              <div>
                <p className="certTitle">{c.title}</p>
                <div className="certOrg">{c.org}</div>
              </div>

              <a className="btn btnPrimary" href={c.link} target="_blank" rel="noreferrer">
                Xem chứng chỉ
              </a>
            </div>

            <div
              className="certPreviewWrap"
              onClick={() => setModal({ open: true, src: c.image, title: c.title })}
              style={{ cursor: "zoom-in" }}
              title="Click để xem ảnh lớn"
            >
              <img className="certThumb" src={c.image} alt={c.title} />
            </div>

            <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="badge">Credly</span>
              <span className="small" style={{ margin: 0 }}>
               
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}