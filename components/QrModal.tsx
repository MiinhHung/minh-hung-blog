"use client";

import { useMemo } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { profile } from "@/lib/profile";

function makeVCard() {
  // vCard 3.0 (đa số điện thoại nhận được)
  // Lưu ý: Không nhét link Facebook vào trường URL cũng được, nhưng mình để ở NOTE.
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    `TITLE:${profile.title}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `TEL;TYPE=CELL:${profile.zaloPhone}`,
    `NOTE:Facebook ${profile.facebook}`,
    "END:VCARD",
  ].join("\n");
}

export default function QrModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const vcard = useMemo(() => makeVCard(), []);

  if (!open) return null;

  return (
    <div className="modalOverlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="card modal" onClick={(e) => e.stopPropagation()}>
        <div className="section">
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:10}}>
            <div>
              <div className="h2">QR Liên hệ</div>
              <div className="small">Quét để lưu {profile.name}</div>
            </div>
            <button className="btn" onClick={onClose}>Đóng</button>
          </div>

          <div style={{display:"grid", placeItems:"center", padding:"14px 0"}}>
            <div style={{
              padding: 14,
              borderRadius: 16,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(216,177,90,0.22)"
            }}>
              <QRCodeCanvas value={vcard} size={240} bgColor="#0b0b0d" fgColor="#f4d484" />
            </div>
          </div>

          <div className="small" style={{wordBreak:"break-word"}}>
            {profile.email} • {profile.zaloPhone}
          </div>
        </div>
      </div>
    </div>
  );
}