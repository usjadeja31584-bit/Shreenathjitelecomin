import React from 'react';
import type {VisualVariant} from '../data/showroomData';

interface ProductVisualProps {
  variant: VisualVariant;
  accentFrom: string;
  accentTo: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  variant,
  accentFrom,
  accentTo,
}) => {
  return (
    <div
      className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A101F]"
      style={{
        backgroundImage: `radial-gradient(circle at 22% 18%, ${accentFrom}30 0%, transparent 56%), radial-gradient(circle at 82% 84%, ${accentTo}26 0%, transparent 55%)`,
      }}
    >
      {/* Subtle architectural floor grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248,250,252,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,250,252,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative flex h-full w-full items-center justify-center p-4 transition-transform duration-300 group-hover:scale-[1.03]">
        {variant === 'iphone16' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            <defs>
              <linearGradient id="ip-body" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B352D" />
                <stop offset="50%" stopColor="#1E2433" />
                <stop offset="100%" stopColor="#0E1320" />
              </linearGradient>
              <linearGradient id="ip-rim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {/* Back titanium chassis */}
            <rect x="64" y="12" width="92" height="156" rx="18" fill="url(#ip-body)" stroke="url(#ip-rim)" strokeWidth="1.6" />
            {/* Camera island */}
            <rect x="72" y="20" width="44" height="44" rx="11" fill="#131927" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1" />
            {/* Triple Pro lenses */}
            <circle cx="84" cy="32" r="7.5" fill="#070B13" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="84" cy="32" r="3.2" fill="#06B6D4" fillOpacity="0.65" />
            <circle cx="84" cy="52" r="7.5" fill="#070B13" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="84" cy="52" r="3.2" fill="#F59E0B" fillOpacity="0.7" />
            <circle cx="104" cy="42" r="7.5" fill="#070B13" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="104" cy="42" r="3.2" fill="#38BDF8" fillOpacity="0.65" />
            {/* Flash */}
            <circle cx="104" cy="27" r="2.5" fill="#FDE68A" />
            {/* Subtle reflection sweep */}
            <path d="M122 22 L148 22 L114 156 L92 156 Z" fill="#FFFFFF" fillOpacity="0.04" />
            {/* Second angled front edge */}
            <rect x="34" y="28" width="48" height="132" rx="12" fill="#0B1120" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="38" y="33" width="40" height="122" rx="9" fill="#0F172A" />
            <rect x="49" y="37" width="18" height="4.5" rx="2.2" fill="#020617" />
            <circle cx="58" cy="95" r="22" fill="#F59E0B" fillOpacity="0.22" />
            <circle cx="58" cy="95" r="12" fill="#06B6D4" fillOpacity="0.35" />
          </svg>
        )}

        {variant === 'galaxyS' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            <defs>
              <linearGradient id="gal-screen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>
            {/* Front AMOLED phone */}
            <rect x="48" y="14" width="84" height="152" rx="14" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
            <rect x="52" y="19" width="76" height="142" rx="10" fill="url(#gal-screen)" />
            <circle cx="90" cy="25" r="2.2" fill="#020617" />
            {/* Wave lines on AMOLED */}
            <path d="M54 115 C74 88, 102 128, 126 92" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="2" fill="none" />
            <path d="M54 128 C78 104, 102 142, 126 108" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.6" fill="none" />
            {/* Rear vertical lens stack */}
            <rect x="116" y="24" width="66" height="136" rx="12" fill="#131B2E" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.3" />
            <circle cx="132" cy="40" r="6.5" fill="#050811" stroke="#38BDF8" strokeWidth="1.3" />
            <circle cx="132" cy="58" r="6.5" fill="#050811" stroke="#38BDF8" strokeWidth="1.3" />
            <circle cx="132" cy="76" r="6.5" fill="#050811" stroke="#38BDF8" strokeWidth="1.3" />
            <circle cx="147" cy="49" r="2.2" fill="#FDE68A" />
          </svg>
        )}

        {variant === 'vivoV' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            <defs>
              <linearGradient id="vivo-back" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="60%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#082F49" />
              </linearGradient>
            </defs>
            <rect x="64" y="12" width="92" height="156" rx="17" fill="url(#vivo-back)" stroke="#38BDF8" strokeWidth="1.6" />
            {/* Oval ZEISS camera module */}
            <rect x="78" y="24" width="38" height="62" rx="19" fill="#0A0F1D" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1.3" />
            <circle cx="97" cy="41" r="8.5" fill="#020617" stroke="#93C5FD" strokeWidth="1.3" />
            <circle cx="97" cy="41" r="3.5" fill="#06B6D4" />
            <circle cx="97" cy="64" r="7" fill="#020617" stroke="#93C5FD" strokeWidth="1.2" />
            {/* Signature Aura Light ring */}
            <circle cx="97" cy="79" r="5" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
            <circle cx="97" cy="79" r="10" fill="none" stroke="#F59E0B" strokeOpacity="0.25" strokeWidth="3" />
            <text x="110" y="144" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600" letterSpacing="1.8">
              vivo ZEISS
            </text>
          </svg>
        )}

        {variant === 'oneplusOppo' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            <defs>
              <linearGradient id="op-back" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0B1120" />
              </linearGradient>
            </defs>
            <rect x="64" y="12" width="92" height="156" rx="17" fill="url(#op-back)" stroke="#F59E0B" strokeOpacity="0.75" strokeWidth="1.5" />
            {/* Circular flagship camera ring */}
            <circle cx="95" cy="50" r="24" fill="#090D16" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5" />
            <circle cx="87" cy="43" r="6" fill="#020617" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="103" cy="43" r="6" fill="#020617" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="87" cy="58" r="6" fill="#020617" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="103" cy="58" r="3" fill="#FDE68A" />
            {/* Glowing 5G speed ribbon */}
            <path d="M72 118 Q110 98 148 122" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="2" fill="none" />
            <path d="M72 128 Q110 108 148 132" stroke="#06B6D4" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
          </svg>
        )}

        {variant === 'smartwatch' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            {/* Top & bottom strap */}
            <rect x="86" y="10" width="48" height="36" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1.2" />
            <rect x="86" y="134" width="48" height="36" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1.2" />
            {/* Titanium watch case */}
            <rect x="70" y="38" width="80" height="104" rx="22" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
            {/* Side digital crown */}
            <rect x="150" y="68" width="7" height="20" rx="3" fill="#F59E0B" />
            <rect x="150" y="96" width="5" height="14" rx="2" fill="#64748B" />
            {/* AMOLED watch dial */}
            <rect x="77" y="45" width="66" height="90" rx="16" fill="#050912" />
            <circle cx="110" cy="90" r="24" fill="none" stroke="#06B6D4" strokeWidth="3.5" strokeDasharray="112 40" />
            <circle cx="110" cy="90" r="17" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="76 35" />
            <text x="110" y="94" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700">
              10:09
            </text>
          </svg>
        )}

        {variant === 'earbuds' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            {/* Charging case */}
            <rect x="52" y="54" width="116" height="92" rx="30" fill="#131B2E" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.6" />
            <path d="M52 84 H168" stroke="#334155" strokeWidth="1.6" />
            {/* Left & right earbuds peeking out */}
            <rect x="76" y="32" width="22" height="46" rx="11" fill="#F8FAFC" />
            <circle cx="87" cy="43" r="8" fill="#E2E8F0" />
            <circle cx="87" cy="43" r="3" fill="#0F172A" />
            <rect x="122" y="32" width="22" height="46" rx="11" fill="#F8FAFC" />
            <circle cx="133" cy="43" r="8" fill="#E2E8F0" />
            <circle cx="133" cy="43" r="3" fill="#0F172A" />
            {/* Sound wave rings */}
            <path d="M38 56 Q28 74 38 92" stroke="#06B6D4" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M182 56 Q192 74 182 92" stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="110" cy="112" r="3.5" fill="#10B981" />
          </svg>
        )}

        {variant === 'charger' && (
          <svg viewBox="0 0 220 180" className="h-44 w-full max-w-[210px]" aria-hidden="true">
            {/* GaN Adapter block */}
            <rect x="64" y="36" width="92" height="86" rx="14" fill="#131B2E" stroke="#F59E0B" strokeWidth="1.6" />
            {/* Two Type-C ports */}
            <rect x="86" y="54" width="22" height="8" rx="4" fill="#06B6D4" />
            <rect x="114" y="54" width="22" height="8" rx="4" fill="#F59E0B" />
            {/* Power bolt */}
            <path d="M114 74 L99 94 H110 L106 110 L122 89 H111 Z" fill="#F59E0B" />
            {/* Braided cable curving down */}
            <path d="M110 122 V146 C110 162, 152 162, 152 140 V120" stroke="#06B6D4" strokeWidth="4" fill="none" strokeLinecap="round" />
            <rect x="145" y="106" width="14" height="16" rx="3" fill="#E2E8F0" />
            <text x="110" y="24" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.5">
              80W GaN FAST
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};
