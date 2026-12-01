import { Link } from "react-router-dom";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { DOCTOR_INFO, getServicesTag } from "../constants/doctor";
import { PAGE_SEO, PAGE_KEYWORDS } from "../constants/seo";
import { SERVICES_CATALOG } from "../constants/servicesCatalog";
import Seo from "../components/Seo";
import { buildServicesCatalogSchema } from "../utils/structuredData";
import PatientCareGuides from "../components/PatientCareGuides";
import {
  IconCheckCircle,
  IconClock,
  IconShieldCheck,
  IconPhone,
} from "../components/MedicalIcons";


const Services = () => {
  const { lang } = useLanguage();
  const to = useLocalizedPath();
  const seo = PAGE_SEO.services[lang] || PAGE_SEO.services.uz;

  const breadcrumbs = [
    {
      name: lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa",
      path: "/",
    },
    {
      name: lang === "ru" ? "Услуги" : lang === "en" ? "Services" : "Xizmatlar",
      path: "/services",
    },
  ];
  const catalogSchema = buildServicesCatalogSchema(SERVICES_CATALOG, lang, breadcrumbs);

  return (
    <div className="py-6 sm:py-10 space-y-10">
      <Seo
        title={seo.title}
        description={seo.description}
        keywords={PAGE_KEYWORDS[lang]}
        schemaJson={catalogSchema}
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
          {lang === "ru" ? "Услуги" : lang === "en" ? "Services" : "Xizmatlar"}
        </span>
      </nav>

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#132e53]/5 text-[#132e53] border border-[#132e53]/15">
          <IconShieldCheck className="w-4 h-4 text-[#285983]" />
          <span>{getServicesTag(lang)}</span>
        </span>
        <h1 className="font-serif-classic text-3xl sm:text-5xl font-bold text-[#132e53] tracking-tight">
          {lang === "uz"
            ? "Stomatologik Xizmatlar Katalogi"
            : lang === "ru"
            ? "Каталог Стоматологических Услуг"
            : "Dental Services & Specialties"}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {lang === "uz"
            ? "Dr. Olimjon Murzajanov tomonidan Germaniya, Yaponiya va Janubiy Koreya texnologiyalari asosida 100% og'riqsiz va kafolatli muolajalar."
            : lang === "ru"
            ? "Все виды современного безболезненного лечения, протезирования и эстетической стоматологии у Д-ра Олимжона Мурзажанова."
            : "All procedures performed by Dr. Olimjon Murzajanov using certified German, Japanese, and South Korean dental materials."}
        </p>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SERVICES_CATALOG.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl sm:rounded-3xl border border-[#d5e0ec] shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Service Photo Banner */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title[lang]}
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3 sm:px-3.5 py-1 rounded-full bg-white/95 text-[#132e53] shadow-xs">
                    {service.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-white bg-slate-950/75 backdrop-blur-xs px-2.5 sm:px-3 py-1 rounded-full border border-white/20">
                    <IconClock className="w-3.5 h-3.5 text-[#9cb8d4]" />
                    <span>{service.duration[lang]}</span>
                  </span>
                </div>
                <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 flex items-center gap-2.5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white text-[#132e53] shadow-md flex items-center justify-center">
                    {service.icon}
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-emerald-300 bg-slate-950/70 px-2.5 sm:px-3 py-1 rounded-full border border-emerald-400/30">
                    {service.warranty[lang]}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6 lg:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-[#132e53]">
                  {service.title[lang]}
                </h2>

                <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {service.shortDesc[lang]}
                </p>

                <ul className="mt-4 sm:mt-5 space-y-2.5">
                  {service.highlights[lang].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                      <IconCheckCircle className="w-4 h-4 text-[#285983] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 pt-3 sm:pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <Link
                to={to(`/services/${service.id}`)}
                className="text-xs sm:text-sm font-bold text-[#285983] hover:text-[#132e53] hover:underline"
              >
                {lang === "uz"
                  ? "Batafsil ma'lumot →"
                  : lang === "ru"
                  ? "Подробно об услуге →"
                  : "Read full procedure guide →"}
              </Link>

              <Link
                to={`${to("/booking")}?service=${service.id}`}
                className="px-5 py-2.5 rounded-xl bg-[#132e53] hover:bg-[#285983] text-white text-xs font-semibold shadow-xs transition-colors inline-block text-center w-full sm:w-auto"
              >
                {lang === "uz"
                  ? "Qabulga Yozilish"
                  : lang === "ru"
                  ? "Записаться"
                  : "Book Visit"}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Certified Dental Materials Matrix (Direct Links to Booking — Zero Form Clutter) */}
      <section className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#d5e0ec] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#e2eaf2] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#285983]">
              {lang === "uz" ? "Sertifikatlangan Materiallar Standarti" : lang === "ru" ? "Стандарты Материалов" : "Certified Material Standards"}
            </p>
            <h2 className="font-serif-classic text-xl sm:text-2xl font-bold text-[#132e53]">
              {lang === "uz"
                ? "Plomba, Karonka va Implant Materiallari"
                : lang === "ru"
                ? "Оригинальные Пломбы, Коронки и Импланты"
                : "Original Filling, Crown & Implant Systems"}
            </h2>
          </div>
          <Link
            to={to("/booking")}
            className="text-xs sm:text-sm font-bold text-[#285983] hover:text-[#132e53] hover:underline shrink-0"
          >
            {lang === "uz" ? "Onlayn vaqt tanlash →" : lang === "ru" ? "Выбрать время приёма →" : "Book a visit →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#d5e0ec] flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz" ? "Terapevtik Plombalar" : lang === "ru" ? "Фотополимерные Пломбы" : "Nano-Composite Fillings"}
              </span>
              <h3 className="text-base font-bold text-[#132e53]">
                {lang === "uz"
                  ? "Germaniya, Yaponiya, Koreya, Rossiya"
                  : lang === "ru"
                  ? "Германия, Япония, Корея, Россия"
                  : "Germany, Japan, Korea & Russia"}
              </h3>
              <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
                <li>• <strong>3M™ Filtek & Charisma</strong> ({lang === "uz" ? "Germaniya" : lang === "ru" ? "Германия" : "Germany"})</li>
                <li>• <strong>Estelite & GC Gradia</strong> ({lang === "uz" ? "Yaponiya" : lang === "ru" ? "Япония" : "Japan"})</li>
                <li>• <strong>DenFil & DiaDent</strong> ({lang === "uz" ? "Janubiy Koreya" : lang === "ru" ? "Южная Корея" : "South Korea"})</li>
                <li>• <strong>VladMiVa Estelight</strong> ({lang === "uz" ? "Rossiya" : lang === "ru" ? "Россия" : "Russia"})</li>
              </ul>
            </div>
            <Link
              to={`${to("/booking")}?service=tish-davolash`}
              className="text-xs font-bold text-[#132e53] hover:text-[#285983] pt-2 border-t border-[#e2eaf2] inline-block"
            >
              {lang === "uz" ? "Plomba / davolashga yozilish →" : lang === "ru" ? "Записаться на лечение →" : "Book cavity / pain care →"}
            </Link>
          </div>

          <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#d5e0ec] flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz" ? "Ortopedik Karonkalar & Vinirlar" : lang === "ru" ? "Коронки и Виниры" : "Crowns & Veneers"}
              </span>
              <h3 className="text-base font-bold text-[#132e53]">
                {lang === "uz"
                  ? "Germaniya, Avstraliya, Xitoy, E-max"
                  : lang === "ru"
                  ? "Германия, Австралия, Китай, E-max"
                  : "Germany, Australia, China & E-max"}
              </h3>
              <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
                <li>• <strong>Monolit Tsirkoniy CAD/CAM</strong> ({lang === "uz" ? "Germaniya" : lang === "ru" ? "Германия" : "Germany"})</li>
                <li>• <strong>Premium Keramika / Tsirkon</strong> ({lang === "uz" ? "Avstraliya" : lang === "ru" ? "Австралия" : "Australia"})</li>
                <li>• <strong>Ivoclar Vivadent E-max</strong> ({lang === "uz" ? "Shveysariya" : lang === "ru" ? "Швейцария" : "Switzerland"})</li>
                <li>• <strong>Hamyonbop Tsirkoniy</strong> ({lang === "uz" ? "Xitoy" : lang === "ru" ? "Китай" : "China"})</li>
              </ul>
            </div>
            <Link
              to={`${to("/booking")}?service=ortopediya`}
              className="text-xs font-bold text-[#132e53] hover:text-[#285983] pt-2 border-t border-[#e2eaf2] inline-block"
            >
              {lang === "uz" ? "Tish qo'yishga yozilish →" : lang === "ru" ? "Записаться на коронки →" : "Book crowns / prosthetics →"}
            </Link>
          </div>

          <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#d5e0ec] flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#285983]">
                {lang === "uz" ? "Implantatsiya & Oqartirish" : lang === "ru" ? "Импланты и Отбеливание" : "Implants & Whitening"}
              </span>
              <h3 className="text-base font-bold text-[#132e53]">
                {lang === "uz"
                  ? "Osstem, Straumann, ZOOM 4, AirFlow"
                  : lang === "ru"
                  ? "Osstem, Straumann, ZOOM 4, AirFlow"
                  : "Osstem, Straumann, ZOOM 4 & AirFlow"}
              </h3>
              <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
                <li>• <strong>Osstem Implant AIC</strong> ({lang === "uz" ? "Janubiy Koreya" : lang === "ru" ? "Южная Корея" : "South Korea"})</li>
                <li>• <strong>Straumann Premium</strong> ({lang === "uz" ? "Shveysariya" : lang === "ru" ? "Швейцария" : "Switzerland"})</li>
                <li>• <strong>Philips ZOOM 4 WhiteSpeed</strong> ({lang === "uz" ? "AQSH" : lang === "ru" ? "США" : "USA"})</li>
                <li>• <strong>AirFlow + Ultratovush</strong> ({lang === "uz" ? "Shveysariya" : lang === "ru" ? "Швейцария" : "Switzerland"})</li>
              </ul>
            </div>
            <Link
              to={`${to("/booking")}?service=implantatsiya`}
              className="text-xs font-bold text-[#132e53] hover:text-[#285983] pt-2 border-t border-[#e2eaf2] inline-block"
            >
              {lang === "uz" ? "Implant konsultatsiyasiga yozilish →" : lang === "ru" ? "Записаться на имплантацию →" : "Book implant consult →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Post-Treatment Care Instructions */}
      <PatientCareGuides />

      {/* Local Patient Search Intent & Service Areas Directory */}
      <section className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#d5e0ec] shadow-xs space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#285983]">
            {lang === "uz" ? "Andijon va Farg'ona Vodiysi Bo'ylab" : lang === "ru" ? "География Приёма" : "Local Dental Care Coverage"}
          </p>
          <h2 className="font-serif-classic text-xl sm:text-2xl font-bold text-[#132e53]">
            {lang === "uz"
              ? "Barcha Tish Muammolari Uchun Bitta Markaz — Eski Shahar, «Sevdo Denta»"
              : lang === "ru"
              ? "Полный Спектр Стоматологии в Андижане — Эски Шахар, «Sevdo Denta»"
              : "Comprehensive Care in Old City Andijan — «Sevdo Denta»"}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {lang === "uz"
            ? "Dr. Olimjon Murzajanov qabulida Andijon shahri (Eski Shahar, Abdurauf Fitrat ko'chasi 243A), Asaka, Shahrixon, Xo'jaobod, Oltinko'l, Marhamat, Qo'rg'ontepa va Buloqboshi aholisiga tish qo'yish (tsirkoniy karonka), tish implanti (Osstem, Straumann), og'riqsiz tish davolash (karies, kechki tish og'rig'i), aql tishini olish, E-max vinirlar, breket/elayner diagnostikasi hamda Philips ZOOM 4 oqartirish xizmatlari navbatsiz va rasmiy kafolat bilan ko'rsatiladi."
            : lang === "ru"
            ? "В клинике Д-ра Олимжона Мурзажанова принимают пациентов из Андижана (Эски Шахар, ул. Абдурауфа Фитрата 243А), Асаки, Шахрихана, Ходжаабада, Алтынкульского, Мархаматского и Кургантепинского районов: имплантация Osstem/Straumann, циркониевые коронки, лечение острой боли, виниры E-max, удаление зубов мудрости и отбеливание ZOOM 4 по записи без очередей."
            : "Serving patients from Andijan City (243A Abdurauf Fitrat St, Old City), Asaka, Shahrixon, Khojaobod, Oltinkol, Marhamat, Kurgantepa, and the Fergana Valley with guaranteed zero-wait dental implants, zirconia crowns, painless root canals, wisdom tooth surgery, E-max veneers, and ZOOM 4 whitening."}
        </p>
      </section>

      {/* Bottom Consultation Card */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#132e53] text-white p-5 sm:p-8 lg:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="font-serif-classic text-xl sm:text-2xl lg:text-3xl font-bold">
            {lang === "uz"
              ? "Qaysi muolaja sizga mos kelishini bilmayapsizmi?"
              : lang === "ru"
              ? "Не знаете, какая процедура подойдёт именно вам?"
              : "Not sure which dental treatment is right for you?"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-200">
            {lang === "uz"
              ? "Dastlabki ko'rik va diagnostikaga yoziling — Dr. Olimjon Murzajanov siz uchun aniq davolash rejasini tuzib beradi."
              : lang === "ru"
              ? "Запишитесь на первичный осмотр — Д-р Олимжон Мурзажанов составит индивидуальный план лечения."
              : "Book an initial consultation — Dr. Olimjon Murzajanov will create a personalized treatment plan for your smile."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
          <Link
            to={to("/booking")}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white text-[#132e53] hover:bg-[#f2f6fa] font-bold text-xs sm:text-sm shadow-sm transition-colors text-center inline-block"
          >
            {lang === "uz" ? "Konsultatsiyaga Yozilish →" : lang === "ru" ? "Записаться на Осмотр →" : "Book Consultation →"}
          </Link>
          <a
            href={DOCTOR_INFO.phoneHref}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <IconPhone className="w-4 h-4 text-[#9cb8d4]" />
            <span>{DOCTOR_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
