import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { reachYmGoal } from "../utils/analytics";
import { IconContactCard } from "./MedicalIcons";

const VCARD_PATH = "/dentist-olimjon.vcf";

const ANDROID_INSERT_INTENT =
  "intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir/contact;" +
  "S.name=Dentist%20Olimjon;" +
  "S.phone=%2B998940010156;" +
  "S.company=Sevdo%20Denta;" +
  "S.job_title=Stomatolog%20-%20Ortoped;" +
  "S.notes=https%3A%2F%2Fdentist-olimjon.uz%20%7C%20%40httmurzajanov;" +
  "S.browser_fallback_url=https%3A%2F%2Fdentist-olimjon.uz%2Fdentist-olimjon.vcf;end";

const LABELS = {
  uz: {
    default: "Kontaktga saqlash",
    detailed: "«Dentist Olimjon» kontaktini saqlash",
    hints: {
      android:
        "Kontakt oynasi ochilganda «Saqlash»ni bosing (fayl yuklansa, «Ochish» → «Kontaktlar»ni tanlang).",
      desktop:
        "Dentist_Olimjon.vcf yuklandi. Kompyuter telefonga avtomatik yozolmaydi — faylni telefoningizga yuboring yoki saytni telefonda oching.",
      webview:
        "Telegram / Instagram brauzerida saqlanmasa, yuqori o'ng burchakdagi ⋮ tugmasidan «Chrome / Safari-da ochish»ni bosing.",
    },
  },
  ru: {
    default: "Сохранить контакт",
    detailed: "Сохранить контакт «Dentist Olimjon»",
    hints: {
      android:
        "В открывшемся окне нажмите «Сохранить» (если скачался файл, нажмите «Открыть» → «Контакты»).",
      desktop:
        "Файл Dentist_Olimjon.vcf скачан. С компьютера контакт не добавляется в телефон напрямую — отправьте файл на телефон или откройте сайт с мобильного.",
      webview:
        "Если во встроенном браузере Telegram / Instagram не открывается, нажмите ⋮ в углу и выберите «Открыть в Chrome / Safari».",
    },
  },
  en: {
    default: "Save Contact",
    detailed: "Save «Dentist Olimjon» Contact",
    hints: {
      android:
        "Tap «Save» on the Contacts screen (if a file downloads, tap «Open» → «Contacts»).",
      desktop:
        "Dentist_Olimjon.vcf downloaded. A PC browser cannot write to your phone automatically — send the file to your phone or open this page on mobile.",
      webview:
        "If saving is blocked inside Telegram / Instagram, tap ⋮ at the top corner and choose «Open in Chrome / Safari».",
    },
  },
};

const VARIANT_CLASSES = {
  secondary:
    "w-full py-2.5 px-4 rounded-xl bg-[#f2f6fa] hover:bg-[#e4edf5] text-[#132e53] border border-[#d5e0ec] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors",
  card:
    "w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#f2f6fa] text-[#132e53] border border-[#d5e0ec] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors",
  floating:
    "flex items-center gap-2.5 bg-white hover:bg-[#f2f6fa] text-[#132e53] border border-[#d5e0ec] px-4 py-2.5 rounded-xl shadow-md text-xs font-semibold transition-colors max-w-[calc(100vw-3rem)] truncate touch-manipulation",
};

const detectPlatform = () => {
  if (typeof navigator === "undefined") {
    return { isIOS: false, isAndroid: false, isInAppBrowser: false };
  }
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser = /Telegram|Instagram|FBAN|FBAV|FB_IAB|Line|MicroMessenger/i.test(ua);
  return { isIOS, isAndroid, isInAppBrowser };
};

/**
 * Reusable cross-platform contact trigger:
 * - Android Chrome: launches native INSERT contact screen via Intent URI (with .vcf fallback)
 * - iOS Safari: navigates to /dentist-olimjon.vcf directly so native Add to Contacts modal opens
 * - In-app WebViews & Desktop: downloads Dentist_Olimjon.vcf with platform-specific guidance
 */
const SaveContactButton = ({
  variant = "secondary",
  detailed = false,
  showHint = true,
  className = "",
}) => {
  const { lang } = useLanguage();
  const [hintType, setHintType] = useState(null);
  const copy = LABELS[lang] || LABELS.uz;
  const text = detailed ? copy.detailed : copy.default;

  const handleClick = (e) => {
    reachYmGoal("save_contact_click");
    const { isIOS, isAndroid, isInAppBrowser } = detectPlatform();

    if (isInAppBrowser) {
      if (isIOS) {
        e.preventDefault();
        window.location.assign(VCARD_PATH);
      }
      if (showHint) setHintType("webview");
      return;
    }

    if (isIOS) {
      e.preventDefault();
      window.location.assign(VCARD_PATH);
      return;
    }

    if (isAndroid) {
      e.preventDefault();
      window.location.assign(ANDROID_INSERT_INTENT);
      if (showHint) setHintType("android");
      return;
    }

    if (showHint) {
      setHintType("desktop");
    }
  };

  const activeHint = hintType ? copy.hints[hintType] : null;

  return (
    <div className={variant === "floating" ? "" : className}>
      <a
        href={VCARD_PATH}
        download="Dentist_Olimjon.vcf"
        onClick={handleClick}
        className={`${VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary} ${
          variant === "floating" ? className : ""
        }`}
      >
        <IconContactCard className="w-4 h-4 text-[#285983] shrink-0" />
        <span className="truncate">{text}</span>
      </a>
      {showHint && activeHint && (
        <p className="mt-2 text-[11px] leading-snug text-slate-600 text-center">
          {activeHint}
        </p>
      )}
    </div>
  );
};

export default SaveContactButton;
