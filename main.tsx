import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Lang = "ur" | "en";

interface Translations {
  [key: string]: { ur: string; en: string };
}

const translations: Translations = {
  // Navigation
  "nav.dashboard": { ur: "ڈیش بورڈ", en: "Dashboard" },
  "nav.production": { ur: "پروڈکشن", en: "Production" },
  "nav.scan": { ur: "OCR سکین", en: "OCR Scan" },
  "nav.voice": { ur: "آواز انٹری", en: "Voice Entry" },
  "nav.title": { ur: "ٹیکسٹائل مینجمنٹ", en: "Textile Management" },

  // Dashboard
  "dash.title": { ur: "ڈیش بورڈ", en: "Dashboard" },
  "dash.subtitle": { ur: "آج کی پروڈکشن کا خلاصہ", en: "Today's production summary" },
  "dash.chart": { ur: "پروڈکشن چارٹ", en: "Production Chart" },
  "dash.noData": { ur: "ابھی کوئی ڈیٹا نہیں", en: "No data yet" },
  "dash.today": { ur: "آج", en: "Today" },
  "dash.previous": { ur: "پچھلے", en: "Previous" },

  // Stats
  "stat.totalLooms": { ur: "کل لوم", en: "Total Looms" },
  "stat.runningLooms": { ur: "چلتے لوم", en: "Running Looms" },
  "stat.todayProd": { ur: "آج کی پیداوار", en: "Today's Production" },
  "stat.efficiency": { ur: "کارکردگی", en: "Efficiency" },
  "stat.running": { ur: "چل رہے ہیں", en: "running" },
  "stat.stopped": { ur: "بند ہیں", en: "stopped" },
  "stat.todayMeters": { ur: "آج کے کل میٹرز", en: "Total meters today" },
  "stat.good": { ur: "اچھی کارکردگی", en: "Good efficiency" },
  "stat.needsImprovement": { ur: "بہتری کی ضرورت", en: "Needs improvement" },
  "stat.meters": { ur: "میٹر", en: "meters" },

  // Production Table
  "prod.title": { ur: "پروڈکشن انٹری", en: "Production Entry" },
  "prod.subtitle": { ur: "رجسٹر کی طرح ڈیٹا داخل کریں — Total اور Rejection خودکار حساب ہوں گے", en: "Enter data like the register — Total and Rejection are auto-calculated" },
  "prod.fabricType": { ur: "کپڑے کی قسم", en: "Fabric Type" },
  "prod.loomNumbers": { ur: "لوم نمبر", en: "Loom No" },
  "prod.running": { ur: "چلتے", en: "Running" },
  "prod.stock": { ur: "بند", en: "Stock" },
  "prod.weftType": { ur: "بانا قسم", en: "Weft Type" },
  "prod.weftCount": { ur: "بانا نمبر", en: "Weft Count" },
  "prod.prevMtrs": { ur: "پچھلے میٹر", en: "Prev Mtrs" },
  "prod.todayMtrs": { ur: "آج میٹر", en: "Today Mtrs" },
  "prod.totalMtrs": { ur: "کل میٹر", en: "Total Mtrs" },
  "prod.rejPrev": { ur: "ریجیکشن پچھلی", en: "Rej Prev" },
  "prod.rejToday": { ur: "ریجیکشن آج", en: "Rej Today" },
  "prod.rejTotal": { ur: "ریجیکشن کل", en: "Rej Total" },
  "prod.addRow": { ur: "نئی قطار", en: "Add Row" },
  "prod.save": { ur: "محفوظ کریں", en: "Save" },
  "prod.saving": { ur: "محفوظ ہو رہا...", en: "Saving..." },
  "prod.verifyYellow": { ur: "پیلے سیلز کی تصدیق ضروری ہے", en: "Yellow cells need verification" },
  "prod.summary": { ur: "خلاصہ", en: "Summary" },
  "prod.totalLoomsLabel": { ur: "کل لوم", en: "Total Looms" },
  "prod.runningLabel": { ur: "چلتے", en: "Running" },
  "prod.todayTotalMtrs": { ur: "آج کل میٹر", en: "Today Total Mtrs" },

  // Scan
  "scan.title": { ur: "OCR سکین", en: "OCR Scan" },
  "scan.subtitle": { ur: "رجسٹر کی تصویر اپ لوڈ کریں — AI ہاتھ کی لکھائی پہچان کر ڈیٹا نکالے گا", en: "Upload register photo — AI will extract handwritten data" },
  "scan.upload": { ur: "تصویر اپ لوڈ", en: "Upload Image" },
  "scan.selectImage": { ur: "تصویر منتخب کریں یا کیمرے سے لیں", en: "Select image or take from camera" },
  "scan.changeImage": { ur: "دوسری تصویر", en: "Change Image" },
  "scan.selectBtn": { ur: "تصویر منتخب کریں", en: "Select Image" },
  "scan.scanBtn": { ur: "سکین کریں", en: "Scan" },
  "scan.scanning": { ur: "سکین ہو رہا ہے...", en: "Scanning..." },
  "scan.instructions": { ur: "ہدایات", en: "Instructions" },
  "scan.inst1": { ur: "۱. رجسٹر کی صاف تصویر لیں — سیدھی اور روشن", en: "1. Take a clear photo of the register — straight and well-lit" },
  "scan.inst2": { ur: "۲. \"سکین کریں\" دبائیں — AI ہاتھ کی لکھائی پہچانے گا", en: "2. Press \"Scan\" — AI will recognize handwriting" },
  "scan.inst3": { ur: "۳. ریویو موڈ میں ڈیٹا چیک کریں:", en: "3. Check data in Review Mode:" },
  "scan.instYellow": { ur: "پیلے سیلز = کم اعتماد — تصدیق ضروری", en: "Yellow cells = low confidence — verify" },
  "scan.instEmpty": { ur: "خالی سیلز = ناقابلِ پڑھ — خود بھریں", en: "Empty cells = unreadable — fill manually" },
  "scan.inst4": { ur: "۴. تصدیق کے بعد \"محفوظ کریں\" دبائیں", en: "4. After verification press \"Save\"" },
  "scan.reviewTitle": { ur: "ریویو موڈ — تصدیق کریں", en: "Review Mode — Verify" },
  "scan.complete": { ur: "سکین مکمل", en: "Scan Complete" },
  "scan.rowsExtracted": { ur: "قطاریں نکالی گئیں — تصدیق کریں", en: "rows extracted — please verify" },
  "scan.failed": { ur: "سکین ناکام", en: "Scan Failed" },
  "scan.error": { ur: "OCR میں خرابی آئی", en: "OCR error occurred" },
  "scan.saved": { ur: "محفوظ ہو گیا", en: "Saved" },
  "scan.savedDesc": { ur: "سکین شدہ ڈیٹا محفوظ ہو گیا", en: "Scanned data saved" },

  // Review
  "review.lowConfidence": { ur: "کم اعتماد سیلز", en: "Low confidence cells" },
  "review.unverifiedRows": { ur: "غیر تصدیق شدہ قطاریں", en: "Unverified rows" },
  "review.allVerified": { ur: "سب تصدیق شدہ", en: "All verified" },

  // Voice
  "voice.title": { ur: "آواز سے ڈیٹا انٹری", en: "Voice Data Entry" },
  "voice.subtitle": { ur: "بول کر ڈیٹا داخل کریں — مثلاً \"لوم 5، 200 میٹر\"", en: "Speak to enter data — e.g. \"Loom 5, 200 meters\"" },
  "voice.recording": { ur: "بول رہے ہیں... روکنے کے لیے دبائیں", en: "Recording... press to stop" },
  "voice.pressToRecord": { ur: "ریکارڈ شروع کرنے کے لیے دبائیں", en: "Press to start recording" },
  "voice.notSupported": { ur: "آپ کا براؤزر آواز پہچان کی سہولت فراہم نہیں کرتا", en: "Your browser does not support speech recognition" },
  "voice.lastCommand": { ur: "آخری حکم", en: "Last Command" },
  "voice.examples": { ur: "مثالیں", en: "Examples" },
  "voice.recognized": { ur: "آواز پہچانی گئی", en: "Voice Recognized" },

  // Common
  "common.error": { ur: "خرابی", en: "Error" },
  "common.loadError": { ur: "ڈیٹا لوڈ نہیں ہو سکا", en: "Failed to load data" },
  "common.saved": { ur: "محفوظ ہو گیا", en: "Saved" },
  "common.savedDesc": { ur: "پروڈکشن ڈیٹا کامیابی سے محفوظ ہو گیا", en: "Production data saved successfully" },
  "common.saveError": { ur: "ڈیٹا محفوظ نہیں ہو سکا", en: "Failed to save data" },
};

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "rtl" | "ltr";
}

const LangContext = createContext<LangContextType>({
  lang: "ur",
  setLang: () => {},
  t: (key) => key,
  dir: "rtl",
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("app-lang");
    return (saved === "en" || saved === "ur") ? saved : "ur";
  });

  const handleSetLang = useCallback((l: Lang) => {
    setLang(l);
    localStorage.setItem("app-lang", l);
    // Update document direction when language changes
    document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
    document.body.dir = l === "ur" ? "rtl" : "ltr";
  }, []);

  // Set initial direction
  React.useEffect(() => {
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.body.dir = lang === "ur" ? "rtl" : "ltr";
  }, []);

  const t = useCallback(
    (key: string) => translations[key]?.[lang] || key,
    [lang]
  );

  const dir = lang === "ur" ? "rtl" : "ltr";

  return (
    <LangContext.Provider value={{ lang, setLang: handleSetLang, t, dir }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
