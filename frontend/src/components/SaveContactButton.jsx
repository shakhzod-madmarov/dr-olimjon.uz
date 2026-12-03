import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { reachYmGoal } from "../utils/analytics";
import { IconContactCard } from "./MedicalIcons";

const VCARD_PATH = "/dentist-olimjon.vcf";

const LABELS = {
  uz: {
    default: "Kontaktga saqlash",
    detailed: "«Dentist Olimjon» kontaktini saqlash",
    hint: "Yuklangan faylni ochib «Kontaktga qo'shish»ni bosing — qo'ng'iroqlarda «Dentist Olimjon» bo'lib ko'rinadi.",
  },
  ru: {
    default: "Сохранить контакт",
    detailed: "Сохранить контакт «Dentist Olimjon»",
    hint: "Откройте загруженный файл и нажмите «Добавить» — при звонках будет отображаться «Dentist Olimjon».",
  },
  en: {
    default: "Save Contact",
    detailed: "Save «Dentist Olimjon» Contact",
    hint: "Open the downloaded file and tap «Add to Contacts» so calls display «Dentist Olimjon».",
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

const isIOSDevice = () => {
  if (typeof navigator === "undefined") return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
};

/**
 * Reusable one-tap vCard trigger so patients save +998 94 001-01-56 as
 * "Dentist Olimjon" on both iPhone (direct Contact sheet) and Android.
 */
const SaveContactButton = ({
  variant = "secondary",
  detailed = false,
  showHint = true,
  className = "",
}) => {
  const { lang } = useLanguage();
  const [showDownloadHint, setShowDownloadHint] = useState(false);
  const copy = LABELS[lang] || LABELS.uz;
  const text = detailed ? copy.detailed : copy.default;

  const handleClick = (e) => {
    reachYmGoal("save_contact_click");
    if (isIOSDevice()) {
      // Navigate without `download` on iOS Safari so it opens Contacts directly instead of Files.
      e.preventDefault();
      window.location.assign(VCARD_PATH);
      return;
    }
    if (showHint) {
      setShowDownloadHint(true);
    }
  };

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
      {showHint && showDownloadHint && (
        <p className="mt-2 text-[11px] leading-snug text-slate-600 text-center">
          {copy.hint}
        </p>
      )}
    </div>
  );
};

export default SaveContactButton;
