"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function CertificatePreviewPopover({
  open,
  src,
  title,
  x,
  y,
  onClose,
}: {
  open: boolean;
  src: string;
  title: string;
  x: number;
  y: number;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.12 }}
          style={{
            position: "fixed",
            left: x + 16,
            top: y + 16,
            width: 460,
            maxWidth: "min(460px, calc(100vw - 32px))",
            zIndex: 9999,
            pointerEvents: "none", // để không bị “chặn hover”
          }}
        >
          <div
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(244,212,132,0.35)",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 26px 80px rgba(0,0,0,0.6)",
            }}
          >
            <img
              src={src}
              alt={title}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                objectFit: "contain",
                background: "rgba(0,0,0,0.35)",
              }}
            />
            <div
              style={{
                padding: "10px 12px",
                fontSize: 13,
                color: "rgba(255,255,255,0.78)",
                borderTop: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              {title}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
} 