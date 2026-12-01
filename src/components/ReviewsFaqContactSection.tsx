import React, {useState} from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  Star,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  STORE_INFO,
} from '../data/showroomData';

export const ReviewsFaqContactSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [interest, setInterest] = useState('નવો સ્માર્ટફોન & 0% EMI');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const digitsPhone = customerPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('કૃપા કરીને તમારું નામ લખો.');
      return;
    }
    if (digitsPhone.length < 10) {
      setFormError('કૃપા કરીને સાચો 10-અંકનો મોબાઈલ નંબર લખો.');
      return;
    }

    setFormError('');
    const message = [
      'નમસ્તે શ્રીનાથજી ટેલિકોમ (ગોંડલ),',
      `નામ: ${trimmedName}`,
      `મોબાઈલ: ${customerPhone.trim()}`,
      `વિગત: ${interest}`,
      notes.trim() ? `સંદેશ: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <>
      {/* Customer Reviews & Quick FAQ */}
      <section className="border-b border-white/10 bg-[#090D16] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Gondal Reviews */}
          <div className="reveal reveal-down flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#F59E0B] sm:text-sm">
                ગોંડલના ગ્રાહકોનો અનુભવ · 5.0★ રેટિંગ
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                160+ ખુશ ગ્રાહકોની પસંદગી
              </h2>
            </div>
            <p className="text-sm text-slate-300 tabular-nums">
              5.0 / 5.0 · 160+ Verified Showroom Reviews
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review, index) => {
              const dir =
                index === 0 ? 'reveal-left' : index === 2 ? 'reveal-right' : 'reveal-up';
              return (
                <article
                  key={review.id}
                  className={`reveal ${dir} flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131B2E] p-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-1 font-semibold text-[#F59E0B] tabular-nums">
                        <Star className="h-3.5 w-3.5 fill-[#F59E0B]" aria-hidden="true" />
                        <span>{review.rating}</span>
                      </span>
                      <span className="text-[#06B6D4]">{review.purchase}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3">
                    <p className="font-display text-sm font-bold text-[#F8FAFC]">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.area}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Quick FAQ Accordion */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="reveal reveal-left lg:col-span-4">
              <p className="text-xs font-semibold text-[#06B6D4]">ઝડપી જવાબો (FAQ)</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                EMI અને રિપેરિંગ અંગે સામાન્ય પ્રશ્નો
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                જો તમારો કોઈ ખાસ પ્રશ્ન હોય તો નીચેના ફોર્મ અથવા WhatsApp બટન દ્વારા સીધો સંપર્ક કરી શકો છો.
              </p>
            </div>

            <div className="reveal reveal-right space-y-3 lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#131B2E]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-white/5 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#06B6D4] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact, Location & Direct WhatsApp Form */}
      <section id="contact" className="bg-[#0F172A] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Showroom Details Card */}
            <div className="reveal reveal-left flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131B2E] p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#06B6D4] sm:text-sm">
                  શોરૂમની મુલાકાત લો · ગોંડલ
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {STORE_INFO.brandGu} ({STORE_INFO.brandEn})
                </h2>
                <p className="mt-1 text-xs font-medium text-[#F59E0B]">{STORE_INFO.cornerIdentity}</p>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#F8FAFC]">સરનામું (Address)</p>
                      <p className="mt-0.5 text-slate-300">{STORE_INFO.address}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{STORE_INFO.addressGu}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#F8FAFC]">ખુલવાનો સમય (Opening Hours)</p>
                      <p className="mt-0.5 text-slate-300">{STORE_INFO.hoursWeekday}</p>
                      <p className="text-slate-300">{STORE_INFO.hoursSunday}</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {STORE_INFO.hoursWeekdayEn} | {STORE_INFO.hoursSundayEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#F8FAFC]">ફોન અને WhatsApp</p>
                      <a
                        href={STORE_INFO.phoneHref}
                        className="mt-0.5 inline-block font-display text-base font-bold text-[#F59E0B] tabular-nums hover:underline"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#06B6D4]/50 bg-[#090D16] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap transition-colors hover:border-[#06B6D4] hover:bg-[#19243D]"
                >
                  <PhoneCall className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  <span>સીધો કોલ કરો</span>
                </a>

                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#090D16] px-4 py-2.5 text-sm font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-white/35 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Google Maps દિશા</span>
                </a>
              </div>
            </div>

            {/* Interactive WhatsApp Inquiry Form */}
            <div className="reveal reveal-right rounded-2xl border border-white/10 bg-[#131B2E] p-6 sm:p-8 lg:col-span-6">
              <p className="text-xs font-semibold text-[#F59E0B]">ઝડપી પૂછપરછ ફોર્મ</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
                સીધો WhatsApp પર સંદેશ મોકલો
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                તમારું નામ અને મોડેલ પસંદ કરો — વિગતો સીધી {STORE_INFO.phoneDisplay} WhatsApp પર ખુલશે.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      તમારું નામ *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="દા.ત. રાજદીપસિંહ"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090D16] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-medium text-slate-300"
                    >
                      મોબાઈલ નંબર *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090D16] px-3.5 py-2.5 text-sm text-[#F8FAFC] tabular-nums placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-medium text-slate-300"
                  >
                    કઈ સેવા કે મોડેલ વિશે પૂછપરછ છે?
                  </label>
                  <select
                    id="inquiry-topic"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090D16] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#06B6D4] focus:outline-none"
                  >
                    <option value="નવો સ્માર્ટફોન & 0% EMI">નવો સ્માર્ટફોન & 0% EMI</option>
                    <option value="iPhone 16 Series સ્ટોક & કિંમત">iPhone 16 Series સ્ટોક & કિંમત</option>
                    <option value="Samsung / vivo / OnePlus 5G મોડેલ">Samsung / vivo / OnePlus 5G મોડેલ</option>
                    <option value="જૂના ફોન એક્સચેન્જ ઓફર">જૂના ફોન એક્સચેન્જ ઓફર</option>
                    <option value="સ્માર્ટવોચ / ઇયરબડ્સ / ફાસ્ટ ચાર્જર">સ્માર્ટવોચ / ઇયરબડ્સ / ફાસ્ટ ચાર્જર</option>
                    <option value="ફાસ્ટ મોબાઈલ રિપેરિંગ (ડિસ્પ્લે / બેટરી)">ફાસ્ટ મોબાઈલ રિપેરિંગ (ડિસ્પ્લે / બેટરી)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-medium text-slate-300"
                  >
                    વધુ વિગત (મોડેલનું નામ કે રિપેર સમસ્યા)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="દા.ત. vivo V40 Pro 256GB નો ભાવ અને Bajaj EMI વિગત..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090D16] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {formError}
                  </p>
                )}

                {submittedUrl && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>તમારો સંદેશ WhatsApp માટે તૈયાર છે.</span>
                    </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline whitespace-nowrap"
                    >
                      ફરી ખોલો
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#090D16] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp પર વિગત મોકલો</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-white/10 bg-[#090D16] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-sm font-bold text-[#F8FAFC]">
              {STORE_INFO.navBrand}
            </p>
            <p className="mt-1">{STORE_INFO.address}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={STORE_INFO.phoneHref} className="hover:text-[#F8FAFC] tabular-nums">
              {STORE_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={STORE_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#06B6D4] hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} {STORE_INFO.brandEn}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
