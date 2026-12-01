import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { DOCTOR_INFO, getExperienceBadge, getExperienceText } from "../constants/doctor";
import { fetchDentistAvailability } from "../lib/medinsonBooking";
import { getA11yLabels } from "../constants/a11yLabels";
import {
  IconShieldCheck,
  IconAward,
  IconLocationPin,
  IconClock,
  IconPhone,
  IconTelegram,
  IconInstagram,
  IconYandex,
} from "./MedicalIcons";

const Footer = () => {
  const { lang } = useLanguage();
  const to = useLocalizedPath();
  const a11y = getA11yLabels(lang);
  const [workingHours, setWorkingHours] = useState({ start: "08:00", end: "18:00" });

  const yandexFooterEmbedUrl =
    "https://yandex.uz/map-widget/v1/?ll=72.347208%2C40.785762&pt=72.347208,40.785762,pm2blm&z=16";

  useEffect(() => {
    let active = true;
    fetchDentistAvailability()
      .then((data) => {
        if (active && data?.dentist?.workingHours?.start && data?.dentist?.workingHours?.end) {
          setWorkingHours(data.dentist.workingHours);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const daysLabel =
    lang === "uz"
      ? "Dushanba - Shanba"
      : lang === "ru"
      ? "Понедельник - Суббота"
      : "Monday - Saturday";
  const hoursDisplay = `${workingHours.start} - ${workingHours.end}, ${daysLabel}`;

  const quickLinks = [
    { path: "/", label: { uz: "Bosh Sahifa", ru: "Главная", en: "Home" } },
    { path: "/services", label: { uz: "Stomatologik Xizmatlar", ru: "Стоматологические Услуги", en: "Dental Services" } },
    { path: "/about", label: { uz: "Dr. Olimjon Haqida", ru: "О Докторе Олимжоне", en: "About Dr. Olimjon" } },
    { path: "/booking", label: { uz: "Onlayn Qabulga Yozilish", ru: "Онлайн Запись на Приём", en: "Book Appointment" } },
    { path: "/contact", label: { uz: "Aloqa va Manzil", ru: "Контакты и Адрес", en: "Contact & Location" } },
  ];

  const specialtyLinks = [
    { path: "/services/tish-davolash", label: { uz: "Og'riqsiz Tish Davolash va Plomba", ru: "Лечение Кариеса и Каналов", en: "Painless Caries & Root Canal" } },
    { path: "/services/ortopediya", label: { uz: "Tsirkoniy Karonka va Ortopediya", ru: "Циркониевые Коронки и Протезы", en: "Zirconia Crowns & Prosthetics" } },
    { path: "/services/estetik-stomatologiya", label: { uz: "E-max Vinirlar va Restavratsiya", ru: "Виниры E-max и Реставрация", en: "E-max Veneers & Smile Design" } },
    { path: "/services/implantatsiya", label: { uz: "Tish Implantatsiyasi (Osstem)", ru: "Имплантация Зубов (Osstem)", en: "Dental Implants (Osstem)" } },
    { path: "/services/tish-oqartirish", label: { uz: "Philips ZOOM 4 Oqartirish", ru: "Лазерное Отбеливание ZOOM 4", en: "Philips ZOOM 4 Whitening" } },
    { path: "/services/xirurgiya", label: { uz: "Atravmatik Tish Olish", ru: "Безболезненное Удаление Зубов", en: "Atraumatic Tooth Extraction" } },
    { path: "/services/rentgen-diagnostika", label: { uz: "Raqamli Rentgen Diagnostika", ru: "Цифровая Рентген-Диагностика", en: "Digital X-Ray Diagnostics" } },
  ];

  return (
    <footer className="bg-[#0f2442] text-slate-300 pt-14 pb-24 sm:pb-14 border-t border-[#285983]/30 mt-16">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Brand, Clinical Bio & Direct Channels (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to={to("/")}
              aria-label="Dr. Olimjon Murzajanov - Bosh sahifa"
              className="inline-block cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9cb8d4] rounded-lg"
            >
              <Logo className="h-10" inverted={true} />
            </Link>

            <p className="text-sm text-slate-300/90 leading-relaxed">
              {lang === "uz"
                ? `Andijon shahri Eski Shahar (Old City) hududidagi «Sevdo Denta» klinikasida 100% og'riqsiz davolash, zamonaviy ortopediya va implantatsiya. Dr. Olimjon Murzajanov — ${getExperienceText("uz").toLowerCase()} va 1,000+ mamnun bemorlar ishonchi.`
                : lang === "ru"
                ? `Современная стоматология, ортопедия и имплантация без боли в клинике «Sevdo Denta» (Андижан, Эски Шахар). Д-р Олимжон Мурзажанов — ${getExperienceText("ru").toLowerCase()} и более 1 000 довольных пациентов.`
                : `Modern painless dentistry, prosthodontics, and implantology at «Sevdo Denta» Clinic in Andijan Old City. Dr. Olimjon Murzajanov — ${getExperienceText("en")} and 1,000+ satisfied patients.`}
            </p>

            <div className="flex flex-wrap gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-md bg-white/10 text-white border border-white/15">
                <IconShieldCheck className="w-3.5 h-3.5 text-[#9cb8d4]" />
                <span>
                  {lang === "uz" ? "100% Steril va Og'riqsiz" : lang === "ru" ? "100% Стерильно и Без Боли" : "100% Sterile & Painless"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-md bg-[#285983]/40 text-white border border-[#285983]/60">
                <IconAward className="w-3.5 h-3.5 text-[#9cb8d4]" />
                <span>{getExperienceBadge(lang)}</span>
              </span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={DOCTOR_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#285983] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconTelegram className="w-3.5 h-3.5 text-white" />
                <span>Telegram</span>
              </a>
              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#285983] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconInstagram className="w-3.5 h-3.5 text-white" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9cb8d4]">
              {lang === "uz" ? "Sahifalar" : lang === "ru" ? "Навигация" : "Navigation"}
            </p>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Main Dental Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9cb8d4]">
              {lang === "uz" ? "Asosiy Xizmatlar" : lang === "ru" ? "Основные Услуги" : "Core Specialties"}
            </p>
            <ul className="space-y-2 text-sm">
              {specialtyLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinic Info + Interactive Yandex Location (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9cb8d4]">
              {lang === "uz" ? "Manzil va Yandex Xarita" : lang === "ru" ? "Адрес и Яндекс Карта" : "Clinic & Yandex Location"}
            </p>

            <div className="space-y-2 text-xs sm:text-sm text-slate-200/90">
              <p className="flex items-start gap-2">
                <IconLocationPin className="w-4 h-4 text-[#9cb8d4] shrink-0 mt-0.5" />
                <span className="leading-snug">{PRIMARY_CLINIC.address[lang]}</span>
              </p>
              <p className="flex items-center gap-2">
                <IconClock className="w-4 h-4 text-[#9cb8d4] shrink-0" />
                <span>{hoursDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <IconPhone className="w-4 h-4 text-[#9cb8d4] shrink-0" />
                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="text-white font-bold hover:text-[#9cb8d4] transition-colors"
                >
                  {DOCTOR_INFO.phone}
                </a>
              </p>
            </div>

            {/* Compact Interactive Yandex Maps Embed */}
            <div className="rounded-xl overflow-hidden border border-white/15 bg-slate-900/50 shadow-inner">
              <iframe
                title={a11y.mapIframe}
                src={yandexFooterEmbedUrl}
                width="100%"
                height="136"
                className="w-full h-[136px] border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={PRIMARY_CLINIC.maps.yandex}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#132e53] hover:bg-[#eef3f8] text-xs font-bold transition-colors shadow-xs"
            >
              <IconYandex className="w-4 h-4 shrink-0" />
              <span>
                {lang === "uz"
                  ? "Yandex Xaritada Ochish ↗"
                  : lang === "ru"
                  ? "Открыть в Яндекс Картах ↗"
                  : "Open in Yandex Maps ↗"}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar (with right clearance for fixed FloatingActionHub button) */}
        <div className="pt-6 sm:pr-56 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Dr. Olimjon Murzajanov (dentist-olimjon.uz).{" "}
            {lang === "uz"
              ? "Barcha huquqlar himoyalangan."
              : lang === "ru"
              ? "Все права защищены."
              : "All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-xs text-slate-400">
            <a
              href="/sitemap.xml"
              className="hover:text-white transition-colors"
              title="XML Sitemap"
            >
              {lang === "uz" ? "Sayt xaritasi" : lang === "ru" ? "Карта сайта" : "Sitemap"}
            </a>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <a
              href="/llms.txt"
              className="hover:text-white transition-colors"
              title="AI & LLM Knowledge Base"
            >
              AI Knowledge
            </a>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">«Sevdo Denta»</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
