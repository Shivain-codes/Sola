// Sola i18n — safety-critical strings only (emergency UI + footer directory).
// Language auto-detects from the device (navigator.language); the user can
// override in the footer. Full-site translation is out of scope for now.

export type LangCode =
  | "en" | "hi" | "ta" | "bn" | "zh"
  | "ms" | "th" | "vi" | "id" | "my";

export const LANGS: { code: LangCode; native: string }[] = [
  { code: "en", native: "English" },
  { code: "hi", native: "हिन्दी" },
  { code: "ta", native: "தமிழ்" },
  { code: "bn", native: "বাংলা" },
  { code: "zh", native: "中文" },
  { code: "ms", native: "Bahasa Melayu" },
  { code: "th", native: "ไทย" },
  { code: "vi", native: "Tiếng Việt" },
  { code: "id", native: "Bahasa Indonesia" },
  { code: "my", native: "မြန်မာ" },
];

type Key =
  | "emgTitle" | "emgDesc" | "emgShare" | "emgLocating"
  | "emgWa" | "emgSms" | "emgCopy" | "emgCopied"
  | "emgNoGps" | "emgRetry" | "emgNoGeo" | "emgDenied" | "emgFixFail"
  | "emgMsg" | "emgNoLoc"
  | "emgDirTitle" | "emgDirDesc"
  | "emgGeneral" | "emgPolice" | "emgAmbulance" | "emgFire"
  | "langLabel" | "langAuto" | "emgYourLocation" | "emgCountry";

const en: Record<Key, string> = {
  emgTitle: "Emergency",
  emgDesc: "Send your location to someone you trust. Nothing is stored.",
  emgShare: "Share my location",
  emgLocating: "Finding you…",
  emgWa: "WhatsApp",
  emgSms: "SMS",
  emgCopy: "Copy link",
  emgCopied: "Copied",
  emgNoGps: "Send without GPS",
  emgRetry: "Try again",
  emgNoGeo: "Your browser can't find your location. You can still send a message.",
  emgDenied: "Location is off. Turn it on in your browser settings, or send without it.",
  emgFixFail: "Couldn't find you. Try again outside, or send without GPS.",
  emgMsg: "I need help.\nI'm a {job} in {city}.\nI'm here: {loc}",
  emgNoLoc: "I don't have GPS. I'm in {city}, please call me.",
  emgDirTitle: "Emergency numbers",
  emgDirDesc: "Tap a number to call.",
  emgYourLocation: "You are here",
  emgCountry: "Country",
  emgGeneral: "General",
  emgPolice: "Police",
  emgAmbulance: "Ambulance",
  emgFire: "Fire",
  langLabel: "Language",
  langAuto: "Picked from your phone",
};

const STRINGS: Record<LangCode, Record<Key, string>> = {
  en,
  hi: {
    emgTitle: "आपातकाल",
    emgDesc: "अपनी लोकेशन किसी भरोसेमंद व्यक्ति को भेजें। कुछ भी सेव नहीं होता।",
    emgShare: "मेरी लोकेशन भेजें",
    emgLocating: "आपको ढूंढ रहे हैं…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "लिंक कॉपी करें",
    emgCopied: "कॉपी हो गया",
    emgNoGps: "बिना GPS भेजें",
    emgRetry: "फिर कोशिश करें",
    emgNoGeo: "आपका ब्राउज़र लोकेशन नहीं ढूंढ सकता। आप फिर भी संदेश भेज सकते हैं।",
    emgDenied: "लोकेशन बंद है। ब्राउज़र सेटिंग में चालू करें, या बिना लोकेशन भेजें।",
    emgFixFail: "आप नहीं मिले। बाहर जाकर फिर कोशिश करें, या बिना GPS भेजें।",
    emgMsg: "मुझे मदद चाहिए।\nमैं {city} में {job} हूँ।\nमैं यहाँ हूँ: {loc}",
    emgNoLoc: "मेरे पास GPS नहीं है। मैं {city} में हूँ, कृपया कॉल करें।",
    emgDirTitle: "आपातकालीन नंबर",
    emgDirDesc: "कॉल करने के लिए नंबर पर टैप करें।",
    emgYourLocation: "आप यहाँ हैं",
    emgCountry: "देश",
    emgGeneral: "सामान्य",
    emgPolice: "पुलिस",
    emgAmbulance: "एम्बुलेंस",
    emgFire: "दमकल",
    langLabel: "भाषा",
    langAuto: "आपके फोन से चुनी गई",
  },
  ta: {
    emgTitle: "அவசரம்",
    emgDesc: "உங்கள் இருப்பிடத்தை நம்பிக்கையான ஒருவருக்கு அனுப்புங்கள். எதுவும் சேமிக்கப்படாது.",
    emgShare: "என் இருப்பிடத்தை அனுப்பு",
    emgLocating: "உங்களைத் தேடுகிறோம்…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "இணைப்பை நகலெடு",
    emgCopied: "நகலெடுக்கப்பட்டது",
    emgNoGps: "GPS இல்லாமல் அனுப்பு",
    emgRetry: "மீண்டும் முயல்",
    emgNoGeo: "உங்கள் உலாவியால் இருப்பிடத்தைக் கண்டறிய முடியாது. செய்தி அனுப்பலாம்.",
    emgDenied: "இருப்பிடம் அணைக்கப்பட்டுள்ளது. உலாவி அமைப்புகளில் இயக்குங்கள், அல்லது இல்லாமல் அனுப்புங்கள்.",
    emgFixFail: "உங்களைக் கண்டறிய முடியவில்லை. வெளியில் மீண்டும் முயலுங்கள், அல்லது GPS இல்லாமல் அனுப்புங்கள்.",
    emgMsg: "எனக்கு உதவி வேண்டும்.\nநான் {city}-இல் {job} ஆக வேலை செய்கிறேன்.\nநான் இங்கே இருக்கிறேன்: {loc}",
    emgNoLoc: "என்னிடம் GPS இல்லை. நான் {city}-இல் இருக்கிறேன், தயவுசெய்து அழைக்கவும்.",
    emgDirTitle: "அவசர எண்கள்",
    emgDirDesc: "அழைக்க எண்ணைத் தட்டுங்கள்.",
    emgYourLocation: "நீங்கள் இங்கே இருக்கிறீர்கள்",
    emgCountry: "நாடு",
    emgGeneral: "பொது",
    emgPolice: "காவல்",
    emgAmbulance: "ஆம்புலன்ஸ்",
    emgFire: "தீயணைப்பு",
    langLabel: "மொழி",
    langAuto: "உங்கள் தொலைபேசியிலிருந்து தேர்ந்தது",
  },
  bn: {
    emgTitle: "জরুরি",
    emgDesc: "আপনার অবস্থান বিশ্বস্ত কাউকে পাঠান। কিছুই সংরক্ষণ করা হয় না।",
    emgShare: "আমার অবস্থান পাঠান",
    emgLocating: "আপনাকে খুঁজছি…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "লিংক কপি করুন",
    emgCopied: "কপি হয়েছে",
    emgNoGps: "GPS ছাড়াই পাঠান",
    emgRetry: "আবার চেষ্টা করুন",
    emgNoGeo: "আপনার ব্রাউজার অবস্থান খুঁজে পাচ্ছে না। তবু বার্তা পাঠাতে পারেন।",
    emgDenied: "অবস্থান বন্ধ আছে। ব্রাউজার সেটিংসে চালু করুন, অথবা ছাড়াই পাঠান।",
    emgFixFail: "আপনাকে পাওয়া যায়নি। বাইরে গিয়ে আবার চেষ্টা করুন, অথবা GPS ছাড়াই পাঠান।",
    emgMsg: "আমার সাহায্য দরকার।\nআমি {city}-তে {job} হিসেবে কাজ করি।\nআমি এখানে আছি: {loc}",
    emgNoLoc: "আমার GPS নেই। আমি {city}-তে আছি, দয়া করে কল করুন।",
    emgDirTitle: "জরুরি নম্বর",
    emgDirDesc: "কল করতে নম্বরে ট্যাপ করুন।",
    emgYourLocation: "আপনি এখানে আছেন",
    emgCountry: "দেশ",
    emgGeneral: "সাধারণ",
    emgPolice: "পুলিশ",
    emgAmbulance: "অ্যাম্বুলেন্স",
    emgFire: "দমকল",
    langLabel: "ভাষা",
    langAuto: "আপনার ফোন থেকে বেছে নেওয়া",
  },
  zh: {
    emgTitle: "紧急情况",
    emgDesc: "把您的位置发给信任的人。不会保存任何信息。",
    emgShare: "发送我的位置",
    emgLocating: "正在找您…",
    emgWa: "WhatsApp",
    emgSms: "短信",
    emgCopy: "复制链接",
    emgCopied: "已复制",
    emgNoGps: "不用 GPS 发送",
    emgRetry: "再试一次",
    emgNoGeo: "您的浏览器找不到您的位置。您仍可以发送消息。",
    emgDenied: "位置已关闭。请在浏览器设置中打开，或不用位置发送。",
    emgFixFail: "找不到您。请到室外再试，或不用 GPS 发送。",
    emgMsg: "我需要帮助。\n我是{job}，在{city}工作。\n我在这里：{loc}",
    emgNoLoc: "我没有 GPS。我在{city}，请给我打电话。",
    emgDirTitle: "紧急电话",
    emgDirDesc: "点号码即可拨打。",
    emgYourLocation: "您在这里",
    emgCountry: "国家",
    emgGeneral: "通用",
    emgPolice: "警察",
    emgAmbulance: "救护车",
    emgFire: "消防",
    langLabel: "语言",
    langAuto: "已根据您的手机选择",
  },
  ms: {
    emgTitle: "Kecemasan",
    emgDesc: "Hantar lokasi anda kepada orang yang anda percaya. Tiada apa disimpan.",
    emgShare: "Hantar lokasi saya",
    emgLocating: "Mencari anda…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "Salin pautan",
    emgCopied: "Disalin",
    emgNoGps: "Hantar tanpa GPS",
    emgRetry: "Cuba lagi",
    emgNoGeo: "Pelayar anda tidak dapat mencari lokasi anda. Anda masih boleh menghantar mesej.",
    emgDenied: "Lokasi dimatikan. Hidupkan dalam tetapan pelayar, atau hantar tanpanya.",
    emgFixFail: "Tidak jumpa anda. Cuba lagi di luar, atau hantar tanpa GPS.",
    emgMsg: "Saya perlukan bantuan.\nSaya {job} di {city}.\nSaya di sini: {loc}",
    emgNoLoc: "Saya tiada GPS. Saya di {city}, sila telefon saya.",
    emgDirTitle: "Nombor kecemasan",
    emgDirDesc: "Ketik nombor untuk menghubungi.",
    emgYourLocation: "Anda di sini",
    emgCountry: "Negara",
    emgGeneral: "Umum",
    emgPolice: "Polis",
    emgAmbulance: "Ambulans",
    emgFire: "Bomba",
    langLabel: "Bahasa",
    langAuto: "Dipilih daripada telefon anda",
  },
  th: {
    emgTitle: "ฉุกเฉิน",
    emgDesc: "ส่งตำแหน่งของคุณให้คนที่คุณไว้ใจ ไม่มีการเก็บข้อมูลใดๆ",
    emgShare: "ส่งตำแหน่งของฉัน",
    emgLocating: "กำลังหาคุณ…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "คัดลอกลิงก์",
    emgCopied: "คัดลอกแล้ว",
    emgNoGps: "ส่งโดยไม่มี GPS",
    emgRetry: "ลองอีกครั้ง",
    emgNoGeo: "เบราว์เซอร์ของคุณหาตำแหน่งไม่ได้ คุณยังส่งข้อความได้",
    emgDenied: "ตำแหน่งถูกปิดอยู่ เปิดในการตั้งค่าเบราว์เซอร์ หรือส่งโดยไม่มีตำแหน่ง",
    emgFixFail: "หาคุณไม่เจอ ลองอีกครั้งข้างนอก หรือส่งโดยไม่มี GPS",
    emgMsg: "ฉันต้องการความช่วยเหลือ\nฉันเป็น{job} ทำงานที่{city}\nฉันอยู่ที่นี่: {loc}",
    emgNoLoc: "ฉันไม่มี GPS ฉันอยู่ที่{city} กรุณาโทรหาฉัน",
    emgDirTitle: "เบอร์ฉุกเฉิน",
    emgDirDesc: "แตะเบอร์เพื่อโทร",
    emgYourLocation: "คุณอยู่ที่นี่",
    emgCountry: "ประเทศ",
    emgGeneral: "ทั่วไป",
    emgPolice: "ตำรวจ",
    emgAmbulance: "รถพยาบาล",
    emgFire: "ดับเพลิง",
    langLabel: "ภาษา",
    langAuto: "เลือกจากโทรศัพท์ของคุณ",
  },
  vi: {
    emgTitle: "Khẩn cấp",
    emgDesc: "Gửi vị trí của bạn cho người bạn tin tưởng. Không lưu trữ gì cả.",
    emgShare: "Gửi vị trí của tôi",
    emgLocating: "Đang tìm bạn…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "Sao chép liên kết",
    emgCopied: "Đã sao chép",
    emgNoGps: "Gửi không cần GPS",
    emgRetry: "Thử lại",
    emgNoGeo: "Trình duyệt không tìm thấy vị trí của bạn. Bạn vẫn gửi tin nhắn được.",
    emgDenied: "Vị trí đang tắt. Hãy bật trong cài đặt trình duyệt, hoặc gửi không cần vị trí.",
    emgFixFail: "Không tìm thấy bạn. Ra ngoài thử lại, hoặc gửi không cần GPS.",
    emgMsg: "Tôi cần giúp đỡ.\nTôi là {job} ở {city}.\nTôi đang ở đây: {loc}",
    emgNoLoc: "Tôi không có GPS. Tôi đang ở {city}, vui lòng gọi cho tôi.",
    emgDirTitle: "Số khẩn cấp",
    emgDirDesc: "Chạm vào số để gọi.",
    emgYourLocation: "Bạn đang ở đây",
    emgCountry: "Quốc gia",
    emgGeneral: "Chung",
    emgPolice: "Cảnh sát",
    emgAmbulance: "Cấp cứu",
    emgFire: "Cứu hỏa",
    langLabel: "Ngôn ngữ",
    langAuto: "Chọn từ điện thoại của bạn",
  },
  id: {
    emgTitle: "Darurat",
    emgDesc: "Kirim lokasi Anda ke orang yang Anda percaya. Tidak ada yang disimpan.",
    emgShare: "Kirim lokasi saya",
    emgLocating: "Mencari Anda…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "Salin tautan",
    emgCopied: "Disalin",
    emgNoGps: "Kirim tanpa GPS",
    emgRetry: "Coba lagi",
    emgNoGeo: "Browser Anda tidak bisa menemukan lokasi Anda. Anda tetap bisa mengirim pesan.",
    emgDenied: "Lokasi mati. Nyalakan di pengaturan browser, atau kirim tanpa lokasi.",
    emgFixFail: "Tidak ketemu. Coba lagi di luar, atau kirim tanpa GPS.",
    emgMsg: "Saya butuh bantuan.\nSaya {job} di {city}.\nSaya di sini: {loc}",
    emgNoLoc: "Saya tidak punya GPS. Saya di {city}, tolong telepon saya.",
    emgDirTitle: "Nomor darurat",
    emgDirDesc: "Ketuk nomor untuk menelepon.",
    emgYourLocation: "Anda di sini",
    emgCountry: "Negara",
    emgGeneral: "Umum",
    emgPolice: "Polisi",
    emgAmbulance: "Ambulans",
    emgFire: "Pemadam kebakaran",
    langLabel: "Bahasa",
    langAuto: "Dipilih dari ponsel Anda",
  },
  my: {
    emgTitle: "အရေးပေါ်",
    emgDesc: "သင့်တည်နေရာကို ယုံကြည်ရတဲ့သူဆီ ပို့ပါ။ ဘာမှ မသိမ်းထားဘူး။",
    emgShare: "ကျွန်တော့်တည်နေရာ ပို့မယ်",
    emgLocating: "သင့်ကို ရှာနေတယ်…",
    emgWa: "WhatsApp",
    emgSms: "SMS",
    emgCopy: "လင့်ခ် ကူးယူမယ်",
    emgCopied: "ကူးယူပြီးပါပြီ",
    emgNoGps: "GPS မပါဘဲ ပို့မယ်",
    emgRetry: "ထပ်စမ်းမယ်",
    emgNoGeo: "သင့်ဘရောက်ဇာက တည်နေရာ ရှာမရဘူး။ စာတော့ ပို့နိုင်သေးတယ်။",
    emgDenied: "တည်နေရာ ပိတ်ထားတယ်။ ဘရောက်ဇာဆက်တင်မှာ ဖွင့်ပါ၊ ဒါမှမဟုတ် မပါဘဲ ပို့ပါ။",
    emgFixFail: "သင့်ကို ရှာမရဘူး။ အပြင်မှာ ထပ်စမ်းပါ၊ ဒါမှမဟုတ် GPS မပါဘဲ ပို့ပါ။",
    emgMsg: "အကူအညီ လိုတယ်။\nကျွန်တော်က {city}မှာ {job} လုပ်နေတာ။\nကျွန်တော် ဒီမှာရှိတယ်: {loc}",
    emgNoLoc: "ကျွန်တော့်မှာ GPS မရှိဘူး။ {city}မှာရှိတယ်၊ ဖုန်းဆက်ပေးပါ။",
    emgDirTitle: "အရေးပေါ်ဖုန်းနံပါတ်များ",
    emgDirDesc: "ခေါ်ချင်ရင် နံပါတ်ကို နှိပ်ပါ။",
    emgYourLocation: "သင် ဒီမှာရှိတယ်",
    emgCountry: "နိုင်ငံ",
    emgGeneral: "အထွေထွေ",
    emgPolice: "ရဲ",
    emgAmbulance: "လူနာတင်ယာဉ်",
    emgFire: "မီးသတ်",
    langLabel: "ဘာသာစကား",
    langAuto: "သင့်ဖုန်းကနေ ရွေးထားတာ",
  },
};

export function tr(lang: LangCode, key: Key): string {
  return STRINGS[lang]?.[key] ?? STRINGS.en[key];
}

/**
 * Description shown INSTEAD of emgDesc when live emergency tracking is on
 * (VITE_TRACK_URL set). emgDesc says "nothing is tracked or stored", which
 * would be false then. Keep "6 hours" in sync with TRACK_TTL_SECONDS.
 */
const TRACK_DESC: Record<LangCode, string> = {
  en: "Send your location to someone you trust. We keep your latest spot for up to 6 hours, then delete it.",
  hi: "अपनी लोकेशन किसी भरोसेमंद व्यक्ति को भेजें। आपकी ताज़ा लोकेशन 6 घंटे तक रहती है, फिर हट जाती है।",
  ta: "உங்கள் இருப்பிடத்தை நம்பிக்கையான ஒருவருக்கு அனுப்புங்கள். உங்கள் சமீபத்திய இடம் 6 மணி நேரம் வரை இருக்கும், பின்னர் நீக்கப்படும்.",
  bn: "আপনার অবস্থান বিশ্বস্ত কাউকে পাঠান। আপনার সর্বশেষ অবস্থান ৬ ঘণ্টা পর্যন্ত থাকে, তারপর মুছে যায়।",
  zh: "把您的位置发给信任的人。我们最多保存您最新位置 6 小时，之后删除。",
  ms: "Hantar lokasi anda kepada orang yang anda percaya. Lokasi terkini anda disimpan sehingga 6 jam, kemudian dipadam.",
  th: "ส่งตำแหน่งของคุณให้คนที่คุณไว้ใจ เราเก็บตำแหน่งล่าสุดของคุณไว้สูงสุด 6 ชั่วโมง แล้วลบออก",
  vi: "Gửi vị trí của bạn cho người bạn tin tưởng. Vị trí mới nhất của bạn được lưu tối đa 6 giờ, sau đó bị xóa.",
  id: "Kirim lokasi Anda ke orang yang Anda percaya. Lokasi terbaru Anda disimpan hingga 6 jam, lalu dihapus.",
  my: "သင့်တည်နေရာကို ယုံကြည်ရတဲ့သူဆီ ပို့ပါ။ သင့်နောက်ဆုံးနေရာကို ၆ နာရီအထိ သိမ်းထားပြီး ဖျက်ပါမယ်။",
};

/** Hint under the collapsed map card. */
const EXPAND_HINT: Record<LangCode, string> = {
  en: "Tap to see map",
  hi: "फैलाने के लिए टैप करें",
  ta: "விரிவாக்க தட்டவும்",
  bn: "বড় করতে ট্যাপ করুন",
  zh: "点击展开",
  ms: "Ketik untuk kembangkan",
  th: "แตะเพื่อขยาย",
  vi: "Chạm để mở rộng",
  id: "Ketuk untuk memperluas",
  my: "ချဲ့ရန် နှိပ်ပါ",
};

export function expandHint(lang: LangCode): string {
  return EXPAND_HINT[lang] ?? EXPAND_HINT.en;
}

export function trackDesc(lang: LangCode): string {
  return TRACK_DESC[lang] ?? TRACK_DESC.en;
}

/** Fill {job} / {city} / {loc} placeholders in a template string. */
export function fill(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

const LANG_KEY = "sola-lang";

export function detectLanguage(): LangCode {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && (LANGS as { code: string }[]).some((l) => l.code === saved))
      return saved as LangCode;
    const nav = (navigator.language || "en").toLowerCase();
    const base = nav.split("-")[0];
    if ((LANGS as { code: string }[]).some((l) => l.code === base))
      return base as LangCode;
  } catch {
    /* storage unavailable — fall through */
  }
  return "en";
}

export function saveLanguage(code: LangCode) {
  try {
    localStorage.setItem(LANG_KEY, code);
  } catch {
    /* ignore */
  }
}

/** True once the user has picked a language (so it is no longer "auto"). */
export function hasSavedLanguage(): boolean {
  try {
    return localStorage.getItem(LANG_KEY) != null;
  } catch {
    return false;
  }
}

/* ---------------- Emergency numbers directory ---------------- */

export type EmgService = "general" | "police" | "ambulance" | "fire";

export interface CountryEmg {
  country: string;
  code: string;
  numbers: { service: EmgService; number: string }[];
}

export const EMERGENCY_NUMBERS: CountryEmg[] = [
  { country: "Singapore", code: "SG", numbers: [
    { service: "police", number: "999" }, { service: "ambulance", number: "995" }, { service: "fire", number: "995" } ] },
  { country: "Malaysia", code: "MY", numbers: [
    { service: "general", number: "999" } ] },
  { country: "Thailand", code: "TH", numbers: [
    { service: "police", number: "191" }, { service: "ambulance", number: "1669" }, { service: "fire", number: "199" } ] },
  { country: "Indonesia", code: "ID", numbers: [
    { service: "general", number: "112" } ] },
  { country: "Vietnam", code: "VN", numbers: [
    { service: "police", number: "113" }, { service: "ambulance", number: "115" }, { service: "fire", number: "114" } ] },
  { country: "Philippines", code: "PH", numbers: [
    { service: "general", number: "911" } ] },
  { country: "India", code: "IN", numbers: [
    { service: "general", number: "112" }, { service: "police", number: "100" },
    { service: "ambulance", number: "108" }, { service: "fire", number: "101" } ] },
  { country: "Bangladesh", code: "BD", numbers: [
    { service: "general", number: "999" } ] },
  { country: "Myanmar", code: "MM", numbers: [
    { service: "police", number: "199" }, { service: "ambulance", number: "192" }, { service: "fire", number: "191" } ] },
  { country: "Sri Lanka", code: "LK", numbers: [
    { service: "police", number: "119" }, { service: "ambulance", number: "1990" } ] },
  { country: "Nepal", code: "NP", numbers: [
    { service: "police", number: "100" }, { service: "ambulance", number: "102" }, { service: "fire", number: "101" } ] },
  { country: "Pakistan", code: "PK", numbers: [
    { service: "police", number: "15" }, { service: "ambulance", number: "1122" }, { service: "fire", number: "16" } ] },
  { country: "China", code: "CN", numbers: [
    { service: "police", number: "110" }, { service: "ambulance", number: "120" }, { service: "fire", number: "119" } ] },
  { country: "Japan", code: "JP", numbers: [
    { service: "police", number: "110" }, { service: "ambulance", number: "119" }, { service: "fire", number: "119" } ] },
  { country: "South Korea", code: "KR", numbers: [
    { service: "police", number: "112" }, { service: "ambulance", number: "119" }, { service: "fire", number: "119" } ] },
  { country: "UAE", code: "AE", numbers: [
    { service: "police", number: "999" }, { service: "ambulance", number: "998" }, { service: "fire", number: "997" } ] },
  { country: "Saudi Arabia", code: "SA", numbers: [
    { service: "general", number: "911" } ] },
  { country: "Qatar", code: "QA", numbers: [
    { service: "general", number: "999" } ] },
  { country: "Australia", code: "AU", numbers: [
    { service: "general", number: "000" } ] },
  { country: "United States", code: "US", numbers: [
    { service: "general", number: "911" } ] },
  { country: "Canada", code: "CA", numbers: [
    { service: "general", number: "911" } ] },
  { country: "United Kingdom", code: "GB", numbers: [
    { service: "general", number: "999" } ] },
  { country: "Germany", code: "DE", numbers: [
    { service: "general", number: "112" } ] },
  { country: "France", code: "FR", numbers: [
    { service: "general", number: "112" }, { service: "ambulance", number: "15" }, { service: "police", number: "17" }, { service: "fire", number: "18" } ] },
  { country: "Spain", code: "ES", numbers: [
    { service: "general", number: "112" } ] },
  { country: "Italy", code: "IT", numbers: [
    { service: "general", number: "112" } ] },
  { country: "Brazil", code: "BR", numbers: [
    { service: "police", number: "190" }, { service: "ambulance", number: "192" }, { service: "fire", number: "193" } ] },
  { country: "South Africa", code: "ZA", numbers: [
    { service: "police", number: "10111" }, { service: "ambulance", number: "10177" } ] },
];

export function serviceLabel(lang: LangCode, s: EmgService): string {
  switch (s) {
    case "general": return tr(lang, "emgGeneral");
    case "police": return tr(lang, "emgPolice");
    case "ambulance": return tr(lang, "emgAmbulance");
    case "fire": return tr(lang, "emgFire");
  }
}
