import { useState } from "react";
import {
  Home,
  ShoppingBag,
  Package,
  User,
  Bell,
  Coins,
  Sprout,
  Star,
  ChevronRight,
  Plus,
  Minus,
  X,
  Check,
  LogIn,
  Eye,
  EyeOff,
  Droplets,
  Sun,
  Wind,
  TreePine,
  ArrowLeft,
} from "lucide-react";

type Screen = "login" | "home" | "farm" | "shop" | "inventory" | "profile" | "notif";

// ─── pixel button ─────────────────────────────────────────────────────────────
function PixelBtn({
  children,
  color = "yellow",
  onClick,
  className = "",
  small = false,
}: {
  children: React.ReactNode;
  color?: "yellow" | "green" | "red" | "blue" | "brown";
  onClick?: () => void;
  className?: string;
  small?: boolean;
}) {
  const colors = {
    yellow: "bg-[#E8A020] border-[#A06010] text-[#2C1810] shadow-[0_4px_0_#A06010] active:shadow-[0_1px_0_#A06010] active:translate-y-[3px]",
    green:  "bg-[#5BA832] border-[#3A7020] text-white shadow-[0_4px_0_#3A7020] active:shadow-[0_1px_0_#3A7020] active:translate-y-[3px]",
    red:    "bg-[#D63B2F] border-[#962820] text-white shadow-[0_4px_0_#962820] active:shadow-[0_1px_0_#962820] active:translate-y-[3px]",
    blue:   "bg-[#3A8FC8] border-[#245E88] text-white shadow-[0_4px_0_#245E88] active:shadow-[0_1px_0_#245E88] active:translate-y-[3px]",
    brown:  "bg-[#8B5E3C] border-[#5A3A1A] text-white shadow-[0_4px_0_#5A3A1A] active:shadow-[0_1px_0_#5A3A1A] active:translate-y-[3px]",
  };
  return (
    <button
      onClick={onClick}
      className={`${small ? "px-3 py-1 text-[9px]" : "px-4 py-2 text-[10px]"} font-['Press_Start_2P'] border-2 rounded-none transition-all duration-75 cursor-pointer select-none ${colors[color]} ${className}`}
    >
      {children}
    </button>
  );
}

// ─── pixel card ───────────────────────────────────────────────────────────────
function PixelCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#F5E6C8] border-2 border-[#5A3A1A] shadow-[3px_3px_0_#5A3A1A] ${className}`}>
      {children}
    </div>
  );
}

// ─── status bar ───────────────────────────────────────────────────────────────
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-3 py-1 bg-[#1A0E06] text-white text-[9px] font-['VT323'] tracking-wider">
      <span>9:41</span>
      <div className="flex gap-1 items-center">
        <span>●●●</span>
        <span>WiFi</span>
        <span>🔋</span>
      </div>
    </div>
  );
}

// ─── top header ───────────────────────────────────────────────────────────────
function TopBar({
  coins, gems, level, onNotif, notifCount,
}: {
  coins: number; gems: number; level: number; onNotif: () => void; notifCount: number;
}) {
  return (
    <div className="flex items-center justify-between px-3 py-2 bg-[#3A7020] border-b-2 border-[#5A3A1A]">
      <div className="flex items-center gap-1 bg-[#E8A020] border-2 border-[#A06010] px-2 py-0.5">
        <Star size={10} className="fill-[#2C1810] stroke-[#2C1810]" />
        <span className="font-['Press_Start_2P'] text-[7px] text-[#2C1810]">Lv.{level}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-[#F5E6C8] border border-[#5A3A1A] px-2 py-0.5">
          <Coins size={10} className="text-[#E8A020]" />
          <span className="font-['VT323'] text-[13px] text-[#2C1810]">{coins.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 bg-[#F5E6C8] border border-[#5A3A1A] px-2 py-0.5">
          <span className="text-[10px]">💎</span>
          <span className="font-['VT323'] text-[13px] text-[#2C1810]">{gems}</span>
        </div>
      </div>
      <button onClick={onNotif} className="relative p-1 bg-[#F5E6C8] border border-[#5A3A1A] cursor-pointer">
        <Bell size={14} className="text-[#2C1810]" />
        {notifCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#D63B2F] text-white text-[7px] font-['Press_Start_2P'] w-3.5 h-3.5 flex items-center justify-center border border-[#2C1810]">
            {notifCount}
          </span>
        )}
      </button>
    </div>
  );
}

// ─── bottom nav ───────────────────────────────────────────────────────────────
function BottomNav({ current, onChange }: { current: Screen; onChange: (s: Screen) => void }) {
  const tabs: { id: Screen; icon: React.ReactNode; label: string }[] = [
    { id: "home",      icon: <Home size={16} />,        label: "Beranda" },
    { id: "farm",      icon: <Sprout size={16} />,      label: "Ladang" },
    { id: "shop",      icon: <ShoppingBag size={16} />, label: "Toko" },
    { id: "inventory", icon: <Package size={16} />,     label: "Inventori" },
    { id: "profile",   icon: <User size={16} />,        label: "Profil" },
  ];
  return (
    <div className="flex bg-[#3A1A08] border-t-2 border-[#5A3A1A]">
      {tabs.map((t) => {
        const active = current === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 cursor-pointer transition-colors duration-100 ${active ? "bg-[#E8A020]" : "bg-transparent"}`}
          >
            <span className={active ? "text-[#2C1810]" : "text-[#C8A870]"}>{t.icon}</span>
            <span className={`font-['VT323'] text-[10px] ${active ? "text-[#2C1810]" : "text-[#C8A870]"}`}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// LOGIN SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  return (
    <div
      className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #4A9FD8 0%, #7EC850 60%, #5BA832 100%)" }}
    >
      <div className="absolute top-6 left-4 text-2xl opacity-80">☁️</div>
      <div className="absolute top-10 right-8 text-xl opacity-70">☁️</div>
      <div className="absolute top-4 right-6 text-3xl">☀️</div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#5BA832] border-t-4 border-[#3A7020]" />
      <div className="absolute bottom-16 left-[-10%] w-48 h-16 bg-[#4A9020] rounded-full" />
      <div className="absolute bottom-16 right-[-10%] w-40 h-14 bg-[#4A9020] rounded-full" />
      <div className="absolute bottom-16 left-8 text-3xl">🌲</div>
      <div className="absolute bottom-16 right-10 text-3xl">🌳</div>

      <PixelCard className="w-full max-w-xs mb-4 relative z-10">
        <div className="bg-[#3A7020] border-b-2 border-[#5A3A1A] py-3 text-center">
          <div className="text-4xl mb-1">🌾</div>
          <h1 className="font-['Press_Start_2P'] text-[14px] text-[#F5E6C8] leading-relaxed">
            TOKI<br />LAND
          </h1>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div>
            <label className="font-['VT323'] text-[12px] text-[#6B4A2A] block mb-1">EMAIL / USERNAME</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tani@tokiLand.id"
              className="w-full border-2 border-[#5A3A1A] bg-[#FFF8E7] px-3 py-2 font-['VT323'] text-[13px] text-[#2C1810] placeholder:text-[#C8A870] outline-none focus:border-[#E8A020]"
            />
          </div>
          <div>
            <label className="font-['VT323'] text-[12px] text-[#6B4A2A] block mb-1">PASSWORD</label>
            <div className="relative">
              <input
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                className="w-full border-2 border-[#5A3A1A] bg-[#FFF8E7] px-3 py-2 font-['VT323'] text-[13px] text-[#2C1810] placeholder:text-[#C8A870] outline-none focus:border-[#E8A020] pr-9"
              />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B4A2A] cursor-pointer">
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <PixelBtn color="green" onClick={onLogin} className="w-full flex items-center justify-center gap-2 mt-1">
            <LogIn size={12} /> MASUK
          </PixelBtn>
          <div className="flex items-center gap-2">
            <div className="flex-1 border-t border-[#C8A870]" />
            <span className="font-['VT323'] text-[11px] text-[#6B4A2A]">atau</span>
            <div className="flex-1 border-t border-[#C8A870]" />
          </div>
          <PixelBtn color="blue" className="w-full flex justify-center">DAFTAR</PixelBtn>
          <p className="text-center font-['VT323'] text-[11px] text-[#6B4A2A] cursor-pointer underline">Lupa password?</p>
        </div>
      </PixelCard>
      <p className="font-['VT323'] text-[11px] text-[#2C1810] relative z-10 opacity-70">v1.0.0 — Toki Land Studio</p>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HOME SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function HomeScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const quests = [
    { icon: "🌱", text: "Tanam 5 Wortel", reward: 200, done: false },
    { icon: "💧", text: "Siram 3 Tanaman", reward: 100, done: true },
    { icon: "🧺", text: "Panen 2 Tomat",  reward: 300, done: false },
  ];
  const news = [
    { icon: "🎉", text: "Event Festival Panen dimulai!", time: "2j lalu" },
    { icon: "🛒", text: "Diskon 30% item pupuk hari ini", time: "5j lalu" },
    { icon: "⭐", text: "Kamu naik ke Level 8!", time: "Kemarin" },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#7EC850]" style={{ scrollbarWidth: "none" }}>
      {/* weather */}
      <div className="mx-3 mt-3 bg-[#4A9FD8] border-2 border-[#2A6F9A] p-3 flex items-center justify-between">
        <div>
          <p className="font-['Press_Start_2P'] text-[7px] text-white">CUACA HARI INI</p>
          <p className="font-['VT323'] text-[15px] text-white mt-1">☀️ Cerah Berawan — 28°C</p>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <div className="flex items-center gap-1 justify-end">
            <Droplets size={10} className="text-[#A8D8F0]" />
            <span className="font-['VT323'] text-[11px] text-white">60%</span>
          </div>
          <div className="flex items-center gap-1 justify-end">
            <Wind size={10} className="text-[#A8D8F0]" />
            <span className="font-['VT323'] text-[11px] text-white">12 km/j</span>
          </div>
          <div className="flex items-center gap-1 justify-end">
            <Sun size={10} className="text-[#FFE080]" />
            <span className="font-['VT323'] text-[11px] text-white">UV: Sedang</span>
          </div>
        </div>
      </div>

      {/* quick actions */}
      <div className="px-3 mt-3">
        <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810] mb-2">AKSI CEPAT</p>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: "🌾", label: "Ladang",   screen: "farm" as Screen },
            { icon: "🛒", label: "Toko",     screen: "shop" as Screen },
            { icon: "🎒", label: "Inventori",screen: "inventory" as Screen },
            { icon: "👤", label: "Profil",   screen: "profile" as Screen },
          ].map((a) => (
            <button key={a.label} onClick={() => onNav(a.screen)} className="flex flex-col items-center gap-1 cursor-pointer">
              <div className="w-14 h-14 bg-[#F5E6C8] border-2 border-[#5A3A1A] shadow-[2px_2px_0_#5A3A1A] flex items-center justify-center text-2xl active:translate-y-0.5 active:shadow-[1px_1px_0_#5A3A1A] transition-all">
                {a.icon}
              </div>
              <span className="font-['VT323'] text-[11px] text-[#2C1810]">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* XP bar */}
      <div className="mx-3 mt-3">
        <div className="flex justify-between mb-1">
          <span className="font-['VT323'] text-[11px] text-[#2C1810]">⭐ EXP Hari Ini</span>
          <span className="font-['VT323'] text-[11px] text-[#2C1810]">340 / 500</span>
        </div>
        <div className="h-4 bg-[#C8A870] border-2 border-[#5A3A1A]">
          <div className="h-full bg-[#E8A020] border-r-2 border-[#5A3A1A]" style={{ width: "68%" }} />
        </div>
      </div>

      {/* quests */}
      <div className="px-3 mt-3">
        <div className="flex justify-between items-center mb-2">
          <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810]">MISI HARIAN</p>
          <span className="font-['VT323'] text-[11px] text-[#6B4A2A]">1/3 selesai</span>
        </div>
        <PixelCard>
          {quests.map((q, i) => (
            <div key={i} className={`flex items-center gap-2 px-3 py-2 ${i < quests.length - 1 ? "border-b border-[#C8A870]" : ""}`}>
              <span className="text-base">{q.icon}</span>
              <span className={`flex-1 font-['VT323'] text-[13px] ${q.done ? "line-through text-[#C8A870]" : "text-[#2C1810]"}`}>{q.text}</span>
              <div className="flex items-center gap-1 bg-[#E8A020] border border-[#A06010] px-1.5 py-0.5">
                <Coins size={8} className="text-[#2C1810]" />
                <span className="font-['VT323'] text-[11px] text-[#2C1810]">{q.reward}</span>
              </div>
              {q.done && <Check size={12} className="text-[#5BA832]" />}
            </div>
          ))}
        </PixelCard>
      </div>

      {/* news */}
      <div className="px-3 mt-3 mb-4">
        <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810] mb-2">BERITA TERKINI</p>
        <PixelCard>
          {news.map((n, i) => (
            <div key={i} className={`flex items-center gap-2 px-3 py-2 ${i < news.length - 1 ? "border-b border-[#C8A870]" : ""}`}>
              <span className="text-base">{n.icon}</span>
              <span className="flex-1 font-['VT323'] text-[13px] text-[#2C1810]">{n.text}</span>
              <span className="font-['VT323'] text-[10px] text-[#6B4A2A] whitespace-nowrap">{n.time}</span>
            </div>
          ))}
        </PixelCard>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// FARM SCREEN
// ══════════════════════════════════════════════════════════════════════════════
const INITIAL_PLOTS = [
  { state: "ready",   crop: null, progress: 0 },
  { state: "growing", crop: "🥕", progress: 65 },
  { state: "ready",   crop: null, progress: 0 },
  { state: "growing", crop: "🍅", progress: 90 },
  { state: "harvest", crop: "🥦", progress: 100 },
  { state: "growing", crop: "🌽", progress: 30 },
  { state: "ready",   crop: null, progress: 0 },
  { state: "growing", crop: "🫛", progress: 55 },
  { state: "harvest", crop: "🥕", progress: 100 },
];

const SEED_LIST = ["🥕", "🍅", "🥦", "🌽", "🫛", "🍆", "🥬", "🌶️"];

function FarmScreen() {
  const [plots, setPlots] = useState(INITIAL_PLOTS);
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }

  function handlePlot(i: number) {
    const p = plots[i];
    if (p.state === "harvest") {
      const next = [...plots];
      next[i] = { state: "ready", crop: null, progress: 0 };
      setPlots(next);
      showToast(`🎉 +${Math.floor(Math.random() * 3) + 1} ${p.crop} dipanen!`);
    } else if (p.state === "ready") {
      setSelectedPlot(i);
    }
  }

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: "linear-gradient(180deg,#4A9FD8 0%,#7EC850 40%)", scrollbarWidth: "none" }}>
      <div className="px-3 pt-3 pb-1 flex justify-between items-center">
        <p className="font-['Press_Start_2P'] text-[8px] text-white drop-shadow">LADANG UTAMA</p>
        <div className="flex items-center gap-2">
          <span className="font-['VT323'] text-[13px] text-white">
            Petak: {plots.filter((p) => p.state !== "ready").length}/{plots.length}
          </span>
          <span className="text-xl">☀️</span>
        </div>
      </div>

      <div className="mx-3 mt-2 bg-[#8B5E3C] border-2 border-[#5A3A1A] p-2 shadow-[3px_3px_0_#2C1810]">
        <div className="text-center mb-2">
          <span className="font-['VT323'] text-[11px] text-[#F5E6C8] opacity-70">🌍 Tanah Subur Lv.3</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {plots.map((p, i) => (
            <button
              key={i}
              onClick={() => handlePlot(i)}
              className={`aspect-square flex flex-col items-center justify-center border-2 cursor-pointer transition-all active:scale-95 ${
                p.state === "harvest"
                  ? "bg-[#7EC850] border-[#3A7020]"
                  : p.state === "growing"
                  ? "bg-[#A0722A] border-[#6B4A2A]"
                  : "bg-[#6B4A2A] border-[#3A2010]"
              }`}
            >
              {p.state === "ready" && <span className="text-xl opacity-40">➕</span>}
              {p.state === "growing" && (
                <>
                  <span className="text-xl">{p.crop}</span>
                  <div className="w-full px-1 mt-1">
                    <div className="h-1 bg-[#3A2010]">
                      <div className="h-full bg-[#7EC850]" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                </>
              )}
              {p.state === "harvest" && (
                <>
                  <span className="text-2xl">{p.crop}</span>
                  <span className="font-['VT323'] text-[9px] text-[#2C1810] bg-[#E8A020] px-1 mt-0.5">PANEN!</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* legend */}
      <div className="mx-3 mt-2 flex gap-3 justify-center">
        {[["#6B4A2A","Kosong"],["#A0722A","Tumbuh"],["#7EC850","Panen"]].map(([c,l]) => (
          <div key={l} className="flex items-center gap-1">
            <div className="w-3 h-3 border border-[#5A3A1A]" style={{ background: c }} />
            <span className="font-['VT323'] text-[11px] text-[#2C1810]">{l}</span>
          </div>
        ))}
      </div>

      {/* tools */}
      <div className="px-3 mt-3 mb-4">
        <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810] mb-2">ALAT PERTANIAN</p>
        <div className="flex gap-2">
          {[
            { icon: "💧", label: "Siram",    color: "blue" as const },
            { icon: "🪣", label: "Pupuk",    color: "brown" as const },
            { icon: "⚡", label: "Percepat", color: "yellow" as const },
          ].map((t) => (
            <PixelBtn key={t.label} color={t.color} small className="flex-1 flex flex-col items-center gap-0.5">
              <span className="text-base">{t.icon}</span>
              <span>{t.label}</span>
            </PixelBtn>
          ))}
        </div>
      </div>

      {/* seed picker */}
      {selectedPlot !== null && (
        <div className="fixed inset-0 bg-black/60 flex items-end z-50" style={{ width: 360 }}>
          <div className="w-full bg-[#F5E6C8] border-t-4 border-[#5A3A1A] p-4">
            <div className="flex justify-between items-center mb-3">
              <p className="font-['Press_Start_2P'] text-[9px] text-[#2C1810]">PILIH TANAMAN</p>
              <button onClick={() => setSelectedPlot(null)} className="text-[#2C1810] cursor-pointer"><X size={16} /></button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {SEED_LIST.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    const next = [...plots];
                    next[selectedPlot!] = { state: "growing", crop: c, progress: 0 };
                    setPlots(next);
                    setSelectedPlot(null);
                    showToast(`🌱 ${c} ditanam!`);
                  }}
                  className="aspect-square bg-[#FFF8E7] border-2 border-[#5A3A1A] flex items-center justify-center text-2xl cursor-pointer active:bg-[#E8A020] transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* toast */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-[#2C1810] border-2 border-[#E8A020] px-4 py-2 z-50">
          <p className="font-['VT323'] text-[14px] text-[#E8A020] whitespace-nowrap">{toast}</p>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SHOP SCREEN
// ══════════════════════════════════════════════════════════════════════════════
const SHOP_ITEMS = [
  { id: 1, icon: "🥕", name: "Bibit Wortel",  price: 50,   type: "seed", stock: 99 },
  { id: 2, icon: "🍅", name: "Bibit Tomat",   price: 80,   type: "seed", stock: 99 },
  { id: 3, icon: "🥦", name: "Bibit Brokoli", price: 120,  type: "seed", stock: 50 },
  { id: 4, icon: "🌽", name: "Bibit Jagung",  price: 60,   type: "seed", stock: 99 },
  { id: 5, icon: "💧", name: "Pupuk Cair",    price: 200,  type: "tool", stock: 20 },
  { id: 6, icon: "⚡", name: "Pupuk Turbo",   price: 500,  type: "tool", stock: 10 },
  { id: 7, icon: "🪣", name: "Ember Ajaib",   price: 1500, type: "tool", stock: 5  },
  { id: 8, icon: "🌡️", name: "Sensor Tanah",  price: 2000, type: "tool", stock: 3  },
];

function ShopScreen() {
  const [tab, setTab]             = useState<"seed"|"tool">("seed");
  const [cart, setCart]           = useState<Record<number,number>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  const filtered = SHOP_ITEMS.filter((i) => i.type === tab);
  const total    = Object.entries(cart).reduce((sum,[id,qty]) => {
    const item = SHOP_ITEMS.find((i) => i.id === +id);
    return sum + (item?.price ?? 0) * qty;
  }, 0);
  const cartCount = Object.values(cart).reduce((a,b) => a + b, 0);

  return (
    <div className="flex-1 flex flex-col bg-[#F5E6C8] overflow-hidden">
      <div className="bg-[#8B5E3C] border-b-2 border-[#5A3A1A] px-3 py-2 flex items-center gap-2">
        <span className="text-xl">🏪</span>
        <p className="font-['Press_Start_2P'] text-[8px] text-[#F5E6C8]">TOKO TANI</p>
        <div className="ml-auto flex items-center gap-1 bg-[#E8A020] border border-[#A06010] px-2 py-0.5">
          <span className="text-sm">🛒</span>
          <span className="font-['VT323'] text-[13px] text-[#2C1810]">{cartCount}</span>
        </div>
      </div>

      <div className="flex border-b-2 border-[#5A3A1A]">
        {(["seed","tool"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 font-['Press_Start_2P'] text-[7px] cursor-pointer border-r last:border-r-0 border-[#C8A870] ${
              tab === t ? "bg-[#E8A020] text-[#2C1810]" : "bg-[#F5E6C8] text-[#6B4A2A]"
            }`}
          >
            {t === "seed" ? "🌱 BIBIT" : "🔧 ALAT"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3" style={{ scrollbarWidth: "none" }}>
        <div className="grid grid-cols-2 gap-2">
          {filtered.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <PixelCard key={item.id} className="flex flex-col overflow-hidden">
                <div className="bg-[#E8D8A8] border-b border-[#C8A870] p-3 flex flex-col items-center gap-1">
                  <span className="text-3xl">{item.icon}</span>
                  <p className="font-['VT323'] text-[13px] text-[#2C1810] text-center leading-tight">{item.name}</p>
                  <span className="font-['VT323'] text-[10px] text-[#6B4A2A]">Stok: {item.stock}</span>
                </div>
                <div className="p-2 flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    <Coins size={10} className="text-[#E8A020]" />
                    <span className="font-['VT323'] text-[13px] text-[#2C1810]">{item.price}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setCart((c) => ({ ...c, [item.id]: Math.max(0,(c[item.id]??0)-1) }))}
                      className="w-5 h-5 bg-[#D63B2F] border border-[#962820] flex items-center justify-center text-white cursor-pointer"
                    >
                      <Minus size={8} />
                    </button>
                    <span className="font-['VT323'] text-[13px] text-[#2C1810] w-4 text-center">{qty}</span>
                    <button
                      onClick={() => setCart((c) => ({ ...c, [item.id]: (c[item.id]??0)+1 }))}
                      className="w-5 h-5 bg-[#5BA832] border border-[#3A7020] flex items-center justify-center text-white cursor-pointer"
                    >
                      <Plus size={8} />
                    </button>
                  </div>
                </div>
              </PixelCard>
            );
          })}
        </div>
      </div>

      {cartCount > 0 && (
        <div className="border-t-2 border-[#5A3A1A] bg-[#F5E6C8] px-3 py-2 flex items-center gap-2">
          <div className="flex-1">
            <p className="font-['VT323'] text-[11px] text-[#6B4A2A]">{cartCount} item dipilih</p>
            <div className="flex items-center gap-1">
              <Coins size={12} className="text-[#E8A020]" />
              <span className="font-['Press_Start_2P'] text-[9px] text-[#2C1810]">{total.toLocaleString()}</span>
            </div>
          </div>
          <PixelBtn color="green" onClick={() => setShowConfirm(true)}>BELI</PixelBtn>
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6" style={{ width: 360 }}>
          <PixelCard className="w-full">
            <div className="bg-[#3A7020] border-b-2 border-[#5A3A1A] px-3 py-2">
              <p className="font-['Press_Start_2P'] text-[8px] text-[#F5E6C8]">KONFIRMASI PEMBELIAN</p>
            </div>
            <div className="p-4">
              {Object.entries(cart).filter(([,qty]) => qty > 0).map(([id,qty]) => {
                const item = SHOP_ITEMS.find((i) => i.id === +id)!;
                return (
                  <div key={id} className="flex justify-between mb-1">
                    <span className="font-['VT323'] text-[13px] text-[#2C1810]">{item.icon} {item.name} ×{qty}</span>
                    <div className="flex items-center gap-0.5">
                      <Coins size={9} className="text-[#E8A020]" />
                      <span className="font-['VT323'] text-[13px] text-[#2C1810]">{item.price*qty}</span>
                    </div>
                  </div>
                );
              })}
              <div className="border-t-2 border-[#5A3A1A] mt-2 pt-2 flex justify-between">
                <span className="font-['Press_Start_2P'] text-[7px] text-[#2C1810]">TOTAL</span>
                <div className="flex items-center gap-1">
                  <Coins size={10} className="text-[#E8A020]" />
                  <span className="font-['Press_Start_2P'] text-[9px] text-[#2C1810]">{total.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <PixelBtn color="red" onClick={() => setShowConfirm(false)} className="flex-1 flex justify-center">BATAL</PixelBtn>
                <PixelBtn color="green" onClick={() => { setCart({}); setShowConfirm(false); }} className="flex-1 flex justify-center items-center gap-1">
                  <Check size={12} /> BAYAR
                </PixelBtn>
              </div>
            </div>
          </PixelCard>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// INVENTORY SCREEN
// ══════════════════════════════════════════════════════════════════════════════
const INV_ITEMS = [
  { icon: "🥕", name: "Wortel",        qty: 12, type: "hasil" },
  { icon: "🍅", name: "Tomat",         qty: 8,  type: "hasil" },
  { icon: "🥦", name: "Brokoli",       qty: 5,  type: "hasil" },
  { icon: "🌽", name: "Jagung",        qty: 20, type: "hasil" },
  { icon: "🥕", name: "Bibit Wortel",  qty: 30, type: "bibit" },
  { icon: "🌱", name: "Bibit Tomat",   qty: 15, type: "bibit" },
  { icon: "💧", name: "Pupuk Cair",    qty: 5,  type: "alat"  },
  { icon: "⚡", name: "Pupuk Turbo",   qty: 2,  type: "alat"  },
  { icon: "🪣", name: "Ember Ajaib",   qty: 1,  type: "alat"  },
];

function InventoryScreen() {
  const [tab, setTab] = useState("semua");
  const tabs = ["semua","hasil","bibit","alat"];
  const filtered = tab === "semua" ? INV_ITEMS : INV_ITEMS.filter((i) => i.type === tab);

  return (
    <div className="flex-1 flex flex-col bg-[#F5E6C8] overflow-hidden">
      <div className="bg-[#8B5E3C] border-b-2 border-[#5A3A1A] px-3 py-2 flex items-center gap-2">
        <span className="text-xl">🎒</span>
        <p className="font-['Press_Start_2P'] text-[8px] text-[#F5E6C8]">INVENTORI</p>
        <span className="ml-auto font-['VT323'] text-[13px] text-[#F5E6C8]">{INV_ITEMS.length}/30 slot</span>
      </div>

      <div className="px-3 pt-2 pb-1">
        <div className="h-3 bg-[#C8A870] border-2 border-[#5A3A1A]">
          <div className="h-full bg-[#5BA832]" style={{ width: `${(INV_ITEMS.length/30)*100}%` }} />
        </div>
      </div>

      <div className="flex gap-1 px-3 pb-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-2 py-0.5 font-['VT323'] text-[12px] border capitalize cursor-pointer ${
              tab === t ? "bg-[#E8A020] border-[#A06010] text-[#2C1810]" : "bg-[#F5E6C8] border-[#C8A870] text-[#6B4A2A]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-3" style={{ scrollbarWidth: "none" }}>
        <div className="grid grid-cols-4 gap-2">
          {filtered.map((item,i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className="w-full aspect-square bg-[#FFF8E7] border-2 border-[#5A3A1A] flex items-center justify-center text-2xl relative cursor-pointer active:bg-[#E8D8A8]">
                {item.icon}
                <span className="absolute bottom-0.5 right-0.5 font-['VT323'] text-[10px] text-[#2C1810] bg-[#E8A020] px-0.5 leading-none">
                  {item.qty}
                </span>
              </div>
              <p className="font-['VT323'] text-[10px] text-[#2C1810] text-center leading-tight">{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t-2 border-[#5A3A1A] bg-[#F5E6C8] px-3 py-2 flex gap-2">
        <PixelBtn color="yellow" className="flex-1 flex justify-center items-center gap-1">
          <Coins size={12} /> JUAL ITEM
        </PixelBtn>
        <PixelBtn color="brown" small className="flex justify-center items-center gap-1">
          <TreePine size={12} /> Upgrade
        </PixelBtn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// PROFILE SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function ProfileScreen({ onLogout }: { onLogout: () => void }) {
  const stats = [
    { label: "Panen",    value: "1.2K" },
    { label: "Hari",     value: "47" },
    { label: "Teman",    value: "12" },
    { label: "Rank",     value: "#58" },
  ];
  const badges = ["🏆","🌟","🥇","🌾","💎","🔥"];

  return (
    <div className="flex-1 overflow-y-auto bg-[#F5E6C8]" style={{ scrollbarWidth: "none" }}>
      <div className="bg-[#3A7020] pb-4 px-3 pt-3 border-b-2 border-[#5A3A1A]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-16 h-16 bg-[#E8D8A8] border-2 border-[#5A3A1A] flex items-center justify-center text-4xl">
              👨‍🌾
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#E8A020] border border-[#5A3A1A] px-1">
              <span className="font-['Press_Start_2P'] text-[6px] text-[#2C1810]">Lv.8</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-['Press_Start_2P'] text-[9px] text-[#F5E6C8]">Rendra_Tani</p>
            <p className="font-['VT323'] text-[13px] text-[#C8F0A0] mt-0.5">Petani Handal ⭐⭐⭐</p>
            <p className="font-['VT323'] text-[12px] text-[#A0C880]">Bergabung: Jan 2024</p>
          </div>
          <ChevronRight size={16} className="text-[#F5E6C8]" />
        </div>
        <div className="mt-3">
          <div className="flex justify-between mb-1">
            <span className="font-['VT323'] text-[11px] text-[#C8F0A0]">EXP ke Level 9</span>
            <span className="font-['VT323'] text-[11px] text-[#C8F0A0]">3,400 / 5,000</span>
          </div>
          <div className="h-3 bg-[#1A5010] border border-[#3A7020]">
            <div className="h-full bg-[#E8A020]" style={{ width: "68%" }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 border-b-2 border-[#5A3A1A]">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center py-3 border-r last:border-r-0 border-[#C8A870]">
            <span className="font-['Press_Start_2P'] text-[9px] text-[#2C1810]">{s.value}</span>
            <span className="font-['VT323'] text-[10px] text-[#6B4A2A] text-center mt-0.5">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="px-3 mt-3">
        <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810] mb-2">LENCANA</p>
        <PixelCard className="p-3">
          <div className="flex gap-2 flex-wrap">
            {badges.map((b,i) => (
              <div key={i} className="w-10 h-10 bg-[#E8D8A8] border-2 border-[#5A3A1A] flex items-center justify-center text-xl">
                {b}
              </div>
            ))}
            <div className="w-10 h-10 bg-[#E8D8A8] border-2 border-dashed border-[#C8A870] flex items-center justify-center font-['VT323'] text-[10px] text-[#C8A870]">?</div>
          </div>
        </PixelCard>
      </div>

      <div className="px-3 mt-3">
        <p className="font-['Press_Start_2P'] text-[7px] text-[#2C1810] mb-2">PENGATURAN</p>
        <PixelCard>
          {[
            { icon:"🔔", label:"Notifikasi", value:"Aktif" },
            { icon:"🔊", label:"Suara",      value:"ON" },
            { icon:"🌐", label:"Bahasa",     value:"Indonesia" },
            { icon:"📱", label:"Akun",       value:"rendra@mail.id" },
          ].map((item,i,arr) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer active:bg-[#E8D8A8] ${i < arr.length-1 ? "border-b border-[#C8A870]" : ""}`}
            >
              <span className="text-base">{item.icon}</span>
              <span className="flex-1 font-['VT323'] text-[13px] text-[#2C1810]">{item.label}</span>
              <span className="font-['VT323'] text-[12px] text-[#6B4A2A]">{item.value}</span>
              <ChevronRight size={12} className="text-[#6B4A2A]" />
            </div>
          ))}
        </PixelCard>
      </div>

      <div className="px-3 mt-3 mb-6">
        <PixelBtn color="red" onClick={onLogout} className="w-full flex justify-center">KELUAR</PixelBtn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// NOTIF SCREEN
// ══════════════════════════════════════════════════════════════════════════════
const NOTIF_DATA = [
  { icon:"🌾", title:"Ladang Siap Panen!",     body:"Brokoli & Wortelmu sudah matang.",              time:"2m lalu",  read:false },
  { icon:"🛒", title:"Transaksi Berhasil",      body:"Kamu membeli 5 Bibit Tomat seharga 400 koin.", time:"1j lalu",  read:false },
  { icon:"🎉", title:"Level Up!",               body:"Selamat! Kamu mencapai Level 8.",              time:"3j lalu",  read:true  },
  { icon:"👫", title:"Teman Online",            body:"Budi_Petani baru saja login.",                 time:"5j lalu",  read:true  },
  { icon:"⭐", title:"Misi Selesai",            body:"\"Siram 3 Tanaman\" berhasil diselesaikan!",  time:"Kemarin",  read:true  },
  { icon:"💎", title:"Bonus Login",             body:"Kamu mendapat 10 💎 bonus login hari ini.",   time:"Kemarin",  read:true  },
];

function NotifScreen({ onBack }: { onBack: () => void }) {
  const [notifs, setNotifs] = useState(NOTIF_DATA);

  return (
    <div className="flex-1 flex flex-col bg-[#F5E6C8] overflow-hidden">
      <div className="bg-[#3A7020] border-b-2 border-[#5A3A1A] px-3 py-2 flex items-center gap-2">
        <button onClick={onBack} className="text-[#F5E6C8] mr-1 cursor-pointer"><ArrowLeft size={16} /></button>
        <Bell size={14} className="text-[#F5E6C8]" />
        <p className="font-['Press_Start_2P'] text-[8px] text-[#F5E6C8]">NOTIFIKASI</p>
        <button
          onClick={() => setNotifs((n) => n.map((x) => ({ ...x, read:true })))}
          className="ml-auto font-['VT323'] text-[12px] text-[#C8F0A0] underline cursor-pointer"
        >
          Baca Semua
        </button>
      </div>
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {notifs.map((n,i) => (
          <div
            key={i}
            onClick={() => setNotifs((prev) => prev.map((x,j) => j===i ? {...x,read:true} : x))}
            className={`flex gap-3 px-3 py-3 border-b border-[#C8A870] cursor-pointer transition-colors ${n.read ? "bg-[#F5E6C8]" : "bg-[#FFF8E7]"}`}
          >
            <div className={`w-10 h-10 flex items-center justify-center text-2xl flex-shrink-0 border-2 ${n.read ? "border-[#C8A870] bg-[#E8D8A8]" : "border-[#E8A020] bg-[#FFF0C0]"}`}>
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-1">
                <p className={`font-['VT323'] text-[13px] leading-tight ${n.read ? "text-[#6B4A2A]" : "text-[#2C1810]"}`}>{n.title}</p>
                <span className="font-['VT323'] text-[10px] text-[#6B4A2A] whitespace-nowrap">{n.time}</span>
              </div>
              <p className="font-['VT323'] text-[12px] text-[#6B4A2A] mt-0.5 leading-tight">{n.body}</p>
            </div>
            {!n.read && <div className="w-2 h-2 bg-[#E8A020] border border-[#A06010] flex-shrink-0 mt-1" />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState<Screen>("home");
  const unread = NOTIF_DATA.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#2C1810] flex items-center justify-center p-4">
      {/* Android Compact 360×800 */}
      <div
        className="relative flex flex-col overflow-hidden bg-[#7EC850]"
        style={{
          width: 360,
          height: 800,
          boxShadow: "0 0 0 8px #1A0E06, 0 0 0 12px #3A3A3A, 0 12px 48px rgba(0,0,0,0.7)",
        }}
      >
        <StatusBar />

        {!loggedIn ? (
          <LoginScreen onLogin={() => setLoggedIn(true)} />
        ) : (
          <>
            {screen !== "notif" && (
              <TopBar coins={3420} gems={25} level={8} onNotif={() => setScreen("notif")} notifCount={unread} />
            )}
            <div className="flex-1 flex flex-col overflow-hidden">
              {screen === "home"      && <HomeScreen onNav={setScreen} />}
              {screen === "farm"      && <FarmScreen />}
              {screen === "shop"      && <ShopScreen />}
              {screen === "inventory" && <InventoryScreen />}
              {screen === "profile"   && <ProfileScreen onLogout={() => setLoggedIn(false)} />}
              {screen === "notif"     && <NotifScreen onBack={() => setScreen("home")} />}
            </div>
            {screen !== "notif" && (
              <BottomNav current={screen} onChange={setScreen} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
