import React, {useState} from 'react';
import {Clock, MapPin, MessageCircle, PhoneCall, ShieldCheck, Star} from 'lucide-react';
import {buildWhatsAppUrl, STORE_INFO} from '../data/showroomData';

const HERO_HIGHLIGHTS = [
  {
    title: '0% ડાઉનપેમેન્ટ EMI',
    detail: 'Bajaj · HDB · IDFC · Credit Card',
  },
  {
    title: 'લાઈવ ડેમો ઝોન',
    detail: 'ખરીદતા પહેલા હેન્ડ્સ-ઓન અનુભવ',
  },
  {
    title: '100% ઓરિજિનલ બિલ',
    detail: 'પાક્કું GST બિલ અને ઓફિશિયલ વોરંટી',
  },
  {
    title: 'ફાસ્ટ મોબાઈલ રિપેરિંગ',
    detail: 'ડિસ્પ્લે · બેટરી · સોફ્ટવેર સેમ-ડે લેબ',
  },
];

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const heroWaUrl = buildWhatsAppUrl(
    'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે ગોંડલ શોરૂમ પર ઉપલબ્ધ લેટેસ્ટ સ્માર્ટફોન અને 0% EMI વિશે જાણવું છે.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#090D16] pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      {/* Ambient Deep Cobalt & Champagne Showroom Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#06B6D4]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#F59E0B]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Showroom Headline & Direct Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="hero-down flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#06B6D4] sm:text-sm">
                <span>{STORE_INFO.cornerIdentity}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">Vikramsinhji Complex, Mahadev Bari, Gondal</span>
              </div>

              <h1
                className="hero-down mt-4 font-display text-3xl font-bold leading-[1.2] tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]"
                style={{animationDelay: '70ms', textWrap: 'balance'}}
              >
                ગોંડલનો સૌથી વિશ્વસનીય અને આધુનિક મોબાઈલ શોરૂમ -{' '}
                <span className="text-[#F59E0B]">શ્રીનાથજી ટેલિકોમ</span>
              </h1>

              <p
                className="hero-left mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
                style={{animationDelay: '130ms'}}
              >
                લેટેસ્ટ iPhone, Samsung Galaxy, vivo V-Series અને OnePlus/OPPO સ્માર્ટફોનનો લાઈવ ડેમો,
                0% ડાઉનપેમેન્ટ EMI, બેસ્ટ એક્સચેન્જ વેલ્યુ અને ઓરિજિનલ એસેસરીઝ એક જ વિશ્વસનીય કોર્નર શોરૂમમાં.
              </p>

              {/* Proof & Hours Line (Clean Unboxed Metadata) */}
              <div
                className="hero-left mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-white/10 py-3.5 text-sm text-slate-200"
                style={{animationDelay: '180ms'}}
              >
                <div className="flex items-center gap-1.5 font-semibold tabular-nums">
                  <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                  <span>{STORE_INFO.rating} રેટિંગ</span>
                  <span className="text-slate-400 font-normal">({STORE_INFO.reviewCount} ખુશ ગ્રાહકો)</span>
                </div>
                <span aria-hidden="true" className="hidden text-slate-600 sm:inline">|</span>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Clock className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>સોમ–શનિ: 9 AM – 9 PM · રવિ: 9 AM – 3 PM</span>
                </div>
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div
              className="hero-up mt-7 flex flex-wrap items-center gap-3.5"
              style={{animationDelay: '220ms'}}
            >
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#090D16] whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp પર લાઈવ ભાવ પૂછો</span>
              </a>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#06B6D4]/50 bg-[#131B2E] px-5 py-3 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap transition-colors duration-150 hover:border-[#06B6D4] hover:bg-[#19243D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] sm:text-base"
              >
                <PhoneCall className="h-4 w-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Real Nighttime Showroom Corner Photo */}
          <div className="hero-right lg:col-span-5" style={{animationDelay: '150ms'}}>
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/15 bg-[#131B2E] sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src={STORE_INFO.showroomImage}
                  alt="vivo | Shreenathji Telecom | vivo corner mobile showroom at Vikramsinhji Complex, Mahadev Bari, Gondal"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#131B2E] p-6 text-center">
                  <ShieldCheck className="h-12 w-12 text-[#06B6D4]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-[#F8FAFC]">
                    {STORE_INFO.cornerIdentity}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{STORE_INFO.address}</p>
                </div>
              )}

              {/* Measured dark scrim for high-contrast overlay text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16]/95 via-[#090D16]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-semibold tracking-wide text-[#F59E0B]">
                  {STORE_INFO.cornerIdentity}
                </p>
                <div className="mt-1 flex items-start gap-2 text-sm text-slate-100">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                  <span>{STORE_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Showroom Highlights Strip */}
        <div
          className="hero-up mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          style={{animationDelay: '270ms'}}
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#131B2E] px-5 py-4 transition-colors hover:border-[#06B6D4]/40"
            >
              <p className="font-display text-base font-semibold text-[#F8FAFC]">{item.title}</p>
              <p className="mt-1 text-xs text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
