import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { DOCTOR_INFO, getExperienceText } from "../constants/doctor";
import { fetchDentistAvailability } from "../lib/medinsonBooking";
import {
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
  const [workingHours, setWorkingHours] = useState({ start: "08:00", end: "18:00" });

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
    <footer className="bg-[#0f2442] text-slate-300 border-t border-white/10 mt-16 pt-12 pb-24 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand, Bio & Social Channels (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to={to("/")}
              aria-label="Dr. Olimjon Murzajanov - Bosh sahifa"
              className="inline-block cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#9cb8d4] rounded-lg"
            >
              <Logo className="h-9" inverted={true} />
            </Link>

            <p className="text-sm text-slate-300/85 leading-relaxed max-w-sm">
              {lang === "uz"
                ? `Andijon shahri Eski Shahar (Old City) hududidagi «Sevdo Denta» klinikasida 100% og'riqsiz davolash, zamonaviy ortopediya va implantatsiya. Dr. Olimjon Murzajanov — ${getExperienceText("uz").toLowerCase()} va 1,000+ mamnun bemorlar ishonchi.`
                : lang === "ru"
                ? `Современная стоматология, ортопедия и имплантация без боли в клинике «Sevdo Denta» (Андижан, Эски Шахар). Д-р Олимжон Мурзажанов — ${getExperienceText("ru").toLowerCase()} и более 1 000 довольных пациентов.`
                : `Modern painless dentistry, prosthodontics, and implantology at «Sevdo Denta» Clinic in Andijan Old City. Dr. Olimjon Murzajanov — ${getExperienceText("en")} and 1,000+ satisfied patients.`}
            </p>

            <div className="flex items-center gap-5 pt-1">
              <a
                href={DOCTOR_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                <IconTelegram className="w-4 h-4 text-[#9cb8d4]" />
                <span>Telegram</span>
              </a>
              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                <IconInstagram className="w-4 h-4 text-[#9cb8d4]" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9cb8d4] mb-4">
              {lang === "uz" ? "Sahifalar" : lang === "ru" ? "Навигация" : "Navigation"}
            </p>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Main Dental Services (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9cb8d4] mb-4">
              {lang === "uz" ? "Asosiy Xizmatlar" : lang === "ru" ? "Основные Услуги" : "Core Specialties"}
            </p>
            <ul className="space-y-2.5 text-sm">
              {specialtyLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinic Address, Hours, Phone & Yandex Location (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9cb8d4] mb-4">
              {lang === "uz" ? "Manzil va Aloqa" : lang === "ru" ? "Адрес и Контакты" : "Location & Contact"}
            </p>

            <div className="space-y-3 text-sm text-slate-300/90">
              <p className="flex items-start gap-2.5">
                <IconLocationPin className="w-4 h-4 text-[#9cb8d4] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{PRIMARY_CLINIC.address[lang]}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <IconClock className="w-4 h-4 text-[#9cb8d4] shrink-0" />
                <span>{hoursDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <IconPhone className="w-4 h-4 text-[#9cb8d4] shrink-0" />
                <a
                  href={DOCTOR_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#9cb8d4] transition-colors"
                >
                  {DOCTOR_INFO.phone}
                </a>
              </p>
            </div>

            <div className="pt-4">
              <a
                href={PRIMARY_CLINIC.maps.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-white transition-colors"
              >
                <IconYandex className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === "uz"
                    ? "Yandex Xaritada ko'rish"
                    : lang === "ru"
                    ? "Открыть в Яндекс Картах"
                    : "Open in Yandex Maps"}
                </span>
                <span aria-hidden="true" className="text-slate-400">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (right clearance for fixed FloatingActionHub button) */}
        <div className="pt-6 sm:pr-64 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Dr. Olimjon Murzajanov · «Sevdo Denta».{" "}
            {lang === "uz"
              ? "Barcha huquqlar himoyalangan."
              : lang === "ru"
              ? "Все права защищены."
              : "All rights reserved."}
          </p>
          <div className="flex items-center justify-center sm:justify-end gap-3">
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
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
