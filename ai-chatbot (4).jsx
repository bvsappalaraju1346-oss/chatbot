import { useState, useRef, useEffect, useCallback } from "react";

const ANTHROPIC_MODEL = "claude-sonnet-4-20250514";

function readFileAsBase64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(",")[1]);
    r.onerror = () => rej(new Error("Failed to read file"));
    r.readAsDataURL(file);
  });
}

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function newSession(name = "New Chat") {
  return { id: Date.now().toString(), name, messages: [], createdAt: Date.now() };
}

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "te", label: "Telugu", flag: "🇮🇳" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "zh", label: "Chinese", flag: "🇨🇳" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "pt", label: "Portuguese", flag: "🇧🇷" },
  { code: "ko", label: "Korean", flag: "🇰🇷" },
];

// ─────────────────────────────────────────────
// LOGIN SCREEN
// ─────────────────────────────────────────────
function LoginScreen({ onLogin, isDark }) {
  const [screen, setScreen] = useState("main");
  const [phoneStep, setPhoneStep] = useState("number");
  const [phoneNum, setPhoneNum] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const loginGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      onLogin({ name: "Alex Johnson", email: "alex@gmail.com", avatar: "AJ", provider: "google" });
      setLoading(false);
    }, 1400);
  };

  const sendOtp = () => {
    if (phoneNum.length < 7) return;
    setLoading(true);
    setTimeout(() => { setPhoneStep("otp"); setLoading(false); }, 1200);
  };

  const verifyOtp = () => {
    const code = otp.join("");
    if (code.length < 4) return;
    setLoading(true);
    setTimeout(() => {
      onLogin({ name: "User " + phoneNum.slice(-4), email: phoneNum, avatar: phoneNum.slice(-2).toUpperCase(), provider: "phone" });
      setLoading(false);
    }, 1200);
  };

  const handleOtpChange = (i, val) => {
    const v = val.replace(/\D/g, "").slice(0, 1);
    const next = [...otp]; next[i] = v; setOtp(next);
    if (v && i < 3) document.getElementById("otp-" + (i + 1))?.focus();
  };

  const bg = isDark ? "#0d0f14" : "#f4f3ee";
  const card = isDark ? "#141720" : "#e8e6df";
  const border = isDark ? "#2a2f42" : "#c9c5bb";
  const text = isDark ? "#e8eaf0" : "#1a1a1a";
  const text2 = isDark ? "#7b82a0" : "#6b6860";
  const bg3 = isDark ? "#1c2030" : "#dedad2";

  const btnBase = { width: "100%", padding: "13px 16px", background: bg3, border: "1px solid " + border, borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 600, color: text, transition: "all 0.2s" };
  const submitBase = { width: "100%", padding: 13, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "white", marginBottom: 10, transition: "opacity 0.15s" };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: bg, fontFamily: "'Syne',sans-serif" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
        @keyframes spin { to{transform:rotate(360deg)} }
        .lcard { animation: fadeUp 0.3s ease; }
        .gbtn:hover { border-color: #4285f4 !important; }
        .pbtn:hover { border-color: #34d399 !important; }
        .feat-card:hover { border-color: #5b7cfa !important; }
        .auth-inp:focus { border-color: #5b7cfa !important; outline: none; }
        .otp-inp:focus { border-color: #5b7cfa !important; outline: none; }
        .back-btn:hover { color: ${text} !important; }
      `}</style>
      <div className="lcard" style={{ width: 420, background: card, border: "1px solid " + border, borderRadius: 24, padding: "44px 40px", boxShadow: "0 24px 80px rgba(0,0,0,0.35)" }}>
        <div style={{ textAlign: "center", fontSize: 40, marginBottom: 6 }}>⚡</div>
        <div style={{ textAlign: "center", fontSize: 26, fontWeight: 800, letterSpacing: -1, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 6 }}>
          Welcome to NexusAI
        </div>
        <div style={{ textAlign: "center", fontSize: 13, color: text2, marginBottom: 32, lineHeight: 1.6 }}>
          Your intelligent assistant — chat, analyze PDFs,<br />explain images, in any language.
        </div>

        {screen === "main" && (
          <>
            <button className="gbtn" style={{ ...btnBase, marginBottom: 12 }} onClick={loginGoogle} disabled={loading}>
              {loading
                ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid #ccc", borderTopColor: "#5b7cfa", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                : <>
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </>
              }
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0" }}>
              <div style={{ flex: 1, height: 1, background: border }} />
              <span style={{ fontSize: 11, color: text2 }}>or</span>
              <div style={{ flex: 1, height: 1, background: border }} />
            </div>

            <button className="pbtn" style={btnBase} onClick={() => setScreen("phone")}>
              📱 Continue with Phone Number
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 28 }}>
              {[["📄", "PDF Analysis"], ["🖼️", "Image Vision"], ["🌐", "11 Languages"], ["💬", "Chat History"]].map(([icon, label]) => (
                <div key={label} className="feat-card" style={{ padding: 12, background: bg3, border: "1px solid " + border, borderRadius: 10, textAlign: "center", transition: "border-color 0.15s", cursor: "default" }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                  <div style={{ fontSize: 11, color: text2, fontWeight: 600 }}>{label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {screen === "phone" && phoneStep === "number" && (
          <>
            <input className="auth-inp" placeholder="📱 Enter phone number (e.g. +91 98765 43210)"
              value={phoneNum} onChange={e => setPhoneNum(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendOtp()}
              style={{ width: "100%", padding: "13px 16px", background: bg3, border: "1px solid " + border, borderRadius: 12, fontFamily: "'Syne',sans-serif", fontSize: 14, color: text, marginBottom: 12, boxSizing: "border-box", transition: "border-color 0.15s" }} />
            <button style={{ ...submitBase, opacity: (loading || phoneNum.length < 7) ? 0.5 : 1 }} onClick={sendOtp} disabled={loading || phoneNum.length < 7}>
              {loading ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> : "Send OTP →"}
            </button>
            <button className="back-btn" onClick={() => setScreen("main")} style={{ width: "100%", padding: 10, background: "none", border: "none", cursor: "pointer", fontFamily: "'Syne',sans-serif", fontSize: 13, color: text2, transition: "color 0.15s" }}>← Back</button>
          </>
        )}

        {screen === "phone" && phoneStep === "otp" && (
          <>
            <div style={{ textAlign: "center", fontSize: 13, color: text2, marginBottom: 16 }}>Code sent to <strong style={{ color: text }}>{phoneNum}</strong></div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              {[0, 1, 2, 3].map(i => (
                <input key={i} id={"otp-" + i} maxLength={1} value={otp[i]} className="otp-inp"
                  onChange={e => handleOtpChange(i, e.target.value)}
                  onKeyDown={e => { if (e.key === "Backspace" && !otp[i] && i > 0) document.getElementById("otp-" + (i - 1))?.focus(); }}
                  style={{ flex: 1, padding: "14px 8px", textAlign: "center", background: bg3, border: "1px solid " + border, borderRadius: 10, fontSize: 22, fontWeight: 700, color: text, fontFamily: "'JetBrains Mono',monospace", transition: "border-color 0.15s" }} />
              ))}
            </div>
            <button style={{ ...submitBase, opacity: (loading || otp.join("").length < 4) ? 0.5 : 1 }} onClick={verifyOtp} disabled={loading || otp.join("").length < 4}>
              {loading ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> : "Verify & Login →"}
            </button>
            <button className="back-btn" onClick={() => { setPhoneStep("number"); setOtp(["", "", "", ""]); }} style={{ width: "100%", padding: 10, background: "none", border: "none", cursor: "pointer", fontFamily: "'Syne',sans-serif", fontSize: 13, color: text2, transition: "color 0.15s" }}>← Re-enter number</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SETTINGS PANEL
// ─────────────────────────────────────────────
function SettingsPanel({ user, onClose, onLogout, theme, setTheme, language, setLanguage, sessions, toggles, setToggles }) {
  const isDark = theme === "dark";
  const bg2 = isDark ? "#141720" : "#e8e6df";
  const bg3 = isDark ? "#1c2030" : "#dedad2";
  const border = isDark ? "#2a2f42" : "#c9c5bb";
  const text = isDark ? "#e8eaf0" : "#1a1a1a";
  const text2 = isDark ? "#7b82a0" : "#6b6860";

  const Toggle = ({ on, onToggle }) => (
    <button onClick={onToggle} style={{ width: 40, height: 22, borderRadius: 11, border: "none", padding: 2, background: on ? "#5b7cfa" : border, cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
      <span style={{ display: "block", width: 18, height: 18, borderRadius: "50%", background: "white", transition: "transform 0.2s", transform: on ? "translateX(18px)" : "none" }} />
    </button>
  );

  const Row = ({ label, sub, right }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid " + border }}>
      <div style={{ flex: 1, paddingRight: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: text }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: text2, marginTop: 2 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 300, display: "flex", justifyContent: "flex-end" }}>
      <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:none}}`}</style>
      <div onClick={e => e.stopPropagation()} style={{ width: 340, height: "100vh", background: bg2, borderLeft: "1px solid " + border, overflowY: "auto", fontFamily: "'Syne',sans-serif", animation: "slideIn 0.2s ease" }}>

        <div style={{ padding: 20, borderBottom: "1px solid " + border, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: text }}>⚙️ Settings</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: text2, fontSize: 18 }}>✕</button>
        </div>

        {/* Profile */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid " + border }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: text2, marginBottom: 12 }}>Profile</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, background: bg3, borderRadius: 12, border: "1px solid " + border }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "white", flexShrink: 0 }}>{user.avatar}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: text }}>{user.name}</div>
              <div style={{ fontSize: 11, color: text2, marginTop: 2 }}>{user.email}</div>
              <div style={{ marginTop: 4, display: "inline-block", fontSize: 10, padding: "2px 7px", borderRadius: 20, background: bg2, border: "1px solid " + border, color: text2 }}>
                {user.provider === "google" ? "🔵 Google" : "📱 Phone"}
              </div>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid " + border }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: text2, marginBottom: 4 }}>Appearance</div>
          <Row label="Dark Mode" sub="Toggle light/dark theme" right={<Toggle on={isDark} onToggle={() => setTheme(isDark ? "light" : "dark")} />} />
          <Row label="Compact Mode" sub="Smaller message spacing" right={<Toggle on={toggles.compact} onToggle={() => setToggles(p => ({ ...p, compact: !p.compact }))} />} />
        </div>

        {/* Chat */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid " + border }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: text2, marginBottom: 4 }}>Chat</div>
          <Row label="Auto Scroll" sub="Scroll to newest message" right={<Toggle on={toggles.autoScroll} onToggle={() => setToggles(p => ({ ...p, autoScroll: !p.autoScroll }))} />} />
          <Row label="Sound Effects" sub="Play sound on message" right={<Toggle on={toggles.sound} onToggle={() => setToggles(p => ({ ...p, sound: !p.sound }))} />} />
          <Row label="Response Language" sub="AI always replies in"
            right={
              <select value={language.code} onChange={e => setLanguage(LANGUAGES.find(l => l.code === e.target.value))}
                style={{ background: bg3, border: "1px solid " + border, borderRadius: 8, padding: "5px 10px", color: text, fontFamily: "'Syne',sans-serif", fontSize: 12, outline: "none", cursor: "pointer" }}>
                {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.label}</option>)}
              </select>
            }
          />
        </div>

        {/* Model */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid " + border }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: text2, marginBottom: 4 }}>Model Info</div>
          <Row label="Active Model" sub="Current AI engine" right={<span style={{ fontSize: 10, fontFamily: "'JetBrains Mono',monospace", color: "#a78bfa" }}>{ANTHROPIC_MODEL}</span>} />
          <Row label="Total Chats" sub="Sessions saved" right={<span style={{ fontSize: 13, fontWeight: 700, color: "#5b7cfa" }}>{sessions.length}</span>} />
        </div>

        <div style={{ padding: 20 }}>
          <button onClick={onLogout} style={{ width: "100%", padding: 11, background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)", borderRadius: 10, cursor: "pointer", fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "#f87171" }}>
            🚪 Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("dark");
  const [sessions, setSessions] = useState([newSession("Welcome Chat")]);
  const [activeId, setActiveId] = useState(() => sessions[0].id);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pdfData, setPdfData] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [langOpen, setLangOpen] = useState(false);
  const [dlOpen, setDlOpen] = useState(false);
  const [dlDone, setDlDone] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toggles, setToggles] = useState({ compact: false, autoScroll: true, sound: false });

  const messagesEndRef = useRef(null);
  const fileRef = useRef(null);
  const imgRef = useRef(null);
  const textareaRef = useRef(null);

  const isDark = theme === "dark";
  const activeSession = sessions.find(s => s.id === activeId) || sessions[0];

  useEffect(() => {
    if (toggles.autoScroll) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages, loading, toggles.autoScroll]);

  const updateMessages = useCallback((fn) => {
    setSessions(prev => prev.map(s => s.id === activeId ? { ...s, messages: fn(s.messages) } : s));
  }, [activeId]);

  const handleNewChat = () => {
    const s = newSession();
    setSessions(p => [s, ...p]);
    setActiveId(s.id);
    setPdfData(null); setImageData(null); setInput("");
  };

  const handleDelete = (id) => {
    setSessions(prev => {
      const next = prev.filter(s => s.id !== id);
      if (!next.length) { const f = newSession(); setActiveId(f.id); return [f]; }
      if (activeId === id) setActiveId(next[0].id);
      return next;
    });
  };

  const handleRename = (id) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, name: editName || s.name } : s));
    setEditingId(null);
  };

  const handlePdf = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const base64 = await readFileAsBase64(file);
    setPdfData({ base64, name: file.name });
    updateMessages(msgs => [...msgs, { role: "notice", content: "📄 PDF attached: **" + file.name + "** — Ask me anything!", ts: Date.now() }]);
    e.target.value = "";
  };

  const handleImg = async (e) => {
    const file = e.target.files?.[0]; if (!file || !file.type.startsWith("image/")) return;
    const base64 = await readFileAsBase64(file);
    const previewUrl = URL.createObjectURL(file);
    setImageData({ base64, name: file.name, mime: file.type, previewUrl });
    updateMessages(msgs => [...msgs, { role: "notice", content: "🖼️ Image attached: **" + file.name + "** — Ask me to explain it!", ts: Date.now() }]);
    e.target.value = "";
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text && !pdfData && !imageData) return;
    if (loading) return;

    const userMsg = { role: "user", content: text, ts: Date.now(), hasPdf: !!pdfData, hasImage: !!imageData, imgPreview: imageData?.previewUrl };
    updateMessages(msgs => [...msgs, userMsg]);
    setInput("");
    setLoading(true);

    if (activeSession.name === "New Chat" && text) {
      setSessions(prev => prev.map(s => s.id === activeId ? { ...s, name: text.slice(0, 32) + (text.length > 32 ? "…" : "") } : s));
    }

    try {
      const history = activeSession.messages
        .filter(m => m.role === "user" || m.role === "assistant")
        .map(m => ({ role: m.role, content: m.content }));

      let userContent;
      if (pdfData) {
        userContent = [
          { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdfData.base64 } },
          { type: "text", text: text || "Please analyze and summarize this PDF." },
        ];
        setPdfData(null);
      } else if (imageData) {
        userContent = [
          { type: "image", source: { type: "base64", media_type: imageData.mime, data: imageData.base64 } },
          { type: "text", text: text || "Please describe and explain this image in detail." },
        ];
        setImageData(null);
      } else {
        userContent = text;
      }

      // ── API CALL WITH KEY ──
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.REACT_APP_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: ANTHROPIC_MODEL,
          max_tokens: 1024,
          system: "You are a helpful, knowledgeable AI assistant. IMPORTANT: Always respond in " + language.label + " language only. When a PDF is provided, analyze it thoroughly. When an image is provided, describe it in detail — objects, text, charts, diagrams. Format responses clearly using markdown where helpful.",
          messages: [...history, { role: "user", content: userContent }],
        }),
      });

      const data = await res.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Sorry, no response.";
      updateMessages(msgs => [...msgs, { role: "assistant", content: reply, ts: Date.now() }]);
    } catch (err) {
      updateMessages(msgs => [...msgs, { role: "assistant", content: "⚠️ Error: " + err.message, ts: Date.now(), isError: true }]);
    } finally {
      setLoading(false);
      setTimeout(() => textareaRef.current?.focus(), 50);
    }
  };

  const doDownload = (content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 200);
    setDlOpen(false); setDlDone(true); setTimeout(() => setDlDone(false), 2000);
  };

  const safeName = () => (activeSession.name || "chat").replace(/[^a-z0-9]/gi, "_");

  const dlTxt = () => {
    const msgs = activeSession.messages.filter(m => m.role === "user" || m.role === "assistant");
    if (!msgs.length) return;
    const lines = msgs.map(m => "[" + (m.role === "user" ? "You" : "NexusAI") + "] " + formatTime(m.ts) + "\n" + m.content).join("\n\n─────────────────────────\n\n");
    doDownload("NexusAI Chat Export\nSession: " + activeSession.name + "\nDate: " + new Date().toLocaleString() + "\n\n" + "═".repeat(40) + "\n\n" + lines, safeName() + "_chat.txt", "text/plain");
  };

  const dlMd = () => {
    const msgs = activeSession.messages.filter(m => m.role === "user" || m.role === "assistant");
    if (!msgs.length) return;
    const lines = msgs.map(m => "### " + (m.role === "user" ? "🧑 You" : "✦ NexusAI") + " — " + formatTime(m.ts) + "\n\n" + m.content).join("\n\n---\n\n");
    doDownload("# NexusAI Chat — " + activeSession.name + "\n\n> Exported on " + new Date().toLocaleString() + "\n\n---\n\n" + lines, safeName() + "_chat.md", "text/markdown");
  };

  const dlJson = () => {
    const msgs = activeSession.messages.filter(m => m.role === "user" || m.role === "assistant");
    if (!msgs.length) return;
    doDownload(JSON.stringify({ session: activeSession.name, exportedAt: new Date().toISOString(), language: language.label, messages: msgs.map(m => ({ role: m.role, content: m.content, time: formatTime(m.ts) })) }, null, 2), safeName() + "_chat.json", "application/json");
  };

  function renderMd(text) {
    return (text || "")
      .replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
  }

  const C = {
    bg: isDark ? "#0d0f14" : "#f4f3ee",
    bg2: isDark ? "#141720" : "#e8e6df",
    bg3: isDark ? "#1c2030" : "#dedad2",
    border: isDark ? "#2a2f42" : "#c9c5bb",
    text: isDark ? "#e8eaf0" : "#1a1a1a",
    text2: isDark ? "#7b82a0" : "#6b6860",
    userBg: isDark ? "#1e2640" : "#d6d3f0",
    userBorder: isDark ? "#3a4470" : "#b0a8e8",
    aiBg: isDark ? "#181c28" : "#f0ece4",
    aiBorder: isDark ? "#2a2f42" : "#c9c5bb",
  };

  if (!user) return <LoginScreen onLogin={setUser} isDark={isDark} />;

  const suggestions = ["Explain quantum computing", "Upload a PDF to analyze", "Write a Python function", "Summarize AI trends"];

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; font-family: 'Syne', sans-serif; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
        @keyframes blink { 0%,80%,100%{opacity:.2} 40%{opacity:1} }
        @keyframes dropIn { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:none} }
        .msg-wrap { display:flex; gap:10px; margin-bottom:${toggles.compact ? "12px" : "20px"}; animation:fadeUp .2s ease; }
        .msg-wrap.user { flex-direction:row-reverse; }
        .dot { width:7px; height:7px; border-radius:50%; background:#5b7cfa; animation:blink 1.2s infinite; }
        .dot:nth-child(2){animation-delay:.2s} .dot:nth-child(3){animation-delay:.4s}
        .sessions-list::-webkit-scrollbar { width:4px; }
        .sessions-list::-webkit-scrollbar-thumb { background:${C.border}; border-radius:4px; }
        .messages-area::-webkit-scrollbar { width:5px; }
        .messages-area::-webkit-scrollbar-thumb { background:${C.border}; border-radius:4px; }
        .session-item:hover .s-actions { opacity:1 !important; }
        .lang-opt:hover { background:${C.bg3} !important; }
        .dl-opt:hover { background:${C.bg3} !important; }
        .chip:hover { border-color:#5b7cfa !important; color:#5b7cfa !important; }
        .tbtn:hover { color:${C.text} !important; background:${C.bg3} !important; }
        .sact:hover { background:${C.border} !important; color:${C.text} !important; }
        .sact.del:hover { color:#f87171 !important; }
        .session-item:hover { background:${C.bg3} !important; }
        .new-chat-btn:hover { opacity:.85; }
        .send-btn:hover { opacity:.85; }
        .send-btn:active { transform:scale(.95); }
        .bubble code { font-family:'JetBrains Mono',monospace; font-size:12px; background:${C.bg3}; padding:1px 5px; border-radius:4px; border:1px solid ${C.border}; }
        .bubble pre { background:${C.bg3}; padding:10px 12px; border-radius:8px; overflow-x:auto; margin:8px 0; border:1px solid ${C.border}; }
        .bubble pre code { background:none; border:none; padding:0; }
        .input-row:focus-within { border-color:#5b7cfa !important; }
        textarea::placeholder { color:${C.text2}; }
      `}</style>

      {settingsOpen && (
        <SettingsPanel
          user={user} onClose={() => setSettingsOpen(false)}
          onLogout={() => { setUser(null); setSettingsOpen(false); }}
          theme={theme} setTheme={setTheme}
          language={language} setLanguage={setLanguage}
          sessions={sessions} toggles={toggles} setToggles={setToggles}
        />
      )}

      <div style={{ display: "flex", height: "100vh", background: C.bg, color: C.text, overflow: "hidden", fontFamily: "'Syne',sans-serif" }}>

        {/* ── SIDEBAR ── */}
        <div style={{ width: sidebarOpen ? 260 : 0, minWidth: sidebarOpen ? 260 : 0, background: C.bg2, borderRight: "1px solid " + C.border, display: "flex", flexDirection: "column", transition: "all .25s", overflow: "hidden" }}>
          <div style={{ padding: "20px 16px 12px", borderBottom: "1px solid " + C.border }}>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>⚡ NexusAI</span>
          </div>
          <button className="new-chat-btn" onClick={handleNewChat} style={{ margin: 12, padding: "10px 14px", background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", border: "none", borderRadius: 10, color: "white", fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "opacity .15s" }}>
            ＋ New Chat
          </button>
          <div style={{ padding: "8px 16px 4px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.text2 }}>History</div>
          <div className="sessions-list" style={{ flex: 1, overflowY: "auto", padding: "4px 8px 8px" }}>
            {sessions.map(s => (
              <div key={s.id} className="session-item" onClick={() => { setActiveId(s.id); setEditingId(null); }}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 10px", borderRadius: 8, cursor: "pointer", border: "1px solid " + (s.id === activeId ? "#5b7cfa" : "transparent"), marginBottom: 2, background: s.id === activeId ? C.bg3 : "transparent", transition: "background .12s" }}>
                {editingId === s.id
                  ? <input value={editName} onChange={e => setEditName(e.target.value)} onBlur={() => handleRename(s.id)} onKeyDown={e => e.key === "Enter" && handleRename(s.id)} autoFocus onClick={e => e.stopPropagation()}
                      style={{ flex: 1, background: C.bg, border: "1px solid #5b7cfa", borderRadius: 4, padding: "2px 6px", fontFamily: "'Syne',sans-serif", fontSize: 13, color: C.text, outline: "none" }} />
                  : <span style={{ flex: 1, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={s.name}>{s.name}</span>
                }
                <div className="s-actions" style={{ display: "flex", gap: 2, opacity: 0, transition: "opacity .15s" }}>
                  <button className="sact" onClick={e => { e.stopPropagation(); setEditingId(s.id); setEditName(s.name); }}
                    style={{ background: "none", border: "none", padding: "3px 5px", color: C.text2, cursor: "pointer", borderRadius: 4, fontSize: 12, transition: "all .12s" }}>✏️</button>
                  <button className="sact del" onClick={e => { e.stopPropagation(); handleDelete(s.id); }}
                    style={{ background: "none", border: "none", padding: "3px 5px", color: C.text2, cursor: "pointer", borderRadius: 4, fontSize: 12, transition: "all .12s" }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: "12px 16px", borderTop: "1px solid " + C.border, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: C.text2 }}>{sessions.length} chat{sessions.length !== 1 ? "s" : ""}</span>
            <button onClick={() => setTheme(isDark ? "light" : "dark")} style={{ background: C.bg3, border: "1px solid " + C.border, borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: C.text2, fontSize: 13, fontFamily: "'Syne',sans-serif", transition: "all .15s" }}>
              {isDark ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "100vh" }}>

          {/* TOPBAR */}
          <div style={{ height: 56, padding: "0 16px", borderBottom: "1px solid " + C.border, display: "flex", alignItems: "center", gap: 10, background: C.bg, flexShrink: 0 }}>
            <button className="tbtn" onClick={() => setSidebarOpen(v => !v)} style={{ background: "none", border: "none", padding: 6, color: C.text2, cursor: "pointer", borderRadius: 6, fontSize: 18, lineHeight: 1, transition: "color .15s" }}>
              {sidebarOpen ? "◀" : "▶"}
            </button>
            <span style={{ flex: 1, fontSize: 15, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{activeSession?.name || "Chat"}</span>

            {/* Language */}
            <div style={{ position: "relative" }}>
              <button onClick={() => { setLangOpen(v => !v); setDlOpen(false); }}
                style={{ display: "flex", alignItems: "center", gap: 6, background: C.bg3, border: "1px solid " + (langOpen ? "#5b7cfa" : C.border), borderRadius: 8, padding: "5px 10px", cursor: "pointer", color: langOpen ? "#5b7cfa" : C.text, fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", transition: "all .15s" }}>
                {language.flag} {language.label} <span style={{ fontSize: 9 }}>▼</span>
              </button>
              {langOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: C.bg2, border: "1px solid " + C.border, borderRadius: 12, padding: 6, minWidth: 160, zIndex: 100, boxShadow: "0 8px 32px rgba(0,0,0,.3)", animation: "dropIn .15s ease" }}>
                  {LANGUAGES.map(l => (
                    <div key={l.code} className="lang-opt" onClick={() => {
                      setLanguage(l); setLangOpen(false);
                      updateMessages(msgs => [...msgs, { role: "notice", content: "🌐 Language → **" + l.label + "** " + l.flag, ts: Date.now() }]);
                    }}
                      style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "background .12s", background: language.code === l.code ? C.userBg : "transparent", color: language.code === l.code ? "#5b7cfa" : C.text }}>
                      <span style={{ fontSize: 16 }}>{l.flag}</span> {l.label}
                      {language.code === l.code && <span style={{ marginLeft: "auto", fontSize: 11 }}>✓</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, padding: "3px 8px", background: C.bg3, border: "1px solid " + C.border, borderRadius: 20, color: C.text2, whiteSpace: "nowrap" }}>{ANTHROPIC_MODEL}</span>

            {/* Download */}
            <div style={{ position: "relative" }}>
              <button onClick={() => { setDlOpen(v => !v); setLangOpen(false); }}
                style={{ display: "flex", alignItems: "center", gap: 5, background: dlDone ? "rgba(52,211,153,.08)" : C.bg3, border: "1px solid " + (dlOpen || dlDone ? "#34d399" : C.border), borderRadius: 8, padding: "5px 10px", cursor: "pointer", color: dlOpen || dlDone ? "#34d399" : C.text, fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", transition: "all .15s" }}>
                {dlDone ? "✓ Saved!" : "⬇ Export"}
              </button>
              {dlOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: C.bg2, border: "1px solid " + C.border, borderRadius: 12, padding: 6, minWidth: 200, zIndex: 100, boxShadow: "0 8px 32px rgba(0,0,0,.3)", animation: "dropIn .15s ease" }}>
                  <div style={{ padding: "6px 10px 4px", fontSize: 10, color: C.text2, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Export Chat As</div>
                  <div style={{ height: 1, background: C.border, margin: "4px 0" }} />
                  {[["📄", "Plain Text (.txt)", "Simple readable format", dlTxt], ["📝", "Markdown (.md)", "For GitHub / Notion", dlMd], ["🗂️", "JSON (.json)", "Structured for developers", dlJson]].map(([icon, label, desc, fn]) => (
                    <div key={label} className="dl-opt" onClick={fn} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, cursor: "pointer", transition: "background .12s" }}>
                      <span style={{ fontSize: 20 }}>{icon}</span>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{label}</div>
                        <div style={{ fontSize: 10, color: C.text2 }}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="tbtn" onClick={() => setSettingsOpen(true)} title="Settings" style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 7px", borderRadius: 8, fontSize: 18, color: C.text2, transition: "color .15s, background .15s" }}>⚙️</button>
            <button onClick={() => setSettingsOpen(true)} title={user.name}
              style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 11, color: "white", flexShrink: 0 }}>
              {user.avatar}
            </button>
          </div>

          {/* MESSAGES */}
          <div className="messages-area" style={{ flex: 1, overflowY: "auto", padding: "24px 0" }} onClick={() => { setLangOpen(false); setDlOpen(false); }}>
            <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 20px" }}>
              {!activeSession?.messages?.length ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", gap: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 52, filter: "drop-shadow(0 0 20px rgba(91,124,250,.5))" }}>✦</div>
                  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -1, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>NexusAI Assistant</div>
                  <div style={{ fontSize: 14, color: C.text2, maxWidth: 340, lineHeight: 1.6 }}>Chat, analyze PDFs, explain images — in any language. History auto-saved.</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
                    {suggestions.map(s => (
                      <button key={s} className="chip" onClick={() => { setInput(s); textareaRef.current?.focus(); }}
                        style={{ padding: "8px 14px", background: C.bg3, border: "1px solid " + C.border, borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer", color: C.text2, transition: "all .15s", fontFamily: "'Syne',sans-serif" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                activeSession.messages.map((msg, i) => {
                  if (msg.role === "notice") return (
                    <div key={i} style={{ textAlign: "center", margin: "8px 0" }}>
                      <span style={{ display: "inline-block", padding: "6px 14px", background: C.bg3, border: "1px solid " + C.border, borderRadius: 20, fontSize: 12, color: C.text2 }} dangerouslySetInnerHTML={{ __html: renderMd(msg.content) }} />
                    </div>
                  );
                  const isUser = msg.role === "user";
                  return (
                    <div key={i} className={"msg-wrap " + (isUser ? "user" : "")}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, marginTop: 2, background: isUser ? "#3a4470" : "linear-gradient(135deg,#5b7cfa,#a78bfa)", color: "white" }}>
                        {isUser ? "U" : "✦"}
                      </div>
                      <div>
                        {msg.hasPdf && <div style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#a78bfa", marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>📄 PDF attached</div>}
                        {msg.hasImage && msg.imgPreview && (
                          <div>
                            <div style={{ fontSize: 11, color: "#f59e0b", marginBottom: 4, fontFamily: "'JetBrains Mono',monospace" }}>🖼️ Image attached</div>
                            <img src={msg.imgPreview} alt="upload" style={{ maxWidth: 240, maxHeight: 180, borderRadius: 10, border: "1px solid " + C.border, display: "block", marginBottom: 6, objectFit: "cover" }} />
                          </div>
                        )}
                        <div className="bubble" style={{ maxWidth: "82%", padding: "12px 16px", borderRadius: 14, border: "1px solid", lineHeight: 1.65, fontSize: 14, background: isUser ? C.userBg : C.aiBg, borderColor: isUser ? C.userBorder : (msg.isError ? "#f87171" : C.aiBorder), borderTopLeftRadius: isUser ? 14 : 4, borderTopRightRadius: isUser ? 4 : 14 }}
                          dangerouslySetInnerHTML={{ __html: renderMd(msg.content) }} />
                        <div style={{ fontSize: 10, color: C.text2, marginTop: 5, fontFamily: "'JetBrains Mono',monospace", textAlign: isUser ? "right" : "left" }}>{formatTime(msg.ts)}</div>
                      </div>
                    </div>
                  );
                })
              )}
              {loading && (
                <div className="msg-wrap">
                  <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, marginTop: 2, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", color: "white" }}>✦</div>
                  <div style={{ maxWidth: "82%", padding: "12px 16px", borderRadius: 14, borderTopLeftRadius: 4, border: "1px solid " + C.aiBorder, background: C.aiBg }}>
                    <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "4px 0" }}>
                      <div className="dot" /><div className="dot" /><div className="dot" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* INPUT BAR */}
          <div style={{ padding: "12px 20px 16px", borderTop: "1px solid " + C.border, background: C.bg }}>
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              {language.code !== "en" && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", marginBottom: 8, background: C.bg3, border: "1px solid #5b7cfa", borderRadius: 10, fontSize: 11, color: "#a78bfa", fontFamily: "'JetBrains Mono',monospace" }}>
                  🌐 Responding in {language.flag} {language.label}
                </div>
              )}
              {imageData && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", marginBottom: 8, background: C.bg3, border: "1px solid rgba(245,158,11,.35)", borderRadius: 10 }}>
                  <img src={imageData.previewUrl} alt="preview" style={{ width: 38, height: 38, borderRadius: 6, objectFit: "cover", border: "1px solid " + C.border }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#f59e0b" }}>🖼️ {imageData.name}</div>
                    <div style={{ fontSize: 10, color: C.text2, marginTop: 2 }}>Ready — ask a question or just send!</div>
                  </div>
                  <button onClick={() => setImageData(null)} style={{ marginLeft: "auto", background: "none", border: "none", color: C.text2, cursor: "pointer", fontSize: 14 }}>✕</button>
                </div>
              )}
              {pdfData && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", marginBottom: 8, background: C.bg3, border: "1px solid rgba(167,139,250,.35)", borderRadius: 10 }}>
                  <span style={{ fontSize: 20 }}>📄</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#a78bfa", flex: 1 }}>{pdfData.name}</span>
                  <button onClick={() => setPdfData(null)} style={{ background: "none", border: "none", color: C.text2, cursor: "pointer", fontSize: 14 }}>✕</button>
                </div>
              )}
              <div className="input-row" style={{ display: "flex", gap: 10, alignItems: "flex-end", background: C.bg2, border: "1px solid " + C.border, borderRadius: 14, padding: "8px 8px 8px 14px", transition: "border-color .15s" }}>
                <div style={{ display: "flex", gap: 4, alignSelf: "flex-end", paddingBottom: 2 }}>
                  <button className="tbtn" title="Attach PDF" onClick={() => fileRef.current?.click()} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 7px", borderRadius: 8, fontSize: 16, color: C.text2, transition: "color .15s, background .15s" }}>📎</button>
                  <input ref={fileRef} type="file" accept="application/pdf" style={{ display: "none" }} onChange={handlePdf} />
                  <button className="tbtn" title="Attach Image" onClick={() => imgRef.current?.click()} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 7px", borderRadius: 8, fontSize: 16, color: C.text2, transition: "color .15s, background .15s" }}>🖼️</button>
                  <input ref={imgRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImg} />
                </div>
                <textarea ref={textareaRef} rows={1} placeholder="Ask anything… or attach a PDF / Image"
                  value={input}
                  onChange={e => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px"; }}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.text, fontFamily: "'Syne',sans-serif", fontSize: 14, resize: "none", lineHeight: 1.55, maxHeight: 160 }}
                />
                <button className="send-btn" onClick={handleSend} disabled={loading || (!input.trim() && !pdfData && !imageData)}
                  style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: "linear-gradient(135deg,#5b7cfa,#a78bfa)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "white", transition: "opacity .15s, transform .1s", opacity: (loading || (!input.trim() && !pdfData && !imageData)) ? 0.4 : 1 }}>
                  ➤
                </button>
              </div>
              <div style={{ marginTop: 8, textAlign: "center", fontSize: 10, color: C.text2, fontFamily: "'JetBrains Mono',monospace" }}>
                Enter to send · Shift+Enter for newline · PDF 📎 · Image 🖼️ · Language 🌐
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
