import React, {useState} from 'react';
import {
  BadgeCheck,
  Calculator,
  CreditCard,
  Headphones,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/showroomData';

const EMI_PARTNERS = ['Bajaj Finserv', 'HDB Financial', 'IDFC First Bank', 'Major Credit Cards'];

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    metric: '100%',
    title: 'ઓરિજિનલ GST બિલ',
    detail: 'દરેક સ્માર્ટફોન અને એસેસરીઝ પર પાક્કું ઓફિશિયલ બિલ',
  },
  {
    icon: BadgeCheck,
    metric: '1 Year+',
    title: 'જેન્યુઈન બ્રાન્ડ વોરંટી',
    detail: 'Apple, Samsung, vivo, OnePlus ઓથોરાઈઝ્ડ વોરંટી',
  },
  {
    icon: Users,
    metric: '160+',
    title: 'ખુશ ગ્રાહકોનો વિશ્વાસ',
    detail: 'ગોંડલ અને આસપાસના વિસ્તારમાં 5.0★ ગૂગલ રેટિંગ',
  },
];

export const ServicesTrustSection: React.FC = () => {
  const [phoneBudget, setPhoneBudget] = useState(35000);
  const [tenureMonths, setTenureMonths] = useState<6 | 9 | 12>(9);

  const monthlyEmi = Math.round(phoneBudget / tenureMonths);

  const emiInquiryUrl = buildWhatsAppUrl(
    `નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે ₹${phoneBudget.toLocaleString('en-IN')} બજેટમાં ${tenureMonths} મહિનાના 0% EMI પ્લાન (અંદાજે ₹${monthlyEmi.toLocaleString('en-IN')}/માસ) વિશે પૂછપરછ કરવી છે.`
  );

  return (
    <section id="services" className="border-b border-white/10 bg-[#0F172A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal reveal-down max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#06B6D4] sm:text-sm">
            સરળ EMI · એક્સચેન્જ · ઓરિજિનલ એસેસરીઝ · રિપેરિંગ
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            દરેક જરૂરિયાત માટે સંપૂર્ણ મોબાઈલ સોલ્યુશન
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Marquee Card: 0% Downpayment & Easy EMI + Instant Calculator */}
          <div className="reveal reveal-left rounded-2xl border border-white/10 bg-[#131B2E] p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#F59E0B]">01. ઝીરો ડાઉનપેમેન્ટ EMI ડેસ્ક</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  0% ડાઉનપેમેન્ટ & સરળ હપ્તા સુવિધા
                </h3>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              કોઈપણ મોટા ડાઉનપેમેન્ટ વગર માત્ર 10 મિનિટમાં ફાઈનાન્સ મંજૂરી. આધાર અને પાન કાર્ડ પર તરત જ તમારો મનપસંદ 5G ફોન ઘરે લઈ જાઓ.
            </p>

            {/* Partner Names (Unboxed text separated by dot) */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#06B6D4]">
              {EMI_PARTNERS.map((partner, idx) => (
                <React.Fragment key={partner}>
                  <span>{partner}</span>
                  {idx < EMI_PARTNERS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Interactive Quick EMI Estimator */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#090D16] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <Calculator className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>ઝડપી 0% EMI અંદાજ</span>
                </span>
                <span className="font-display text-base font-bold text-[#F59E0B] tabular-nums">
                  ફોન કિંમત: ₹{phoneBudget.toLocaleString('en-IN')}
                </span>
              </div>

              <label htmlFor="emi-budget-range" className="sr-only">
                Select smartphone budget for EMI calculation
              </label>
              <input
                id="emi-budget-range"
                type="range"
                min={15000}
                max={150000}
                step={5000}
                value={phoneBudget}
                onChange={(e) => setPhoneBudget(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#131B2E] accent-[#F59E0B]"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {([6, 9, 12] as const).map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setTenureMonths(months)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                        tenureMonths === months
                          ? 'bg-[#06B6D4] text-[#090D16]'
                          : 'border border-white/10 bg-[#131B2E] text-slate-300 hover:text-white'
                      }`}
                    >
                      {months} માસ
                    </button>
                  ))}
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-400">અંદાજિત માસિક હપ્તો (0% વ્યાજ)</p>
                  <p className="font-display text-xl font-bold text-[#F8FAFC] tabular-nums">
                    ₹{monthlyEmi.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-slate-400">/ માસ</span>
                  </p>
                </div>
              </div>

              <a
                href={emiInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#090D16] transition-colors hover:bg-[#FBBF24] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>આ EMI પ્લાન WhatsApp પર ચેક કરો</span>
              </a>
            </div>
          </div>

          {/* Right Column: Exchange + Original Accessories */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <article className="reveal reveal-right flex-1 rounded-2xl border border-white/10 bg-[#131B2E] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#06B6D4]">02. સ્પોટ વેલ્યુએશન</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                    જૂના ફોન પર બેસ્ટ એક્સચેન્જ ઓફર
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4]">
                  <RefreshCw className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                તમારો જૂનો સ્માર્ટફોન લાવો અને શોરૂમ પર માત્ર 5 મિનિટમાં સૌથી ઊંચી એક્સચેન્જ કિંમત મેળવો. ડેટા ટ્રાન્સફર સંપૂર્ણપણે ફ્રી કરી આપવામાં આવશે.
              </p>
            </article>

            <article className="reveal reveal-right flex-1 rounded-2xl border border-white/10 bg-[#131B2E] p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#F59E0B]">03. 100% સીલ-પેક ક્વોલિટી</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                    ઓરિજિનલ એસેસરીઝ કલેક્શન
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <Headphones className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                બ્રાન્ડેડ ફાસ્ટ ચાર્જર્સ, Type-C કેબલ્સ, ટફન્ડ ગ્લાસ, મેગ્સેફ કવર્સ, ANC ઇયરબડ્સ અને AMOLED સ્માર્ટવોચ કંપની વોરંટી સાથે.
              </p>
            </article>
          </div>

          {/* Bottom Full-Width Card: Fast Mobile Repairing Lab */}
          <div className="reveal reveal-up rounded-2xl border border-white/10 bg-[#131B2E] p-6 sm:p-7 lg:col-span-12">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4]">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#06B6D4]">04. એક્સપર્ટ ટેકનિશિયન લેબ</p>
                    <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                      ફાસ્ટ મોબાઈલ રિપેરિંગ (ડિસ્પ્લે · બેટરી · સોફ્ટવેર)
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  તૂટેલી સ્ક્રીન (Original/OLED Display), બેટરી રિપ્લેસમેન્ટ, ચાર્જિંગ પોર્ટ, સ્પીકર અને સોફ્ટવેર અપડેટ — તમારા ફોનના ડેટાની 100% સુરક્ષા સાથે સેમ-ડે રિપેરિંગ સર્વિસ.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={buildWhatsAppUrl(
                    'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારા ફોનના રિપેરિંગ (ડિસ્પ્લે / બેટરી / સોફ્ટવેર) વિશે અંદાજિત ખર્ચ જાણવો છે.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#06B6D4]/50 bg-[#090D16] px-5 py-2.5 text-sm font-semibold text-[#06B6D4] transition-colors hover:bg-[#06B6D4] hover:text-[#090D16] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>રિપેરિંગ અંદાજ પૂછો</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent Trust Points Strip (Claim-to-Proof Adjacency) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TRUST_POINTS.map((point, index) => {
            const Icon = point.icon;
            const revealDir =
              index === 0 ? 'reveal-left' : index === 2 ? 'reveal-right' : 'reveal-up';
            return (
              <div
                key={point.title}
                className={`reveal ${revealDir} flex items-start gap-4 rounded-xl border border-white/10 bg-[#090D16] p-5`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#131B2E] text-[#F59E0B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#F8FAFC] tabular-nums">
                    {point.metric} <span className="text-sm font-semibold text-[#F59E0B]">· {point.title}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{point.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
