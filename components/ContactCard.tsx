import { profile } from "@/lib/profile";

export default function ContactCard({ onOpenQr }: { onOpenQr: () => void }) {
  return (
    <div className="card">
      <div className="section">
        <div style={{display:"flex", justifyContent:"space-between", gap:12, flexWrap:"wrap"}}>
          <div>
            <div className="h2">Thông tin liên hệ</div>
            <div className="small">
              <div><b>Email:</b> <a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              <div><b>Facebook:</b> <a href={profile.facebook} target="_blank" rel="noreferrer">/miinh.hung.481350</a></div>
              <div><b>Zalo:</b> <a href={profile.zaloLink} target="_blank" rel="noreferrer">{profile.zaloPhone}</a></div>
            </div>
          </div>

          <div style={{display:"flex", gap:10, alignItems:"center", flexWrap:"wrap"}}>
            <button className="btn btnGold" onClick={onOpenQr}>Mở QR liên hệ</button>
            <a className="btn" href={profile.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a className="btn" href={profile.zaloLink} target="_blank" rel="noreferrer">Zalo</a>
          </div>
        </div>

        <hr className="sep" />
        <div className="small">
            Quét mã QR để lưu liên hệ (vCard) • Email/Facebook/Zalo
        </div>
      </div>
    </div>
  );
}