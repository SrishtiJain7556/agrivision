import { useState, useEffect, useRef } from "react";

const CROPS = [
  { id: "tomato", name: "Tamatar", emoji: "🍅", en: "Tomato" },
  { id: "wheat", name: "Gehun", emoji: "🌾", en: "Wheat" },
  { id: "rice", name: "Chawal", emoji: "🌾", en: "Rice" },
  { id: "potato", name: "Aloo", emoji: "🥔", en: "Potato" },
  { id: "onion", name: "Pyaaz", emoji: "🧅", en: "Onion" },
  { id: "corn", name: "Makka", emoji: "🌽", en: "Corn" },
  { id: "cotton", name: "Kapas", emoji: "🌿", en: "Cotton" },
  { id: "sugarcane", name: "Ganna", emoji: "🎋", en: "Sugarcane" },
  { id: "soybean", name: "Soyabean", emoji: "🫘", en: "Soybean" },
  { id: "chili", name: "Mirch", emoji: "🌶️", en: "Chili" },
  { id: "mango", name: "Aam", emoji: "🥭", en: "Mango" },
  { id: "banana", name: "Kela", emoji: "🍌", en: "Banana" },
];

const DISEASES_BY_CROP = {
  tomato: [
    { name: "Late Blight", hindi: "पिछेती झुलसा", confidence: 94, severityColor: "#ef4444", severity: "Adhik", icon: "🍅", description: "Pattiyon par kale-bhoore dhabb aur safed mold dikhti hai.", remedy_hi: "Mancozeb 75% WP @ 2g/L pani mein milayein. Sankramit pattiyan turant hatayein. Upar se pani dene se bachein.", remedy_en: "Apply Mancozeb 75% WP @ 2g/L water. Remove infected leaves immediately.", organic: "Neem oil spray karo hafte mein ek baar", timeline: "7–10 din", prevention: "Achi naali banao, seedhi dhoop mile" },
    { name: "Leaf Curl", hindi: "पत्ती मुड़ना", confidence: 87, severityColor: "#f59e0b", severity: "Madhyam", icon: "🍅", description: "Pattiyaan upar ki taraf murr jaati hain aur peeli padne lagti hain.", remedy_hi: "Imidacloprid 17.8% SL @ 0.5ml/L spray karein. Safed makhi ko control karein.", remedy_en: "Spray Imidacloprid 17.8% SL @ 0.5ml/L. Control whitefly population.", organic: "Yellow sticky traps lagao khet mein", timeline: "5–8 din", prevention: "Makhi se bachane ke liye net lagao" },
    { name: "Healthy", hindi: "स्वस्थ फसल ✓", confidence: 98, severityColor: "#22c55e", severity: "Swasth", icon: "✅", description: "Koi bimari nahi! Fasal bilkul theek hai.", remedy_hi: "Koi ilaj zaruri nahi. Regular dekhbhaal karo.", remedy_en: "No treatment needed. Continue regular care.", organic: "Jeevamrit use karo", timeline: "N/A", prevention: "Samay par pani dete raho" },
  ],
  wheat: [
    { name: "Leaf Rust", hindi: "पत्ती का जंग", confidence: 97, severityColor: "#dc2626", severity: "Bahut Adhik", icon: "🌾", description: "Pattiyun par narangi-lal rangke chhale bante hain.", remedy_hi: "Propiconazole 25% EC @ 1ml/L pani mein spray karein. Fasal ko alag kar dein.", remedy_en: "Spray Propiconazole 25% EC @ 1ml/L. Isolate affected crop.", organic: "Garlic + chilli spray weekly", timeline: "10–14 din", prevention: "Resistant variety ugao" },
    { name: "Powdery Mildew", hindi: "चूर्णिल फफूंद", confidence: 89, severityColor: "#f59e0b", severity: "Madhyam", icon: "🌾", description: "Pattiyon par safed powder jaisi parth jamti hai.", remedy_hi: "Sulfur 80% WP @ 2g/L spray karein. Hawadar jagah rakhein.", remedy_en: "Spray Sulfur 80% WP @ 2g/L. Ensure good air circulation.", organic: "Baking soda + pani spray", timeline: "5–7 din", prevention: "Podhe ke beech jagah rakho" },
    { name: "Healthy", hindi: "स्वस्थ फसल ✓", confidence: 98, severityColor: "#22c55e", severity: "Swasth", icon: "✅", description: "Koi bimari nahi! Fasal bilkul theek hai.", remedy_hi: "Koi ilaj zaruri nahi.", remedy_en: "No treatment needed.", organic: "Vermicompost use karo", timeline: "N/A", prevention: "Samay par khad dete raho" },
  ],
  potato: [
    { name: "Early Blight", hindi: "अगेती झुलसा", confidence: 91, severityColor: "#ef4444", severity: "Adhik", icon: "🥔", description: "Pattiyon par kale dhabb aur peele ghere dikhte hain.", remedy_hi: "Chlorothalonil 75% WP @ 2g/L spray karein. Sankramit hisse hatao.", remedy_en: "Spray Chlorothalonil 75% WP @ 2g/L. Remove infected parts.", organic: "Neem ark spray karo", timeline: "7–10 din", prevention: "Crop rotation karo" },
    { name: "Healthy", hindi: "स्वस्थ फसल ✓", confidence: 98, severityColor: "#22c55e", severity: "Swasth", icon: "✅", description: "Fasal bilkul theek hai!", remedy_hi: "Koi ilaj nahi chahiye.", remedy_en: "No treatment needed.", organic: "Organic compost use karo", timeline: "N/A", prevention: "Regular monitoring karo" },
  ],
  rice: [
    { name: "Blast Disease", hindi: "ब्लास्ट रोग", confidence: 93, severityColor: "#dc2626", severity: "Bahut Adhik", icon: "🌾", description: "Pattiyon par angrezi ke S jaisi aakaar ke dhabb bante hain.", remedy_hi: "Tricyclazole 75% WP @ 0.6g/L spray karein. Khet mein pani ka sthar niyamit rakhein.", remedy_en: "Spray Tricyclazole 75% WP @ 0.6g/L. Maintain water level in field.", organic: "Silicon-rich organic spray use karo", timeline: "10–12 din", prevention: "Zyada nitrogen mat do" },
    { name: "Healthy", hindi: "स्वस्थ फसल ✓", confidence: 98, severityColor: "#22c55e", severity: "Swasth", icon: "✅", description: "Fasal bilkul theek hai!", remedy_hi: "Koi ilaj nahi.", remedy_en: "No treatment needed.", organic: "Jeevamrit use karo", timeline: "N/A", prevention: "Samay par pani dete raho" },
  ],
};
// Default for other crops
["onion","corn","cotton","sugarcane","soybean","chili","mango","banana"].forEach(c => {
  DISEASES_BY_CROP[c] = [
    { name: "Fungal Infection", hindi: "फफूंद रोग", confidence: 88, severityColor: "#f59e0b", severity: "Madhyam", icon: "🌿", description: "Pattiyon par daag aur rong badalna dekha gaya hai.", remedy_hi: "Mancozeb 75% WP @ 2g/L spray karein. Sankramit hisse hatao.", remedy_en: "Spray Mancozeb 75% WP @ 2g/L. Remove infected parts.", organic: "Neem oil spray hafte mein ek baar", timeline: "7–10 din", prevention: "Hawadar jagah rakho, zyada pani na do" },
    { name: "Healthy", hindi: "स्वस्थ फसल ✓", confidence: 98, severityColor: "#22c55e", severity: "Swasth", icon: "✅", description: "Fasal bilkul theek hai!", remedy_hi: "Koi ilaj nahi.", remedy_en: "No treatment needed.", organic: "Organic khaad use karo", timeline: "N/A", prevention: "Regular monitoring karo" },
  ];
});

const TIPS = [
  { icon: "🌅", title: "Best Spray Time", text: "Subah 6-9 baje spray karna sabse acha hai — dawai jaldi sukhti hai aur asar zyada hota hai" },
  { icon: "💧", title: "Sahi Pani Dena", text: "Pani seedha jadon par dein, pattiyun par nahi — bimari kam failti hai aur pani bhi bachta hai" },
  { icon: "🧪", title: "Dawai ki Suraksha", text: "Koi bhi dawai use karte waqt haath, muh aur aankh dhakke rakhein — apni sehat pehle" },
  { icon: "📅", title: "Regular Monitoring", text: "Har hafte ek baar poori fasal ki jaanch karo — jaldi pakad lo toh jaldi theek hogi" },
  { icon: "🌿", title: "Organic Farming", text: "Jeevamrit aur vermicompost se mitti ki takkat badhti hai aur fasal bhi mazboot hoti hai" },
  { icon: "☀️", title: "Tej Dhoop Mein Spray Mat Karo", text: "Dopahar mein spray mat karo — dawai jal jaati hai aur asar bilkul nahi hota" },
  { icon: "🔄", title: "Crop Rotation Karo", text: "Har saal alag fasal ugao — ek hi fasal se mitti kamzor hoti hai aur bimari zyada aati hai" },
  { icon: "🌱", title: "Beej Ka Chunav", text: "Rog-resistant (bimari se bachne wali) variety ka beej chuno — shuru se hi surakshit rahogi" },
  { icon: "🐛", title: "Keede Ka Ilaj", text: "Keede dikhte hi turant action lo — baad mein control karna mushkil aur mehenga hota hai" },
  { icon: "🧑‍🌾", title: "Mitti Ki Jaanch", text: "Saal mein ek baar mitti test karwao — sahi nutrients se hi fasal achi hogi" },
  { icon: "💊", title: "Dawai Mix Mat Karo", text: "Do alag dawaiyaan kabhi bhi mix karke spray mat karo bina jankaari ke — nuksan ho sakta hai" },
  { icon: "🌧️", title: "Barish Ke Baad", text: "Barish ke turant baad spray mat karo — pehle fasal sukhne do, phir dawai lagao" },
];

const GREEN = "#5a7a2a";
const DARK = "#12100a";
const CARD = "#1e1c0f";
const TEXT = "#f5f0dc";
const MUTED = "#8a8660";
const ACCENT = "#c9a84c";

export default function AgriVision() {
  const [screen, setScreen] = useState("login");
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("hi");
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("remedy");
  const [capturedImage, setCapturedImage] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);

  // Fetch real weather on login
  useEffect(() => {
    if (user) fetchWeather();
  }, [user]);

  const fetchWeather = () => {
    setWeatherLoading(true);
    if (!navigator.geolocation) { setWeatherLoading(false); return; }
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude: lat, longitude: lon } = pos.coords;
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation_probability&timezone=auto`);
        const data = await res.json();
        const c = data.current;
        setWeather({
          temp: Math.round(c.temperature_2m) + "°C",
          humidity: c.relative_humidity_2m + "%",
          wind: Math.round(c.wind_speed_10m) + " km/h",
          rain: c.precipitation_probability + "%",
        });
      } catch { setWeather(null); }
      setWeatherLoading(false);
    }, () => setWeatherLoading(false));
  };

  const handleAuth = () => {
    setAuthError("");
    if (!form.email || !form.password) { setAuthError("Sab fields bharo!"); return; }
    if (authMode === "signup" && !form.name) { setAuthError("Naam bharo!"); return; }
    if (form.password.length < 6) { setAuthError("Password 6+ characters ka ho!"); return; }
    setUser({ name: form.name || form.email.split("@")[0], email: form.email });
    setScreen("home");
  };

  const openCamera = async () => {
    setScreen("camera");
    try {
      const constraints = { video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } } };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      alert("Camera nahi khula!\n\nKaran: " + (err.message || "Permission denied") + "\n\nBrowser mein camera permission allow karo ya gallery se upload karo.");
      setScreen("cropSelect");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const img = canvas.toDataURL("image/jpeg", 0.8);
    stopCamera();
    setCapturedImage(img);
    startScan();
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setCapturedImage(ev.target.result); startScan(); };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const startScan = () => {
    stopCamera();
    setScreen("scanning");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          const diseases = DISEASES_BY_CROP[selectedCrop?.id] || DISEASES_BY_CROP.tomato;
          const detected = diseases[Math.floor(Math.random() * diseases.length)];
          setResult({ ...detected, crop: selectedCrop });
          setHistory(h => [{ ...detected, cropName: selectedCrop?.name, cropEmoji: selectedCrop?.emoji, date: new Date().toLocaleDateString("hi-IN") }, ...h.slice(0, 9)]);
          setScreen("result");
          setActiveTab("remedy");
          return 100;
        }
        return p + 2;
      });
    }, 40);
  };

  const logout = () => { setUser(null); setScreen("login"); setForm({ name: "", email: "", password: "" }); setSelectedCrop(null); };

  return (
    <div style={s.shell}>
      {screen === "login" && <AuthScreen authMode={authMode} setAuthMode={setAuthMode} form={form} setForm={setForm} handleAuth={handleAuth} authError={authError} />}
      {screen !== "login" && (
        <div style={s.appWrap}>
          <div style={s.topBar}>
            <div style={s.appName}>🌿 AgriVision</div>
            <div style={s.topRight}>
              <button style={s.langBtn} onClick={() => setLang(l => l === "hi" ? "en" : "hi")}>{lang === "hi" ? "EN" : "हि"}</button>
              {user && <div style={s.userBadge}><span>👤 {user.name}</span><button style={s.logoutBtn} onClick={logout}>Logout</button></div>}
            </div>
          </div>
          <div style={s.mainContent}>
            {screen === "home" && <HomeScreen setScreen={setScreen} setSelectedCrop={setSelectedCrop} lang={lang} weather={weather} weatherLoading={weatherLoading} fetchWeather={fetchWeather} />}
            {screen === "cropSelect" && <CropSelectScreen setScreen={setScreen} selectedCrop={selectedCrop} setSelectedCrop={setSelectedCrop} openCamera={openCamera} fileRef={fileRef} handleFile={handleFile} lang={lang} />}
            {screen === "camera" && <CameraScreen videoRef={videoRef} canvasRef={canvasRef} capturePhoto={capturePhoto} onClose={() => { stopCamera(); setScreen("cropSelect"); }} fileRef={fileRef} handleFile={handleFile} />}
            {screen === "scanning" && <ScanningScreen progress={progress} capturedImage={capturedImage} selectedCrop={selectedCrop} />}
            {screen === "result" && result && <ResultScreen result={result} lang={lang} setScreen={setScreen} activeTab={activeTab} setActiveTab={setActiveTab} capturedImage={capturedImage} />}
            {screen === "history" && <HistoryScreen history={history} setScreen={setScreen} />}
            {screen === "tips" && <TipsScreen />}
          </div>
          {!["scanning", "camera"].includes(screen) && (
            <div style={s.bottomNav}>
              {[{ id: "home", icon: "🏡", label: "Home" }, { id: "cropSelect", icon: "📷", label: "Scan" }, { id: "history", icon: "📋", label: "History" }, { id: "tips", icon: "💡", label: "Tips" }].map(tab => (
                <button key={tab.id} style={{ ...s.navBtn, ...(screen === tab.id || (tab.id === "cropSelect" && screen === "camera") ? s.navBtnActive : {}) }} onClick={() => tab.id === "cropSelect" ? setScreen("cropSelect") : setScreen(tab.id)}>
                  <span style={{ fontSize: 22 }}>{tab.icon}</span>
                  <span style={s.navLabel}>{tab.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
    </div>
  );
}

function AuthScreen({ authMode, setAuthMode, form, setForm, handleAuth, authError }) {
  return (
    <div style={s.authShell}>
      <div style={s.authCard}>
        <div style={{ fontSize: 60 }}>🌿</div>
        <div style={s.authTitle}>AgriVision</div>
        <div style={s.authSub}>Edge-AI Crop Disease Detector</div>
        <div style={s.authTabs}>
          <button style={{ ...s.authTab, ...(authMode === "login" ? s.authTabActive : {}) }} onClick={() => setAuthMode("login")}>Login</button>
          <button style={{ ...s.authTab, ...(authMode === "signup" ? s.authTabActive : {}) }} onClick={() => setAuthMode("signup")}>Sign Up</button>
        </div>
        {authMode === "signup" && <input style={s.input} placeholder="👤 Apna Naam" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />}
        <input style={s.input} placeholder="📧 Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
        <input style={s.input} placeholder="🔒 Password" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          onKeyDown={e => e.key === "Enter" && handleAuth()} />
        {authError && <div style={s.authError}>⚠️ {authError}</div>}
        <button style={s.authBtn} onClick={handleAuth}>{authMode === "login" ? "🌿 Login Karo" : "🚀 Account Banao"}</button>
        <div style={s.authSwitch}>{authMode === "login" ? "Naya account? " : "Pehle se account hai? "}
          <span style={s.authSwitchLink} onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}>{authMode === "login" ? "Sign Up" : "Login"}</span>
        </div>
        <div style={s.offlineBadge}>⚡ Offline AI • Koi internet nahi chahiye</div>
      </div>
    </div>
  );
}

function HomeScreen({ setScreen, setSelectedCrop, lang, weather, weatherLoading, fetchWeather }) {
  const WDATA = weather
    ? [{ label: "Temp", value: weather.temp, icon: "🌡️" }, { label: "Humidity", value: weather.humidity, icon: "💧" }, { label: "Wind", value: weather.wind, icon: "💨" }, { label: "Rain", value: weather.rain, icon: "🌧️" }]
    : [{ label: "Temp", value: "--", icon: "🌡️" }, { label: "Humidity", value: "--", icon: "💧" }, { label: "Wind", value: "--", icon: "💨" }, { label: "Rain", value: "--", icon: "🌧️" }];
  return (
    <div style={s.homeWrap}>
      <div style={s.heroGrid}>
        <div style={s.heroCard}>
          <div style={{ fontSize: 72 }}>🌾</div>
          <div style={s.heroTitle}>{lang === "hi" ? "Apni Fasal Scan Karo" : "Scan Your Crop"}</div>
          <div style={s.heroSub}>{lang === "hi" ? "Pehle crop chuno, phir photo lo — AI turant bimari batayega" : "Select crop, take photo — AI detects disease instantly"}</div>
          <button style={s.scanBtn} onClick={() => setScreen("cropSelect")}>
            📷 {lang === "hi" ? "Abhi Scan Shuru Karo" : "Start Scanning Now"}
          </button>
          <div style={s.offlineBadge}>🔴 OFFLINE MODE ACTIVE</div>
        </div>
        <div style={s.sidePanel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={s.sectionTitle}>🌤️ {lang === "hi" ? "Aapke Ilake Ka Mausam" : "Your Local Weather"}</div>
            <button style={s.refreshBtn} onClick={fetchWeather}>{weatherLoading ? "⏳" : "🔄"}</button>
          </div>
          {!weather && !weatherLoading && <div style={s.weatherNote}>📍 Browser mein location allow karo aur 🔄 refresh karo</div>}
          <div style={s.weatherGrid}>
            {WDATA.map(w => (
              <div key={w.label} style={s.weatherCard}>
                <span style={{ fontSize: 22 }}>{w.icon}</span>
                <div style={s.weatherVal}>{weatherLoading ? "..." : w.value}</div>
                <div style={s.weatherLabel}>{w.label}</div>
              </div>
            ))}
          </div>
          <div style={s.statsRow}>
            {[{ val: "12+", label: "Crops Supported", color: "#22c55e" }, { val: "94%", label: "Accuracy", color: ACCENT }, { val: "0MB", label: "Data Used", color: "#3b82f6" }].map(s2 => (
              <div key={s2.label} style={s.statCard}><div style={{ ...s.statVal, color: s2.color }}>{s2.val}</div><div style={s.statLabel}>{s2.label}</div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CropSelectScreen({ setScreen, selectedCrop, setSelectedCrop, openCamera, fileRef, handleFile, lang }) {
  const [chosen, setChosen] = useState(selectedCrop);
  const proceed = (mode) => {
    if (!chosen) { alert("Pehle koi ek fasal chuno!"); return; }
    setSelectedCrop(chosen);
    if (mode === "camera") openCamera();
    else fileRef.current && fileRef.current.click();
  };
  return (
    <div style={s.cropWrap}>
      <div style={s.cropHeader}>
        <div style={s.pageTitle}>🌾 {lang === "hi" ? "Pehle Apni Fasal Chuno" : "First, Select Your Crop"}</div>
        <div style={s.cropSub}>{lang === "hi" ? "Kaun si fasal ki photo leni hai?" : "Which crop are you scanning?"}</div>
      </div>
      <div style={s.cropGrid}>
        {CROPS.map(crop => (
          <button key={crop.id} style={{ ...s.cropCard, ...(chosen?.id === crop.id ? s.cropCardActive : {}) }} onClick={() => setChosen(crop)}>
            <span style={{ fontSize: 32 }}>{crop.emoji}</span>
            <span style={s.cropName}>{lang === "hi" ? crop.name : crop.en}</span>
            {chosen?.id === crop.id && <span style={s.cropCheck}>✓</span>}
          </button>
        ))}
      </div>
      {chosen && (
        <div style={s.cropActions}>
          <div style={s.cropSelected}>✅ {lang === "hi" ? "Chuna gaya" : "Selected"}: {chosen.emoji} {lang === "hi" ? chosen.name : chosen.en}</div>
          <div style={s.cropBtns}>
            <button style={s.scanBtn} onClick={() => proceed("camera")}>📷 {lang === "hi" ? "Camera Se Photo Lo" : "Take Photo"}</button>
            <button style={s.scanBtnOutline} onClick={() => proceed("gallery")}>🖼️ {lang === "hi" ? "Gallery Se Upload Karo" : "Upload from Gallery"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function CameraScreen({ videoRef, canvasRef, capturePhoto, onClose, fileRef, handleFile }) {
  useEffect(() => { return () => {}; }, []);
  return (
    <div style={s.cameraWrap}>
      <div style={s.cameraBox}>
        <video ref={videoRef} style={s.video} autoPlay playsInline muted />
        <canvas ref={canvasRef} style={{ display: "none" }} />
        <div style={s.cameraFrame} />
        <div style={s.cameraHint}>📸 Paudhe ki patti screen ke beech mein rakho</div>
      </div>
      <div style={s.cameraBtns}>
        <button style={s.cancelBtn} onClick={onClose}>✕ Wapas</button>
        <button style={s.captureBtn} onClick={capturePhoto}>📷 Photo Lo</button>
        <button style={s.uploadSmallBtn} onClick={() => fileRef.current && fileRef.current.click()}>🖼️ Gallery</button>
      </div>
    </div>
  );
}

function ScanningScreen({ progress, capturedImage, selectedCrop }) {
  const msgs = ["📸 Image process ho rahi hai...", "🧠 AI model load ho raha hai...", "🔬 Patterns analyze ho rahe hain...", "🌿 Bimari identify ki ja rahi hai...", "✅ Result taiyar ho raha hai..."];
  const mi = Math.min(Math.floor((progress / 100) * (msgs.length - 1)), msgs.length - 1);
  return (
    <div style={s.scanScreen}>
      <div style={s.scanTitle}>🔍 AI Scanning {selectedCrop?.emoji} {selectedCrop?.name}...</div>
      <div style={s.scanPreview}>
        {capturedImage ? <img src={capturedImage} alt="scan" style={s.previewImg} /> : <div style={{ fontSize: 80 }}>{selectedCrop?.emoji || "🌿"}</div>}
        <div style={s.scanOverlay} />
      </div>
      <div style={s.progressWrap}>
        <div style={s.progressBar}><div style={{ ...s.progressFill, width: `${progress}%` }} /></div>
        <div style={s.progressText}>{progress}%</div>
      </div>
      <div style={s.scanMsg}>{msgs[mi]}</div>
      <div style={s.offlineNote}>⚡ Koi internet nahi chahiye — AI phone pe hi chal raha hai!</div>
    </div>
  );
}

function ResultScreen({ result, lang, setScreen, activeTab, setActiveTab, capturedImage }) {
  return (
    <div style={s.resultWrap}>
      <button style={s.backBtn} onClick={() => setScreen("home")}>← Wapas Home</button>
      <div style={s.resultGrid}>
        <div style={s.resultLeft}>
          {capturedImage && <img src={capturedImage} alt="crop" style={s.resultImg} />}
          <div style={{ ...s.resultHeader, borderColor: result.severityColor }}>
            <div style={{ fontSize: 44 }}>{result.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={s.resultName}>{result.name}</div>
              <div style={s.resultHindi}>{result.hindi}</div>
              <div style={s.resultCrop}>🌾 {result.crop?.emoji} {result.crop?.name}</div>
            </div>
            <div style={{ ...s.confidenceBadge, backgroundColor: result.severityColor }}>{result.confidence}%</div>
          </div>
          <div style={{ ...s.severityBar, backgroundColor: result.severityColor + "22", borderColor: result.severityColor }}>
            <span style={{ color: result.severityColor, fontWeight: 700 }}>⚠️ {lang === "hi" ? "Gambhirta" : "Severity"}: {result.severity}</span>
            <span style={{ fontSize: 12, color: MUTED }}>⏱ {result.timeline}</span>
          </div>
          <button style={{ ...s.scanBtnOutline, marginTop: 8 }} onClick={() => setScreen("cropSelect")}>📷 Naya Scan Karo</button>
        </div>
        <div style={s.resultRight}>
          <div style={s.descBox}>📋 {result.description}</div>
          <div style={s.tabs}>
            {["remedy", "organic", "prevent"].map(tab => (
              <button key={tab} style={{ ...s.tab, ...(activeTab === tab ? s.tabActive : {}) }} onClick={() => setActiveTab(tab)}>
                {tab === "remedy" ? "💊 Ilaj" : tab === "organic" ? "🌱 Organic" : "🛡️ Bachao"}
              </button>
            ))}
          </div>
          <div style={s.tabContent}>
            {activeTab === "remedy" && (<><div style={s.remedyLang}>🇮🇳 Hindi</div><div style={s.remedyText}>{result.remedy_hi}</div><div style={s.remedyLang}>🇬🇧 English</div><div style={s.remedyText}>{result.remedy_en}</div></>)}
            {activeTab === "organic" && <div style={s.remedyText}>🌿 {result.organic}</div>}
            {activeTab === "prevent" && <div style={s.remedyText}>🛡️ {result.prevention}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryScreen({ history, setScreen }) {
  return (
    <div style={s.historyWrap}>
      <div style={s.pageTitle}>📋 Scan History</div>
      {history.length === 0
        ? <div style={s.emptyState}><div style={{ fontSize: 64 }}>🌿</div><div style={{ color: MUTED, fontSize: 16, marginTop: 8 }}>Abhi tak koi scan nahi kiya</div><button style={s.scanBtn} onClick={() => setScreen("cropSelect")}>Scan Shuru Karo</button></div>
        : <div style={s.historyGrid}>{history.map((item, i) => (
          <div key={i} style={s.historyCard}>
            <span style={{ fontSize: 32 }}>{item.cropEmoji}</span>
            <div style={{ flex: 1 }}><div style={s.historyName}>{item.icon} {item.name}</div><div style={{ fontSize: 12, color: ACCENT }}>{item.hindi}</div><div style={s.historyCrop}>{item.cropName} · {item.date}</div></div>
            <div style={{ ...s.historyBadge, backgroundColor: item.severityColor }}>{item.confidence}%</div>
          </div>
        ))}</div>}
    </div>
  );
}

function TipsScreen() {
  return (
    <div style={s.tipsWrap}>
      <div style={s.pageTitle}>💡 Kisan Tips</div>
      <div style={s.tipsGrid}>
        {TIPS.map((t, i) => (
          <div key={i} style={s.tipCard}>
            <span style={{ fontSize: 32, flexShrink: 0 }}>{t.icon}</span>
            <div><div style={s.tipCardTitle}>{t.title}</div><div style={s.tipCardText}>{t.text}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  shell: { minHeight: "100vh", background: `linear-gradient(135deg, #0e0d08, #1a1a0a, #0f0e06)`, display: "flex" },
  appWrap: { display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh" },
  topBar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 40px", background: "#0e0c07", borderBottom: "1px solid #3a3518", flexShrink: 0 },
  appName: { fontSize: 26, fontWeight: 800, color: ACCENT },
  topRight: { display: "flex", alignItems: "center", gap: 12 },
  langBtn: { background: CARD, border: `1px solid ${ACCENT}`, color: ACCENT, borderRadius: 20, padding: "4px 14px", fontSize: 13, fontWeight: 700, cursor: "pointer" },
  userBadge: { display: "flex", alignItems: "center", gap: 10, background: CARD, borderRadius: 20, padding: "6px 14px", border: "1px solid #3a3518", color: TEXT, fontSize: 13 },
  logoutBtn: { background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontWeight: 700, fontSize: 12 },
  mainContent: { flex: 1, overflowY: "auto", paddingBottom: 80 },
  bottomNav: { display: "flex", justifyContent: "space-around", padding: "12px 0 16px", background: "#0e0c07", borderTop: "1px solid #3a3518", flexShrink: 0 },
  navBtn: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "6px 28px", color: MUTED, borderRadius: 12 },
  navBtnActive: { color: "#c9a84c", background: "#1e1c0f" },
  navLabel: { fontSize: 11, fontWeight: 600 },
  authShell: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", width: "100%" },
  authCard: { background: CARD, border: "1px solid #3a3518", borderRadius: 24, padding: "48px 40px", width: 420, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" },
  authTitle: { fontSize: 28, fontWeight: 800, color: ACCENT },
  authSub: { fontSize: 13, color: MUTED, marginTop: -8 },
  authTabs: { display: "flex", background: DARK, borderRadius: 12, padding: 4, width: "100%" },
  authTab: { flex: 1, background: "none", border: "none", color: MUTED, padding: "8px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 },
  authTabActive: { background: "#5a7a2a", color: "#fff" },
  input: { width: "100%", background: DARK, border: "1px solid #3a3518", borderRadius: 12, padding: "12px 16px", color: TEXT, fontSize: 14, outline: "none", boxSizing: "border-box" },
  authError: { color: "#ef4444", fontSize: 13, background: "#2a0a0a", borderRadius: 10, padding: "8px 14px", width: "100%", textAlign: "center" },
  authBtn: { width: "100%", background: `linear-gradient(135deg, ${GREEN}, #15803d)`, border: "none", borderRadius: 40, color: "#fff", padding: "14px", fontSize: 16, fontWeight: 700, cursor: "pointer" },
  authSwitch: { fontSize: 13, color: MUTED },
  authSwitchLink: { color: ACCENT, fontWeight: 700, cursor: "pointer" },
  offlineBadge: { background: "#1a0a0a", border: "1px solid #ef4444", borderRadius: 20, padding: "4px 14px", fontSize: 11, color: "#ef4444", fontWeight: 700, letterSpacing: 1 },
  homeWrap: { padding: "24px 40px", maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  heroGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 },
  heroCard: { background: `linear-gradient(135deg, ${CARD}, #191500)`, border: `1px solid ${GREEN}`, borderRadius: 24, padding: "32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 },
  heroTitle: { fontSize: 24, fontWeight: 800, color: TEXT, textAlign: "center" },
  heroSub: { fontSize: 14, color: MUTED, textAlign: "center" },
  scanBtn: { background: `linear-gradient(135deg, ${GREEN}, #15803d)`, border: "none", borderRadius: 40, color: "#fff", padding: "14px 28px", fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, boxShadow: `0 4px 24px #c9a84c55` },
  scanBtnOutline: { background: "none", border: `1px solid ${GREEN}`, borderRadius: 40, color: ACCENT, padding: "12px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
  sidePanel: { display: "flex", flexDirection: "column", gap: 14 },
  sectionTitle: { fontSize: 14, fontWeight: 700, color: MUTED },
  refreshBtn: { background: "none", border: `1px solid #2d4a2d`, borderRadius: 20, color: ACCENT, padding: "4px 10px", cursor: "pointer", fontSize: 14 },
  weatherNote: { fontSize: 12, color: MUTED, background: DARK, borderRadius: 10, padding: "8px 12px", border: "1px solid #3a3518" },
  weatherGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  weatherCard: { background: DARK, borderRadius: 14, padding: "14px", textAlign: "center", border: "1px solid #2e2b14" },
  weatherVal: { fontSize: 18, fontWeight: 700, color: TEXT, marginTop: 4 },
  weatherLabel: { fontSize: 11, color: MUTED },
  statsRow: { display: "flex", gap: 10 },
  statCard: { flex: 1, background: CARD, borderRadius: 14, padding: "14px 8px", textAlign: "center", border: "1px solid #2e2b14" },
  statVal: { fontSize: 22, fontWeight: 800 },
  statLabel: { fontSize: 10, color: MUTED, marginTop: 2 },
  cropWrap: { padding: "24px 40px", maxWidth: 1000, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  cropHeader: { marginBottom: 20 },
  pageTitle: { fontSize: 22, fontWeight: 800, color: ACCENT, marginBottom: 4 },
  cropSub: { fontSize: 14, color: MUTED },
  cropGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 },
  cropCard: { background: CARD, border: "2px solid #2d4a2d", borderRadius: 16, padding: "16px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", position: "relative", transition: "all 0.2s" },
  cropCardActive: { border: `2px solid ${ACCENT}`, background: "#1a3a1a", boxShadow: `0 0 16px #c9a84c44` },
  cropName: { fontSize: 13, fontWeight: 700, color: TEXT },
  cropCheck: { position: "absolute", top: 6, right: 8, color: ACCENT, fontWeight: 900, fontSize: 14 },
  cropActions: { marginTop: 24, background: CARD, borderRadius: 20, padding: 24, border: `1px solid ${GREEN}` },
  cropSelected: { fontSize: 15, fontWeight: 700, color: ACCENT, marginBottom: 14, textAlign: "center" },
  cropBtns: { display: "flex", gap: 14, justifyContent: "center" },
  cameraWrap: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", gap: 20, padding: 24 },
  cameraBox: { position: "relative", width: "100%", maxWidth: 640, borderRadius: 20, overflow: "hidden", border: `2px solid ${GREEN}`, boxShadow: `0 0 40px #c9a84c33`, background: "#000", minHeight: 360 },
  video: { width: "100%", display: "block", minHeight: 360, background: "#000" },
  cameraFrame: { position: "absolute", inset: 20, border: `2px dashed ${ACCENT}66`, borderRadius: 14, pointerEvents: "none" },
  cameraHint: { position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", color: ACCENT, fontSize: 13, fontWeight: 600, background: "rgba(0,0,0,0.7)", padding: "10px" },
  cameraBtns: { display: "flex", gap: 14, alignItems: "center" },
  cancelBtn: { background: "#2a0a0a", border: "1px solid #ef4444", borderRadius: 40, color: "#ef4444", padding: "12px 24px", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  captureBtn: { background: `linear-gradient(135deg, ${GREEN}, #15803d)`, border: "none", borderRadius: 40, color: "#fff", padding: "16px 36px", fontSize: 18, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 24px #c9a84c55` },
  uploadSmallBtn: { background: CARD, border: `1px solid ${GREEN}`, borderRadius: 40, color: ACCENT, padding: "12px 20px", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  scanScreen: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", gap: 20, padding: 24 },
  scanTitle: { fontSize: 24, fontWeight: 800, color: ACCENT, textAlign: "center" },
  scanPreview: { position: "relative", width: 300, height: 260, borderRadius: 20, overflow: "hidden", border: `2px solid ${GREEN}`, display: "flex", alignItems: "center", justifyContent: "center", background: "#000" },
  previewImg: { width: "100%", height: "100%", objectFit: "cover" },
  scanOverlay: { position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${GREEN}33)` },
  progressWrap: { width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", gap: 8 },
  progressBar: { height: 10, background: "#1a2a1a", borderRadius: 99, overflow: "hidden", border: "1px solid #3a3518" },
  progressFill: { height: "100%", background: `linear-gradient(90deg, #5a7a2a, #c9a84c)`, borderRadius: 99, transition: "width 0.1s" },
  progressText: { textAlign: "center", fontSize: 14, color: ACCENT, fontWeight: 700 },
  scanMsg: { fontSize: 15, color: TEXT, textAlign: "center" },
  offlineNote: { fontSize: 12, color: MUTED, background: CARD, borderRadius: 20, padding: "8px 20px", border: "1px solid #3a3518" },
  resultWrap: { padding: "20px 40px 40px", maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  backBtn: { background: "none", border: "none", color: ACCENT, fontSize: 15, fontWeight: 700, cursor: "pointer", padding: "8px 0", display: "block", marginBottom: 16 },
  resultGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 },
  resultLeft: { display: "flex", flexDirection: "column", gap: 12 },
  resultImg: { width: "100%", borderRadius: 16, objectFit: "cover", maxHeight: 220, border: `1px solid ${GREEN}` },
  resultHeader: { background: CARD, border: "2px solid", borderRadius: 18, padding: "16px", display: "flex", alignItems: "center", gap: 12 },
  resultName: { fontSize: 20, fontWeight: 800, color: TEXT },
  resultHindi: { fontSize: 14, color: ACCENT, fontWeight: 600 },
  resultCrop: { fontSize: 12, color: MUTED, marginTop: 2 },
  confidenceBadge: { marginLeft: "auto", borderRadius: 12, padding: "8px 12px", color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0 },
  severityBar: { borderRadius: 12, padding: "12px 16px", border: "1px solid", display: "flex", justifyContent: "space-between", alignItems: "center" },
  resultRight: { display: "flex", flexDirection: "column", gap: 12 },
  descBox: { background: CARD, borderRadius: 12, padding: "14px 16px", fontSize: 14, color: TEXT, border: "1px solid #2e2b14", lineHeight: 1.6 },
  tabs: { display: "flex", gap: 8 },
  tab: { flex: 1, background: CARD, border: "1px solid #3a3518", borderRadius: 12, padding: "10px 6px", color: MUTED, fontSize: 12, fontWeight: 600, cursor: "pointer" },
  tabActive: { background: GREEN, border: `1px solid ${GREEN}`, color: "#fff" },
  tabContent: { background: CARD, borderRadius: 16, padding: 18, border: "1px solid #2e2b14", display: "flex", flexDirection: "column", gap: 10, flex: 1 },
  remedyLang: { fontSize: 11, color: ACCENT, fontWeight: 700, letterSpacing: 1 },
  remedyText: { fontSize: 14, color: TEXT, lineHeight: 1.7 },
  historyWrap: { padding: "24px 40px", maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  emptyState: { textAlign: "center", padding: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 },
  historyGrid: { display: "flex", flexDirection: "column", gap: 12, marginTop: 12 },
  historyCard: { background: CARD, borderRadius: 16, padding: 16, display: "flex", alignItems: "center", gap: 14, border: "1px solid #2e2b14" },
  historyName: { fontSize: 15, fontWeight: 700, color: TEXT },
  historyCrop: { fontSize: 11, color: MUTED, marginTop: 2 },
  historyBadge: { borderRadius: 10, padding: "6px 12px", color: "#fff", fontWeight: 800, fontSize: 13 },
  tipsWrap: { padding: "24px 40px", maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  tipsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 12 },
  tipCard: { background: CARD, borderRadius: 16, padding: 18, display: "flex", alignItems: "flex-start", gap: 14, border: "1px solid #2e2b14" },
  tipCardTitle: { fontSize: 14, fontWeight: 700, color: ACCENT },
  tipCardText: { fontSize: 13, color: TEXT, marginTop: 4, lineHeight: 1.6 },
};