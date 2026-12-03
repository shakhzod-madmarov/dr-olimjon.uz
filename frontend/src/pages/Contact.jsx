import { Link } from "react-router-dom";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { PAGE_SEO, PAGE_KEYWORDS } from "../constants/seo";
import Seo from "../components/Seo";
import { buildContactPageSchema } from "../utils/structuredData";
import ClinicLocationMap from "../components/ClinicLocationMap";
import SaveContactButton from "../components/SaveContactButton";
import {
  IconPhone,
  IconTelegram,
  IconInstagram,
} from "../components/MedicalIcons";

const Contact = () => {
  const { lang } = useLanguage();
  const to = useLocalizedPath();
  const c = PRIMARY_CLINIC;
  const seo = PAGE_SEO.contact[lang] || PAGE_SEO.contact.uz;

  const breadcrumbs = [
    {
      name: lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa",
      path: "/",
    },
    {
      name: lang === "ru" ? "Контакты" : lang === "en" ? "Contact" : "Aloqa va Manzil",
      path: "/contact",
    },
  ];
  const contactSchema = buildContactPageSchema(lang, breadcrumbs);

  return (
    <div className="py-4 sm:py-8 space-y-10">
      <Seo
        title={seo.title}
        description={seo.description}
        keywords={PAGE_KEYWORDS[lang]}
        schemaJson={contactSchema}
      />

      {/* Semantic Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-semibold text-slate-500 flex items-center gap-2">
        <Link
          to={to("/")}
          className="hover:text-[#132e53] transition-colors"
        >
          {lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa"}
        </Link>
        <span>/</span>
        <span className="text-[#132e53] font-bold" aria-current="page">
          {lang === "ru" ? "Контакты" : lang === "en" ? "Contact" : "Aloqa va Manzil"}
        </span>
      </nav>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#285983]">
          {lang === "uz"
            ? "Andijon · Eski Shahar (Old City) · Sevdo Denta"
            : lang === "ru"
            ? "Андижан · Эски Шахар (Old City) · Sevdo Denta"
            : "Andijan · Old City (Eski Shahar) · Sevdo Denta"}
        </p>
        <h1 className="font-serif-classic text-3xl sm:text-4xl md:text-5xl font-bold text-[#132e53]">
          {lang === "uz"
            ? "Aloqa va Klinika Manzili"
            : lang === "ru"
            ? "Контакты и Адрес Клиники"
            : "Contact & Clinic Location"}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed">
          {lang === "uz"
            ? "Dr. Olimjon Murzajanov bilan telefon, Telegram yoki Instagram orqali to'g'ridan-to'g'ri bog'laning."
            : lang === "ru"
            ? "Свяжитесь с Д-ром Олимжоном Мурзажановым напрямую по телефону, в Telegram или Instagram."
            : "Reach Dr. Olimjon Murzajanov directly by phone, Telegram, or Instagram."}
        </p>
        <p className="text-xs sm:text-sm text-slate-500">
          {lang === "uz"
            ? "Andijon shahri, Asaka, Shahrixon, Xo'jaobod, Oltinko'l, Marhamat va Qo'rg'ontepa tumanlaridan qabul · Bepul avtoturargoh"
            : lang === "ru"
            ? "Приём пациентов из Андижана, Асаки, Шахрихана, Ходжаабада и других районов · Бесплатная парковка"
            : "Welcoming patients across Andijan City & districts (Asaka, Shahrixon, Khojaobod) · Free parking"}
        </p>
      </div>

      {/* Symmetrical 3-Column Direct Contact Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {/* Phone Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col justify-between gap-5 hover:border-[#285983]/50 transition-colors">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz" ? "To'g'ridan-to'g'ri Qo'ng'iroq" : lang === "ru" ? "Прямой Телефон" : "Direct Phone"}
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#f2f6fa] border border-[#d5e0ec] flex items-center justify-center shrink-0">
                <IconPhone className="w-4 h-4 text-[#132e53]" />
              </span>
            </div>
            <div>
              <p className="font-serif-classic text-2xl sm:text-[26px] font-bold text-[#132e53] leading-tight">
                {c.phone}
              </p>
              <p className="text-xs text-slate-600 font-medium mt-1.5">{c.hours[lang]}</p>
            </div>
          </div>
          <div className="space-y-2">
            <a
              href={`tel:${c.phoneRaw}`}
              className="w-full py-3 px-5 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <IconPhone className="w-4 h-4 text-white" />
              <span>{lang === "uz" ? "Qo'ng'iroq" : lang === "ru" ? "Позвонить" : "Call Now"}</span>
            </a>
            <SaveContactButton variant="secondary" />
          </div>
        </div>

        {/* Telegram Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col justify-between gap-5 hover:border-[#285983]/50 transition-colors">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz"
                  ? "Telegram Kanal va Konsultatsiya"
                  : lang === "ru"
                  ? "Telegram и Консультация"
                  : "Telegram & Consultations"}
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#f2f6fa] border border-[#d5e0ec] flex items-center justify-center shrink-0">
                <IconTelegram className="w-4 h-4 text-[#285983]" />
              </span>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold text-[#132e53] leading-tight">
                {c.telegramHandle}
              </p>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {lang === "uz"
                  ? "Rentgen suratini yuborish va tezkor javob olish"
                  : lang === "ru"
                  ? "Отправьте снимок зуба и получите быстрый ответ"
                  : "Send dental X-rays and get quick answers"}
              </p>
            </div>
          </div>
          <a
            href={c.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-5 rounded-xl bg-[#285983] hover:bg-[#132e53] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <IconTelegram className="w-4 h-4 text-white" />
            <span>Telegram</span>
          </a>
        </div>

        {/* Instagram Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col justify-between gap-5 hover:border-[#285983]/50 transition-colors">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz"
                  ? "Instagram Portfolio"
                  : lang === "ru"
                  ? "Портфолио в Instagram"
                  : "Instagram Portfolio"}
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#f2f6fa] border border-[#d5e0ec] flex items-center justify-center shrink-0">
                <IconInstagram className="w-4 h-4 text-[#132e53]" />
              </span>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold text-[#132e53] leading-tight">
                {c.instagramHandle}
              </p>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {lang === "uz"
                  ? "Klinik amaliyot, foydali stomatologik maslahatlar va yangiliklar"
                  : lang === "ru"
                  ? "Клиническая практика, советы стоматолога и новости"
                  : "Clinical cases, oral health guidance & daily updates"}
              </p>
            </div>
          </div>
          <a
            href={c.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-5 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <IconInstagram className="w-4 h-4 text-white" />
            <span>Instagram</span>
          </a>
        </div>
      </div>

      {/* Full Interactive Map */}
      <ClinicLocationMap compact />
    </div>
  );
};

export default Contact;
