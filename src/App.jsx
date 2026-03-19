import { useState } from "react";

const COLORS = {
  bg: "#0F0F0F",
  surface: "#1A1A1A",
  surfaceHover: "#222222",
  border: "#2A2A2A",
  accent: "#E8FF47",
  accentDark: "#C5DB2E",
  text: "#F0F0F0",
  textMuted: "#888",
  textFaint: "#555",
  success: "#4FFFB0",
  warning: "#FFB347",
  danger: "#FF5C5C",
};

const styles = {
  app: {
    fontFamily: "'Syne', sans-serif",
    background: COLORS.bg,
    color: COLORS.text,
    minHeight: "100vh",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    height: 64,
    borderBottom: `1px solid ${COLORS.border}`,
    background: COLORS.bg,
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: -1,
    color: COLORS.accent,
    cursor: "pointer",
  },
  logoSpan: { color: COLORS.text },
  navLinks: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  navBtn: {
    background: "none",
    border: "none",
    color: COLORS.textMuted,
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    transition: "all 0.2s",
  },
  navBtnActive: {
    background: COLORS.surface,
    color: COLORS.text,
  },
  accentBtn: {
    background: COLORS.accent,
    color: "#000",
    border: "none",
    padding: "9px 20px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    transition: "all 0.2s",
  },
};

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function Badge({ children, color = COLORS.accent }) {
  return (
    <span style={{
      background: color + "22",
      color,
      border: `1px solid ${color}44`,
      borderRadius: 6,
      padding: "2px 10px",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.5,
      textTransform: "uppercase",
    }}>
      {children}
    </span>
  );
}

function StarRating({ score = 4.7, count = 23 }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: COLORS.textMuted }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(score) ? COLORS.warning : COLORS.textFaint, fontSize: 12 }}>★</span>
      ))}
      <span style={{ color: COLORS.text, fontWeight: 700 }}>{score}</span>
      <span>({count} takas)</span>
    </span>
  );
}

function Avatar({ name, size = 36 }) {
  const initials = name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0,2);
  const colors = ["#E8FF47", "#4FFFB0", "#FF5C5C", "#FFB347", "#7EB3FF"];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color + "33",
      border: `2px solid ${color}66`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 800, color, flexShrink: 0,
    }}>{initials}</div>
  );
}

// ─── LISTING CARD ───────────────────────────────────────────────────────────

function ListingCard({ listing, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onClick(listing)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? COLORS.surfaceHover : COLORS.surface,
        border: `1px solid ${hovered ? COLORS.accent + "44" : COLORS.border}`,
        borderRadius: 14,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.2s",
        transform: hovered ? "translateY(-2px)" : "none",
      }}
    >
      <div style={{
        height: 180,
        background: `linear-gradient(135deg, ${listing.color}22 0%, ${listing.color}08 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 64,
        position: "relative",
      }}>
        {listing.emoji}
        <div style={{
          position: "absolute", top: 10, right: 10,
        }}>
          <Badge color={listing.color}>{listing.category}</Badge>
        </div>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{listing.title}</div>
        <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 10, lineHeight: 1.4 }}>
          {listing.description.slice(0, 60)}...
        </div>
        <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar name={listing.owner} size={24} />
            <span style={{ fontSize: 12, color: COLORS.textMuted }}>{listing.owner}</span>
          </div>
          <div style={{ fontSize: 12, color: COLORS.textFaint }}>{listing.location}</div>
        </div>
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>İstediği:</span>
          {listing.wants.slice(0,2).map((w,i) => (
            <Badge key={i} color={COLORS.success}>{w}</Badge>
          ))}
          {listing.wants.includes("Tüm Teklifler") && (
            <Badge color={COLORS.warning}>Açık</Badge>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ─────────────────────────────────────────────────────────────

const MOCK_LISTINGS = [
  { id:1, title:"MacBook Pro M1 2021", category:"Elektronik", emoji:"💻", color:"#7EB3FF", description:"14 inç, 16GB RAM, 512GB SSD, kutu ve şarj aleti dahil. Az kullanılmış, çizik yok.", owner:"Ahmet Yılmaz", location:"İstanbul", wants:["Fotoğraf Makinesi","Drone","Tüm Teklifler"], score:4.9, reviews:34 },
  { id:2, title:"Yamaha Akustik Gitar", category:"Müzik", emoji:"🎸", color:"#FFB347", description:"Yamaha F310, kılıf dahil. Yeni gibi durumda, nadiren çalındı.", owner:"Selin Kaya", location:"İzmir", wants:["Bisiklet","Spor Ekipmanı"], score:4.7, reviews:12 },
  { id:3, title:"Canon EOS 90D DSLR", category:"Fotoğraf", emoji:"📷", color:"#FF5C5C", description:"18-55mm lens dahil, 2 batarya, çanta. 15k deklanşör.", owner:"Murat Demir", location:"Ankara", wants:["Laptop","Tablet","Tüm Teklifler"], score:5.0, reviews:8 },
  { id:4, title:"Trek Marlin MTB Bisiklet", category:"Spor", emoji:"🚵", color:"#4FFFB0", description:"29 jant, hidrolik disk fren, 2022 model. Bakımlı, servise gidildi.", owner:"Zeynep Arslan", location:"Bursa", wants:["Kamera","Ses Sistemi"], score:4.6, reviews:19 },
  { id:5, title:"PlayStation 5 + 3 Oyun", category:"Oyun", emoji:"🎮", color:"#E8FF47", description:"PS5 Disc sürümü, DualSense 2 adet. Oyunlar: God of War, FIFA, Spider-Man.", owner:"Can Öztürk", location:"İstanbul", wants:["Tüm Teklifler"], score:4.8, reviews:27 },
  { id:6, title:"Rolex Submariner Replika", category:"Aksesuar", emoji:"⌚", color:"#C084FC", description:"Üst kalite replika, su geçirmez, tarih pencereli. Kutulu.", owner:"Deniz Yıldız", location:"Antalya", wants:["Altın","Döviz","Tüm Teklifler"], score:3.9, reviews:6 },
];

const CATEGORIES = ["Tümü", "Elektronik", "Araç-Gereç", "Müzik", "Fotoğraf", "Spor", "Oyun", "Giyim", "Ev & Yaşam", "Aksesuar"];

function HomePage({ setPage, setSelectedListing }) {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [search, setSearch] = useState("");

  const filtered = MOCK_LISTINGS.filter(l =>
    (activeCategory === "Tümü" || l.category === activeCategory) &&
    (search === "" || l.title.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      {/* Hero */}
      <div style={{
        padding: "72px 32px 56px",
        background: `radial-gradient(ellipse 60% 50% at 50% 0%, ${COLORS.accent}11 0%, transparent 70%)`,
        textAlign: "center",
        borderBottom: `1px solid ${COLORS.border}`,
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: COLORS.accent, marginBottom: 16, textTransform: "uppercase" }}>
          Türkiye'nin Takas Platformu
        </div>
        <h1 style={{
          fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 800,
          letterSpacing: -2,
          margin: "0 0 16px",
          lineHeight: 1.1,
        }}>
          Parasız al, <span style={{ color: COLORS.accent }}>takasla</span>.
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 18, maxWidth: 480, margin: "0 auto 32px" }}>
          İhtiyacın olmayanı ver, istediğini al. Para yok, banka yok, sadece değiş tokuş.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button style={{ ...styles.accentBtn, padding: "12px 28px", fontSize: 15 }} onClick={() => setPage("create")}>
            + İlan Ver
          </button>
          <button style={{ ...styles.navBtn, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: "12px 24px" }}>
            Nasıl Çalışır?
          </button>
        </div>
        <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 40 }}>
          {[["12.400+","Aktif İlan"],["8.200+","Kayıtlı Kullanıcı"],["31.000+","Başarılı Takas"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.accent }}>{n}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Filter */}
      <div style={{ padding: "24px 32px 0" }}>
        <input
          placeholder="İlan ara... (MacBook, bisiklet, kamera...)"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: "100%",
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 10,
            padding: "12px 18px",
            color: COLORS.text,
            fontSize: 15,
            fontFamily: "'Syne', sans-serif",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>
      <div style={{ padding: "16px 32px", display: "flex", gap: 8, overflowX: "auto" }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              ...styles.navBtn,
              border: `1px solid ${activeCategory === cat ? COLORS.accent : COLORS.border}`,
              color: activeCategory === cat ? COLORS.accent : COLORS.textMuted,
              background: activeCategory === cat ? COLORS.accent + "11" : "none",
              whiteSpace: "nowrap",
              padding: "7px 14px",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 20,
        padding: "8px 32px 48px",
      }}>
        {filtered.map(l => (
          <ListingCard key={l.id} listing={l} onClick={(listing) => { setSelectedListing(listing); setPage("detail"); }} />
        ))}
      </div>
    </div>
  );
}

// ─── LISTING DETAIL ─────────────────────────────────────────────────────────

function ListingDetail({ listing, setPage }) {
  const [offerSent, setOfferSent] = useState(false);
  const [activeTab, setActiveTab] = useState("info");
  const [offerText, setOfferText] = useState("");
  const [selectedWant, setSelectedWant] = useState("");

  if (!listing) return null;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      <button
        onClick={() => setPage("home")}
        style={{ ...styles.navBtn, color: COLORS.textMuted, padding: "6px 0", marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}
      >
        ← Geri Dön
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
        {/* Left */}
        <div>
          <div style={{
            height: 280,
            background: `linear-gradient(135deg, ${listing.color}22, ${listing.color}08)`,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 100,
            marginBottom: 20,
            border: `1px solid ${COLORS.border}`,
          }}>
            {listing.emoji}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
            {["info","teklifler","degerleme"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.navBtn,
                  borderBottom: activeTab === tab ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                  borderRadius: 0,
                  color: activeTab === tab ? COLORS.accent : COLORS.textMuted,
                  paddingBottom: 12,
                }}
              >
                {tab === "info" ? "Ürün Bilgisi" : tab === "teklifler" ? "Teklifler (3)" : "Değerlendirmeler"}
              </button>
            ))}
          </div>

          {activeTab === "info" && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>{listing.title}</h2>
              <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                <Badge color={listing.color}>{listing.category}</Badge>
                <Badge color={COLORS.success}>Sıfır Gibi</Badge>
                <Badge color={COLORS.textMuted}>📍 {listing.location}</Badge>
              </div>
              <p style={{ color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 20 }}>{listing.description}</p>

              <div style={{ background: COLORS.surface, borderRadius: 12, padding: 20, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 13, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>Ürün Özellikleri</div>
                {[["Durum","İyi — Az Kullanılmış"],["Yaş","2 Yıl"],["Marka","Orijinal"],["Garanti","Yok"]].map(([k,v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}`, fontSize: 14 }}>
                    <span style={{ color: COLORS.textMuted }}>{k}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: COLORS.surface, borderRadius: 12, padding: 20 }}>
                <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 13, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1 }}>Karşılığında İstediği</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {listing.wants.map((w, i) => (
                    <Badge key={i} color={w === "Tüm Teklifler" ? COLORS.warning : COLORS.success}>{w}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "teklifler" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { name:"Fatma Şahin", offer:"Sony A7III Fotoğraf Makinesi + 2 Lens", time:"2 saat önce", status:"Bekliyor" },
                { name:"Okan Çelik", offer:"iPad Pro M2 + Apple Kalem", time:"5 saat önce", status:"Bekliyor" },
                { name:"Rana Aydın", offer:"DJI Mini 3 Drone + Ekstra Batarya", time:"1 gün önce", status:"Reddedildi" },
              ].map((t, i) => (
                <div key={i} style={{
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 12,
                  padding: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}>
                  <Avatar name={t.name} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 2 }}>{t.offer}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <Badge color={t.status === "Bekliyor" ? COLORS.warning : COLORS.danger}>{t.status}</Badge>
                    <div style={{ color: COLORS.textFaint, fontSize: 11, marginTop: 4 }}>{t.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "degerleme" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: COLORS.surface, borderRadius: 12, padding: 20, display: "flex", alignItems: "center", gap: 16, marginBottom: 4 }}>
                <div style={{ fontSize: 42, fontWeight: 800, color: COLORS.accent }}>{listing.score}</div>
                <div>
                  <StarRating score={listing.score} count={listing.reviews} />
                  <div style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 4 }}>{listing.reviews} tamamlanmış takas</div>
                </div>
              </div>
              {[
                { name:"Burak T.", comment:"Ürün tam açıklandığı gibi, çok memnun kaldım. Hızlı teslimat yaptı.", score:5, time:"3 gün önce" },
                { name:"Ece M.", comment:"Güvenilir kullanıcı, iletişim çok iyiydi. Tavsiye ederim.", score:5, time:"1 hafta önce" },
                { name:"Hakan K.", comment:"Ürün beklediğimden biraz daha yıpranmıştı ama anlayışlıydı.", score:4, time:"2 hafta önce" },
              ].map((r, i) => (
                <div key={i} style={{ background: COLORS.surface, borderRadius: 12, padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <Avatar name={r.name} size={28} />
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{r.name}</span>
                    <StarRating score={r.score} count={0} />
                    <span style={{ color: COLORS.textFaint, fontSize: 11, marginLeft: "auto" }}>{r.time}</span>
                  </div>
                  <p style={{ color: COLORS.textMuted, fontSize: 13, margin: 0 }}>{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right — Offer Panel */}
        <div style={{ position: "sticky", top: 80, height: "fit-content" }}>
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 16, borderBottom: `1px solid ${COLORS.border}` }}>
              <Avatar name={listing.owner} size={44} />
              <div>
                <div style={{ fontWeight: 700 }}>{listing.owner}</div>
                <StarRating score={listing.score} count={listing.reviews} />
              </div>
            </div>

            {!offerSent ? (
              <>
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Teklif Gönder</div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>Ne teklif ediyorsunuz?</label>
                  <textarea
                    value={offerText}
                    onChange={e => setOfferText(e.target.value)}
                    placeholder="Örn: Samsung Galaxy S23 + kutu ve şarj aleti..."
                    rows={3}
                    style={{
                      width: "100%",
                      background: COLORS.bg,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "10px 14px",
                      color: COLORS.text,
                      fontSize: 13,
                      fontFamily: "'Syne', sans-serif",
                      resize: "none",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>Hangi kategoride teklif ediyorsunuz?</label>
                  <select
                    value={selectedWant}
                    onChange={e => setSelectedWant(e.target.value)}
                    style={{
                      width: "100%",
                      background: COLORS.bg,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "10px 14px",
                      color: COLORS.text,
                      fontSize: 13,
                      fontFamily: "'Syne', sans-serif",
                      outline: "none",
                    }}
                  >
                    <option value="">Kategori seçin...</option>
                    {listing.wants.map((w, i) => <option key={i} value={w}>{w}</option>)}
                  </select>
                </div>
                <button
                  onClick={() => setOfferSent(true)}
                  style={{ ...styles.accentBtn, width: "100%", padding: "12px", fontSize: 14 }}
                >
                  Teklif Gönder
                </button>
                <button style={{ ...styles.navBtn, width: "100%", marginTop: 8, border: `1px solid ${COLORS.border}`, color: COLORS.text }}>
                  💬 Mesaj Gönder
                </button>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Teklif Gönderildi!</div>
                <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 16 }}>
                  {listing.owner} teklifinizi değerlendirince bildirim alacaksınız.
                </div>
                <button onClick={() => setOfferSent(false)} style={{ ...styles.navBtn, border: `1px solid ${COLORS.border}`, color: COLORS.textMuted }}>
                  Yeni Teklif Ver
                </button>
              </div>
            )}
          </div>

          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, marginTop: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
              Güven & Güvenlik
            </div>
            {["✅ Kimlik doğrulanmış","⭐ 4.9 puan, 34 takas","📍 Konum: İstanbul","🕒 Aktif: 2 saat önce"].map((item, i) => (
              <div key={i} style={{ fontSize: 13, color: COLORS.textMuted, padding: "4px 0" }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CREATE LISTING ─────────────────────────────────────────────────────────

const WANT_OPTIONS = ["Elektronik","Fotoğraf Makinesi","Bisiklet","Laptop","Tablet","Araç","Spor Ekipmanı","Müzik Aleti","Giyim","Ev Eşyası","Tüm Teklifler"];

function CreateListing({ setPage }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title:"", category:"", description:"", condition:"", wants:[] });
  const [submitted, setSubmitted] = useState(false);

  const toggleWant = (w) => {
    setForm(f => ({
      ...f,
      wants: f.wants.includes(w) ? f.wants.filter(x => x !== w) : [...f.wants, w]
    }));
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: 520, margin: "80px auto", textAlign: "center", padding: "0 24px" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>🚀</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>İlanınız Yayında!</h2>
        <p style={{ color: COLORS.textMuted, marginBottom: 28 }}>Teklifler gelmeye başladığında bildirim alacaksınız.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button style={styles.accentBtn} onClick={() => { setSubmitted(false); setStep(1); }}>Yeni İlan Ver</button>
          <button style={{ ...styles.navBtn, border: `1px solid ${COLORS.border}`, color: COLORS.text }} onClick={() => setPage("home")}>Ana Sayfa</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 620, margin: "0 auto", padding: "32px 24px" }}>
      <button onClick={() => setPage("home")} style={{ ...styles.navBtn, color: COLORS.textMuted, padding: "6px 0", marginBottom: 24 }}>
        ← Geri Dön
      </button>
      <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>Yeni İlan Oluştur</h2>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32, borderBottom: `1px solid ${COLORS.border}` }}>
        {["Ürün Bilgisi","Fotoğraflar","Ne İstiyorsun?"].map((s, i) => (
          <div key={s} style={{
            flex: 1, padding: "10px 0", textAlign: "center",
            fontSize: 13, fontWeight: 700,
            borderBottom: step === i+1 ? `2px solid ${COLORS.accent}` : "2px solid transparent",
            color: step === i+1 ? COLORS.accent : step > i+1 ? COLORS.success : COLORS.textFaint,
            cursor: "pointer",
          }} onClick={() => step > i+1 && setStep(i+1)}>
            {step > i+1 ? "✓ " : ""}{s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { label:"İlan Başlığı", key:"title", placeholder:"Örn: MacBook Pro M1 2021 14 inç" },
            { label:"Marka / Model", key:"brand", placeholder:"Örn: Apple MacBook Pro" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>{label}</label>
              <input
                value={form[key] || ""}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                style={{
                  width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                  borderRadius: 8, padding: "11px 14px", color: COLORS.text, fontSize: 14,
                  fontFamily: "'Syne', sans-serif", outline: "none", boxSizing: "border-box",
                }}
              />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>Kategori</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{
                width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                borderRadius: 8, padding: "11px 14px", color: form.category ? COLORS.text : COLORS.textFaint,
                fontSize: 14, fontFamily: "'Syne', sans-serif", outline: "none",
              }}
            >
              <option value="">Kategori seçin...</option>
              {CATEGORIES.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>Ürün Durumu</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["Sıfır","Sıfır Gibi","İyi","Orta","Yıpranmış"].map(c => (
                <button
                  key={c}
                  onClick={() => setForm(f => ({ ...f, condition: c }))}
                  style={{
                    ...styles.navBtn,
                    flex: 1,
                    border: `1px solid ${form.condition === c ? COLORS.accent : COLORS.border}`,
                    color: form.condition === c ? COLORS.accent : COLORS.textMuted,
                    background: form.condition === c ? COLORS.accent + "11" : "none",
                    padding: "8px 6px", fontSize: 12,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6, display: "block" }}>Açıklama</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Ürününüzü detaylı açıklayın. Eksikleri, varsa hasarı, ne zaman aldığınızı yazın..."
              rows={5}
              style={{
                width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                borderRadius: 8, padding: "11px 14px", color: COLORS.text, fontSize: 14,
                fontFamily: "'Syne', sans-serif", resize: "vertical", outline: "none", boxSizing: "border-box",
              }}
            />
          </div>
          <button style={{ ...styles.accentBtn, padding: "13px", fontSize: 14 }} onClick={() => setStep(2)}>
            Devam → Fotoğraflar
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{
            border: `2px dashed ${COLORS.border}`,
            borderRadius: 14,
            padding: "48px 24px",
            textAlign: "center",
            marginBottom: 20,
            cursor: "pointer",
            transition: "all 0.2s",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Fotoğraf Yükle</div>
            <div style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 16 }}>Sürükle bırak veya tıkla</div>
            <button style={{ ...styles.accentBtn, fontSize: 13 }}>Dosya Seç</button>
            <div style={{ color: COLORS.textFaint, fontSize: 12, marginTop: 12 }}>Maks. 8 fotoğraf • JPG, PNG • 10MB</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{
                height: 80, background: COLORS.surface, borderRadius: 8,
                border: `1px dashed ${COLORS.border}`, display: "flex",
                alignItems: "center", justifyContent: "center",
                color: COLORS.textFaint, fontSize: 20, cursor: "pointer",
              }}>+</div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ ...styles.navBtn, border: `1px solid ${COLORS.border}`, color: COLORS.text, flex: 1 }} onClick={() => setStep(1)}>← Geri</button>
            <button style={{ ...styles.accentBtn, flex: 2, padding: "13px" }} onClick={() => setStep(3)}>Devam → Ne İstiyorsun?</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 20 }}>
            Karşılığında ne almak istiyorsunuz? Birden fazla seçebilirsiniz.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
            {WANT_OPTIONS.map(w => (
              <button
                key={w}
                onClick={() => toggleWant(w)}
                style={{
                  ...styles.navBtn,
                  border: `1px solid ${form.wants.includes(w) ? (w === "Tüm Teklifler" ? COLORS.warning : COLORS.success) : COLORS.border}`,
                  color: form.wants.includes(w) ? (w === "Tüm Teklifler" ? COLORS.warning : COLORS.success) : COLORS.textMuted,
                  background: form.wants.includes(w) ? (w === "Tüm Teklifler" ? COLORS.warning : COLORS.success) + "11" : "none",
                }}
              >
                {w === "Tüm Teklifler" ? "🔓 " : ""}{w}
              </button>
            ))}
          </div>
          {form.wants.length > 0 && (
            <div style={{ background: COLORS.surface, borderRadius: 10, padding: 14, marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>Seçilenler:</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {form.wants.map((w, i) => <Badge key={i} color={w === "Tüm Teklifler" ? COLORS.warning : COLORS.success}>{w}</Badge>)}
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ ...styles.navBtn, border: `1px solid ${COLORS.border}`, color: COLORS.text, flex: 1 }} onClick={() => setStep(2)}>← Geri</button>
            <button
              style={{ ...styles.accentBtn, flex: 2, padding: "13px", opacity: form.wants.length === 0 ? 0.5 : 1 }}
              onClick={() => form.wants.length > 0 && setSubmitted(true)}
            >
              🚀 İlanı Yayınla
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PROFILE PAGE ───────────────────────────────────────────────────────────

function ProfilePage() {
  const [activeTab, setActiveTab] = useState("ilanlar");
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{
        background: COLORS.surface,
        borderRadius: 16,
        padding: 28,
        display: "flex",
        alignItems: "center",
        gap: 24,
        marginBottom: 24,
        border: `1px solid ${COLORS.border}`,
      }}>
        <Avatar name="Ahmet Yılmaz" size={72} />
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 22 }}>Ahmet Yılmaz</h2>
          <div style={{ color: COLORS.textMuted, fontSize: 13, margin: "4px 0 10px" }}>📍 İstanbul • Üyelik: Ocak 2024</div>
          <StarRating score={4.9} count={34} />
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[["34","Takas"],["12","İlan"],["98%","Yanıt"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.accent }}>{n}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Rozetler */}
      <div style={{ background: COLORS.surface, borderRadius: 12, padding: 20, marginBottom: 20, border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Rozetler</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { icon:"⭐", label:"Güvenilir Üye", color: COLORS.warning },
            { icon:"🔥", label:"Aktif Takasçı", color: COLORS.danger },
            { icon:"✅", label:"Kimlik Doğrulandı", color: COLORS.success },
            { icon:"💎", label:"Premium Üye", color: "#C084FC" },
          ].map((r, i) => (
            <div key={i} style={{
              background: r.color + "11",
              border: `1px solid ${r.color}44`,
              borderRadius: 10,
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              color: r.color,
              fontWeight: 700,
            }}>
              {r.icon} {r.label}
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
        {["ilanlar","teklifler","degerlendirmeler"].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            ...styles.navBtn,
            borderBottom: activeTab === tab ? `2px solid ${COLORS.accent}` : "2px solid transparent",
            borderRadius: 0,
            color: activeTab === tab ? COLORS.accent : COLORS.textMuted,
            paddingBottom: 12,
          }}>
            {tab === "ilanlar" ? "İlanlarım (5)" : tab === "teklifler" ? "Tekliflerim (3)" : "Değerlendirmeler (34)"}
          </button>
        ))}
      </div>

      {activeTab === "ilanlar" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
          {MOCK_LISTINGS.slice(0, 4).map(l => (
            <div key={l.id} style={{
              background: COLORS.surface, border: `1px solid ${COLORS.border}`,
              borderRadius: 12, padding: 16,
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{l.emoji}</div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{l.title}</div>
              <div style={{ color: COLORS.textMuted, fontSize: 12, marginTop: 4 }}>{l.location}</div>
              <div style={{ marginTop: 10 }}><Badge color={COLORS.success}>Aktif</Badge></div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "teklifler" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { to:"Selin Kaya", offer:"Laptop ↔ Gitar", status:"Bekliyor", emoji:"🎸" },
            { to:"Murat Demir", offer:"Tablet ↔ Kamera", status:"Kabul Edildi", emoji:"📷" },
            { to:"Can Öztürk", offer:"Kulaklık ↔ PS5", status:"Reddedildi", emoji:"🎮" },
          ].map((t, i) => (
            <div key={i} style={{
              background: COLORS.surface, border: `1px solid ${COLORS.border}`,
              borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 14,
            }}>
              <span style={{ fontSize: 28 }}>{t.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{t.offer}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 12 }}>→ {t.to}</div>
              </div>
              <Badge color={t.status === "Kabul Edildi" ? COLORS.success : t.status === "Bekliyor" ? COLORS.warning : COLORS.danger}>
                {t.status}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MESSAGES ───────────────────────────────────────────────────────────────

const MOCK_CHATS = [
  { id:1, name:"Selin Kaya", lastMsg:"Evet uygun, ne zaman buluşabiliriz?", time:"14:32", unread:2, emoji:"🎸" },
  { id:2, name:"Murat Demir", lastMsg:"Kameranın orijinal kutusunu var mı?", time:"12:10", unread:0, emoji:"📷" },
  { id:3, name:"Can Öztürk", lastMsg:"Tamam görüşürüz!", time:"Dün", unread:0, emoji:"🎮" },
];

function MessagesPage() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from:"them", text:"Merhaba! Gitar takası için teklif gönderdim.", time:"14:20" },
    { from:"me", text:"Merhaba Selin Hanım, teklifinizi gördüm. Bisikletinizi yerinde görebilir miyim?", time:"14:25" },
    { from:"them", text:"Evet uygun, ne zaman buluşabiliriz?", time:"14:32" },
  ]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { from:"me", text:input, time:"Şimdi" }]);
    setInput("");
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 64px)" }}>
      {/* Sidebar */}
      <div style={{ width: 300, borderRight: `1px solid ${COLORS.border}`, overflowY: "auto" }}>
        <div style={{ padding: "16px 16px 8px", fontWeight: 700, fontSize: 16, borderBottom: `1px solid ${COLORS.border}` }}>
          Mesajlar
        </div>
        {MOCK_CHATS.map(chat => (
          <div
            key={chat.id}
            onClick={() => setActiveChat(chat)}
            style={{
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
              background: activeChat.id === chat.id ? COLORS.surface : "none",
              borderBottom: `1px solid ${COLORS.border}`,
              transition: "background 0.2s",
            }}
          >
            <div style={{ position: "relative" }}>
              <Avatar name={chat.name} />
              {chat.unread > 0 && (
                <div style={{
                  position: "absolute", top: -2, right: -2,
                  background: COLORS.accent, color: "#000",
                  borderRadius: "50%", width: 16, height: 16,
                  fontSize: 10, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{chat.unread}</div>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14, display: "flex", justifyContent: "space-between" }}>
                <span>{chat.name}</span>
                <span style={{ color: COLORS.textFaint, fontSize: 11, fontWeight: 400 }}>{chat.time}</span>
              </div>
              <div style={{ color: COLORS.textMuted, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {chat.emoji} {chat.lastMsg}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar name={activeChat.name} />
          <div>
            <div style={{ fontWeight: 700 }}>{activeChat.name}</div>
            <div style={{ fontSize: 12, color: COLORS.success }}>● Çevrimiçi</div>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.from === "me" ? "flex-end" : "flex-start",
            }}>
              <div style={{
                background: msg.from === "me" ? COLORS.accent : COLORS.surface,
                color: msg.from === "me" ? "#000" : COLORS.text,
                borderRadius: msg.from === "me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                padding: "10px 14px",
                maxWidth: "65%",
                fontSize: 14,
              }}>
                {msg.text}
                <div style={{ fontSize: 10, marginTop: 4, opacity: 0.6, textAlign: "right" }}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Mesajınızı yazın..."
            style={{
              flex: 1, background: COLORS.surface, border: `1px solid ${COLORS.border}`,
              borderRadius: 10, padding: "10px 14px", color: COLORS.text,
              fontSize: 14, fontFamily: "'Syne', sans-serif", outline: "none",
            }}
          />
          <button onClick={send} style={{ ...styles.accentBtn, padding: "10px 18px" }}>Gönder</button>
        </div>
      </div>
    </div>
  );
}

// ─── APP SHELL ───────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedListing, setSelectedListing] = useState(null);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <div style={styles.app}>
        <nav style={styles.nav}>
          <div style={styles.logo} onClick={() => setPage("home")}>
            takas<span style={styles.logoSpan}>la</span>
          </div>
          <div style={styles.navLinks}>
            {[["home","İlanlar"],["messages","Mesajlar"],["profile","Profilim"]].map(([p, label]) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{ ...styles.navBtn, ...(page === p ? styles.navBtnActive : {}) }}
              >
                {label}
              </button>
            ))}
            <button style={styles.accentBtn} onClick={() => setPage("create")}>+ İlan Ver</button>
          </div>
        </nav>

        {page === "home" && <HomePage setPage={setPage} setSelectedListing={setSelectedListing} />}
        {page === "detail" && <ListingDetail listing={selectedListing} setPage={setPage} />}
        {page === "create" && <CreateListing setPage={setPage} />}
        {page === "profile" && <ProfilePage />}
        {page === "messages" && <MessagesPage />}
      </div>
    </>
  );
}
