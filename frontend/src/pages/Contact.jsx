import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { PAGE_SEO, PAGE_KEYWORDS } from "../constants/seo";
import Seo from "../components/Seo";
import { buildContactPageSchema } from "../utils/structuredData";
import ClinicLocationMap from "../components/ClinicLocationMap";
import {
  IconPhone,
  IconTelegram,
  IconInstagram,
  IconClock,
  IconLocationPin,
  IconYandex,
  IconGoogle,
  IconShieldCheck,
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
      <div className="text-center max-w-3xl mx-auto space-y-2">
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
            ? "Dr. Olimjon Murzajanov qabuliga telefon, Telegram, Instagram yoki onlayn qabul sahifasi orqali navbatsiz yozilishingiz mumkin."
            : lang === "ru"
            ? "Свяжитесь с Д-ром Олимжоном Мурзажановым по телефону, в Telegram, Instagram или выберите удобное время на странице записи."
            : "Reach Dr. Olimjon Murzajanov by phone, Telegram, Instagram, or book your visit online."}
        </p>
      </div>

      {/* Contact Channels + Clinic Location & Booking CTA Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Contact Channels (6 cols) */}
        <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
          {/* Phone Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz" ? "To'g'ridan-to'g'ri Qo'ng'iroq" : lang === "ru" ? "Прямой Телефон" : "Direct Phone"}
              </span>
              <p className="font-serif-classic text-xl sm:text-2xl md:text-3xl font-bold text-[#132e53]">
                {c.phone}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">{c.hours[lang]}</p>
            </div>
            <a
              href={`tel:${c.phoneRaw}`}
              className="px-5 py-3 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto"
            >
              <IconPhone className="w-4 h-4 text-white" />
              <span>
                {lang === "uz" ? "Qo'ng'iroq" : lang === "ru" ? "Позвонить" : "Call Now"}
              </span>
            </a>
          </div>

          {/* Telegram Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz"
                  ? "Telegram Kanal va Konsultatsiya"
                  : lang === "ru"
                  ? "Telegram-канал и консультация"
                  : "Telegram Channel & Inquiries"}
              </span>
              <p className="text-base sm:text-lg md:text-xl font-bold text-[#132e53]">
                {c.telegramHandle}
              </p>
              <p className="text-xs text-slate-500">
                {lang === "uz"
                  ? "Rentgen suratini yuborish va tezkor javob olish"
                  : lang === "ru"
                  ? "Отправьте снимок зуба и получите быстрый ответ"
                  : "Send dental X-rays and get quick answers"}
              </p>
            </div>
            <a
              href={c.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#285983] hover:bg-[#132e53] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto"
            >
              <IconTelegram className="w-4 h-4 text-white" />
              <span>Telegram</span>
            </a>
          </div>

          {/* Instagram Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#d5e0ec] shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz"
                  ? "Instagram Portfolio"
                  : lang === "ru"
                  ? "Портфолио в Instagram"
                  : "Instagram Portfolio"}
              </span>
              <p className="text-base sm:text-lg md:text-xl font-bold text-[#132e53]">
                {c.instagramHandle}
              </p>
              <p className="text-xs text-slate-500">
                {lang === "uz"
                  ? "Klinik amaliyot, foydali stomatologik maslahatlar va yangiliklar"
                  : lang === "ru"
                  ? "Клиническая практика, советы стоматолога и новости"
                  : "Clinical cases, oral health guidance & daily updates"}
              </p>
            </div>
            <a
              href={c.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto"
            >
              <IconInstagram className="w-4 h-4 text-white" />
              <span>Instagram</span>
            </a>
          </div>

          {/* Address & Navigator Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#d5e0ec] shadow-luxury space-y-3.5 sm:space-y-4">
            <div className="flex items-start gap-3">
              <IconLocationPin className="w-5 h-5 text-[#132e53] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-bold text-[#132e53]">
                  {c.name[lang]}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{c.address[lang]}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <IconClock className="w-4 h-4 text-[#285983] shrink-0" />
              <span className="font-semibold">{c.hours[lang]}</span>
              <span>·</span>
              <span>{c.sundayNote[lang]}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              <a
                href={c.maps.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <IconYandex className="w-4 h-4" />
                <span>Yandex Maps</span>
              </a>
              <a
                href={c.maps.google}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#f2f6fa] hover:bg-[#e4edf5] text-[#132e53] border border-[#d5e0ec] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <IconGoogle className="w-4 h-4" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Treatment Operatory & Direct Booking Redirect (6 cols) */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5">
          {/* Real Treatment Room Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#d5e0ec] shadow-luxury overflow-hidden space-y-3">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={assets.clinic_working_room_wide}
                alt="Dr. Olimjon Murzajanov stomatologiya xonasi"
                width={800}
                height={450}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                {lang === "uz" ? "Qabul Xonasi" : lang === "ru" ? "Лечебный Кабинет" : "Treatment Operatory"}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {lang === "uz"
                ? "Sevdo Denta klinikasining zamonaviy, steril va qulay xonasida 100% og'riqsiz davolanish. Andijon shahri va tumanlardan (Asaka, Shahrixon, Xo'jaobod, Oltinko'l, Marhamat, Qo'rg'ontepa) keluvchi bemorlar qulay avtoturargohdan foydalanishlari mumkin."
                : lang === "ru"
                ? "Современный, комфортный и полностью стерильный кабинет в клинике Sevdo Denta (Эски Шахар). Удобная парковка для пациентов из Андижана и всех районов области."
                : "Modern, sterile, and comfortable dental operatory at Sevdo Denta clinic in Old City Andijan with free parking."}
            </p>
          </div>

          {/* Direct Booking Redirect Card */}
          <div className="rounded-2xl bg-[#132e53] text-white p-5 sm:p-7 border border-[#285983]/40 shadow-luxury space-y-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9cb8d4]">
                <IconShieldCheck className="w-4 h-4 text-[#9cb8d4]" />
                <span>
                  {lang === "uz"
                    ? "Onlayn Qabul · FuTib Stomatolog"
                    : lang === "ru"
                    ? "Онлайн Запись · FuTib Stomatolog"
                    : "Online Booking · FuTib Stomatolog"}
                </span>
              </span>
              <h2 className="font-serif-classic text-xl sm:text-2xl font-bold text-white">
                {lang === "uz"
                  ? "Bo'sh Kun va Qabul Vaqtini Tanlang"
                  : lang === "ru"
                  ? "Выберите Удобную Дату и Время Приёма"
                  : "Pick Your Preferred Date & Time"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {lang === "uz"
                  ? "Navbat kutmasdan Dr. Olimjon Murzajanov qabuliga to'g'ridan-to'g'ri yoziling — kun va soatni tanlaganingizdan so'ng Telegram eslatma ham faollashadi."
                  : lang === "ru"
                  ? "Запишитесь без очередей напрямую в календарь Д-ра Олимжона Мурзажанова — с мгновенным подтверждением и напоминанием в Telegram."
                  : "Reserve an exact 30-minute time slot directly in Dr. Olimjon Murzajanov's FuTib schedule with instant Telegram reminder support."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Link
                to={to("/booking")}
                className="flex-1 py-3.5 px-5 rounded-xl bg-white text-[#132e53] hover:bg-[#f2f6fa] font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 text-center"
              >
                <span>
                  {lang === "uz"
                    ? "Qabulga Yozilishga O'tish →"
                    : lang === "ru"
                    ? "Перейти к Записи на Приём →"
                    : "Go to Appointment Booking →"}
                </span>
              </Link>
              <a
                href={`tel:${c.phoneRaw}`}
                className="py-3.5 px-5 rounded-xl bg-[#285983] hover:bg-[#326c9c] text-white font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
              >
                <IconPhone className="w-4 h-4 text-white" />
                <span>{c.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full Interactive Map */}
      <ClinicLocationMap compact />
    </div>
  );
};

export default Contact;
