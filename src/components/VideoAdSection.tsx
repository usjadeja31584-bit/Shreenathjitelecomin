import React, {useEffect, useRef, useState} from 'react';
import {
  Loader2,
  MapPin,
  MessageCircle,
  Music,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {buildWhatsAppUrl, PROMO_LINE_GU, STORE_INFO} from '../data/showroomData';
import {ShowroomMusicEngine} from '../utils/promoAudio';
import {ProductVisual} from './ProductVisual';

interface CommercialSlide {
  id: number;
  kicker: string;
  headline: string;
  subline: string;
  accent: 'gold' | 'cyan';
  visual?: 'iphone16' | 'vivoV' | 'galaxyS' | 'charger';
  showBadgeText?: string;
}

const COMMERCIAL_SLIDES: CommercialSlide[] = [
  {
    id: 1,
    kicker: 'vivo | Shreenathji Telecom | vivo',
    headline: 'હેલો ગોંડલ! પધારો શ્રીનાથજી ટેલિકોમ',
    subline: 'વિક્રમસિંહજી કોમ્પ્લેક્સ, મહાદેવ બારી — ગોંડલનો સૌથી વિશ્વસનીય મોબાઈલ શોરૂમ',
    accent: 'gold',
  },
  {
    id: 2,
    kicker: 'લેટેસ્ટ 5G સ્ટોક હાજર',
    headline: 'iPhone 16 Pro & Samsung Galaxy S25',
    subline: 'ખરીદતા પહેલા શોરૂમ પર લાઈવ કેમેરા અને પર્ફોર્મન્સ ટેસ્ટ કરો',
    accent: 'cyan',
    visual: 'iphone16',
    showBadgeText: 'લાઈવ ડેમો ટેબલ',
  },
  {
    id: 3,
    kicker: 'vivo એક્સક્લુઝિવ કોર્નર',
    headline: 'vivo V-Series ZEISS Aura Light',
    subline: 'સ્ટુડિયો-ક્વોલિટી પોટ્રેટ અને અલ્ટ્રા-ફાસ્ટ 80W FlashCharge',
    accent: 'cyan',
    visual: 'vivoV',
    showBadgeText: 'સ્ટોક હાજર',
  },
  {
    id: 4,
    kicker: 'માત્ર 10 મિનિટમાં મંજૂરી',
    headline: '0% ડાઉનપેમેન્ટ અને સરળ EMI',
    subline: 'Bajaj Finserv · HDB · IDFC · Credit Card + જૂના ફોન પર બેસ્ટ એક્સચેન્જ ઓફર',
    accent: 'gold',
    visual: 'galaxyS',
    showBadgeText: '0% EMI ડેસ્ક',
  },
  {
    id: 5,
    kicker: 'ઓરિજિનલ એસેસરીઝ & રિપેર લેબ',
    headline: '100% GST બિલ & સેમ-ડે રિપેરિંગ',
    subline: 'ઓરિજિનલ ચાર્જર, સ્માર્ટવોચ, ઇયરબડ્સ અને એક્સપર્ટ ડિસ્પ્લે-બેટરી રિપેરિંગ',
    accent: 'cyan',
    visual: 'charger',
    showBadgeText: 'સેમ-ડે રિપેર',
  },
  {
    id: 6,
    kicker: '5.0★ રેટિંગ · 160+ ખુશ ગ્રાહકો',
    headline: 'આજે જ મુલાકાત લો!',
    subline: PROMO_LINE_GU,
    accent: 'gold',
  },
];

const FALLBACK_DURATION_SEC = 28;

export const VideoAdSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingVoice, setIsLoadingVoice] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [totalDurationSec, setTotalDurationSec] = useState(FALLBACK_DURATION_SEC);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const musicEngineRef = useRef<ShowroomMusicEngine | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    musicEngineRef.current = new ShowroomMusicEngine();
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearInterval(fallbackTimerRef.current);
      }
      musicEngineRef.current?.destroy();
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    musicEngineRef.current?.setMuted(isMuted);
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    musicEngineRef.current?.setMusicEnabled(isMusicOn);
  }, [isMusicOn]);

  const stopFallbackTicker = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const startFallbackTicker = () => {
    stopFallbackTicker();
    fallbackTimerRef.current = window.setInterval(() => {
      setCurrentTimeSec((prev) => {
        const next = prev + 0.25;
        if (next >= FALLBACK_DURATION_SEC) {
          stopFallbackTicker();
          musicEngineRef.current?.stop();
          setIsPlaying(false);
          setProgress(100);
          return FALLBACK_DURATION_SEC;
        }
        setProgress((next / FALLBACK_DURATION_SEC) * 100);
        return next;
      });
    }, 250);
  };

  const ensureVoiceAudio = async (): Promise<HTMLAudioElement | null> => {
    if (audioRef.current) {
      return audioRef.current;
    }

    setIsLoadingVoice(true);
    setVoiceError('');
    try {
      let audioSrc = '/assets/audio/shreenathji_promo.wav';

      // Verify static pre-generated WAV exists (works directly on Netlify static hosting)
      const staticCheck = await fetch(audioSrc, {method: 'HEAD'}).catch(() => null);
      if (!staticCheck || !staticCheck.ok) {
        const res = await fetch('/api/promo-voice', {method: 'POST'});
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };

        if (!res.ok || !data.audioBase64) {
          throw new Error(data.error || 'Voiceover generation failed.');
        }

        const byteCharacters = atob(data.audioBase64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i += 1) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], {type: data.mimeType || 'audio/wav'});
        audioSrc = URL.createObjectURL(blob);
        audioUrlRef.current = audioSrc;
      }

      const audio = new Audio(audioSrc);
      audio.muted = isMuted;
      audio.preload = 'auto';

      audio.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setTotalDurationSec(audio.duration);
        }
      });

      audio.addEventListener('timeupdate', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setTotalDurationSec(audio.duration);
          setCurrentTimeSec(audio.currentTime);
          setProgress(Math.min(100, (audio.currentTime / audio.duration) * 100));
        }
      });

      audio.addEventListener('ended', () => {
        musicEngineRef.current?.stop();
        setIsPlaying(false);
        setProgress(100);
      });

      audioRef.current = audio;
      return audio;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'વોઈસઓવર લોડ કરવામાં સમસ્યા આવી.';
      setVoiceError(msg);
      return null;
    } finally {
      setIsLoadingVoice(false);
    }
  };

  const handlePlayPause = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      stopFallbackTicker();
      musicEngineRef.current?.stop();
      setIsPlaying(false);
      return;
    }

    if (progress >= 99.5) {
      setProgress(0);
      setCurrentTimeSec(0);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
      }
    }

    // Start background music immediately inside user gesture
    musicEngineRef.current?.start();
    setIsPlaying(true);

    const audio = await ensureVoiceAudio();
    if (audio) {
      stopFallbackTicker();
      try {
        await audio.play();
      } catch {
        // If autoplay blocked or audio error, fall back to visual timer + background music
        startFallbackTicker();
      }
    } else {
      startFallbackTicker();
    }
  };

  const handleRestart = async () => {
    stopFallbackTicker();
    setProgress(0);
    setCurrentTimeSec(0);
    musicEngineRef.current?.reset();
    musicEngineRef.current?.start();
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      try {
        await audioRef.current.play();
      } catch {
        startFallbackTicker();
      }
    } else {
      const audio = await ensureVoiceAudio();
      if (audio) {
        audio.currentTime = 0;
        await audio.play().catch(() => startFallbackTicker());
      } else {
        startFallbackTicker();
      }
    }
  };

  // Fast-cutting visual scene index driven smoothly by playback progress
  const activeSlideIndex = isPlaying || progress > 0
    ? Math.min(
        COMMERCIAL_SLIDES.length - 1,
        Math.floor((progress / 100) * COMMERCIAL_SLIDES.length)
      )
    : 0;
  const activeSlide = COMMERCIAL_SLIDES[activeSlideIndex];

  const formatTime = (sec: number) => {
    const rounded = Math.max(0, Math.floor(sec));
    const mins = Math.floor(rounded / 60);
    const rem = rounded % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section id="video-ad" className="border-b border-white/10 bg-[#090D16] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal reveal-down mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[#F59E0B] sm:text-sm">
            શ્રીનાથજી ટેલિકોમ · સ્પેશિયલ વિડિયો એડ
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl lg:text-4xl"
            style={{textWrap: 'balance'}}
          >
            ગોંડલ શોરૂમ પ્રમોશનલ વિડિયો
          </h2>
        </div>

        {/* Single Clean Cinema Video Player Container */}
        <div className="reveal reveal-up mx-auto mt-9 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#131B2E]">
            {/* 16:9 Animated Commercial Viewport */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#060911]">
              {/* Real Corner Showroom Photo (preserved as requested) */}
              <img
                src={STORE_INFO.showroomImage}
                alt="vivo | Shreenathji Telecom | vivo corner mobile showroom Gondal"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-all duration-700 ${
                  isPlaying
                    ? 'ken-burns-active brightness-75 saturate-110'
                    : 'scale-100 brightness-75'
                }`}
              />

              {/* Dynamic Scene Lighting & Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16] via-[#090D16]/60 to-[#090D16]/35"
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  activeSlide.accent === 'gold'
                    ? 'bg-[radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.22),transparent_55%)]'
                    : 'bg-[radial-gradient(circle_at_20%_25%,rgba(6,182,212,0.24),transparent_55%)]'
                }`}
              />

              {/* Top Brand & Live Scene Progress Dots */}
              <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 p-4 sm:p-6">
                <span className="font-display text-xs font-bold tracking-wide text-[#F59E0B] sm:text-sm">
                  {STORE_INFO.navBrand}
                </span>

                {/* Subtle Scene Step Bar */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {COMMERCIAL_SLIDES.map((slide, idx) => (
                    <span
                      key={slide.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeSlideIndex
                          ? 'w-7 bg-[#F59E0B]'
                          : idx < activeSlideIndex
                            ? 'w-3 bg-[#06B6D4]'
                            : 'w-2 bg-white/25'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Dynamic Fast-Cutting Scene Content */}
              <div
                key={activeSlide.id}
                className="scene-snap-in absolute inset-0 z-10 flex flex-col justify-end p-5 sm:p-8 lg:p-10"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p
                      className={`text-xs font-semibold tracking-wide sm:text-sm ${
                        activeSlide.accent === 'gold' ? 'text-[#F59E0B]' : 'text-[#06B6D4]'
                      }`}
                    >
                      {activeSlide.kicker}
                    </p>
                    <h3
                      className="mt-1.5 font-display text-xl font-bold leading-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl"
                      style={{textWrap: 'balance'}}
                    >
                      {activeSlide.headline}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-base">
                      {activeSlide.subline}
                    </p>

                    {activeSlide.id === 6 && (
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-100 sm:text-sm">
                        <span className="inline-flex items-center gap-1.5 text-[#F59E0B] tabular-nums">
                          <PhoneCall className="h-4 w-4" aria-hidden="true" />
                          <span>{STORE_INFO.phoneDisplay}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#06B6D4]">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          <span>મહાદેવ બારી, ગોંડલ</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Floating Device Showcase Inset during Product/Service Scenes */}
                  {activeSlide.visual && (
                    <div className="hidden w-48 shrink-0 md:block lg:w-56">
                      <div className="rounded-xl border border-white/15 bg-[#090D16]/80 p-2 backdrop-blur-md">
                        <ProductVisual
                          variant={activeSlide.visual}
                          accentFrom={activeSlide.accent === 'gold' ? '#F59E0B' : '#06B6D4'}
                          accentTo={activeSlide.accent === 'gold' ? '#06B6D4' : '#3B82F6'}
                        />
                        {activeSlide.showBadgeText && (
                          <p className="mt-1.5 text-center text-xs font-semibold text-[#F59E0B]">
                            {activeSlide.showBadgeText}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Center Play Trigger when Paused or Idle */}
              {!isPlaying && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#090D16]/25">
                  <button
                    type="button"
                    onClick={() => void handlePlayPause()}
                    disabled={isLoadingVoice}
                    aria-label="Play showroom promotional video with excited Gujarati voiceover and music"
                    className="group flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F59E0B] bg-[#090D16]/85 text-[#F59E0B] shadow-lg backdrop-blur-md transition-transform duration-150 hover:scale-105 hover:bg-[#F59E0B] hover:text-[#090D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    {isLoadingVoice ? (
                      <Loader2 className="h-8 w-8 animate-spin" />
                    ) : (
                      <Play className="ml-1 h-9 w-9 fill-current" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Video Control Bar */}
            <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0F172A] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handlePlayPause()}
                  disabled={isLoadingVoice}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#090D16] whitespace-nowrap transition-colors hover:bg-[#FBBF24] disabled:opacity-60 sm:text-sm"
                >
                  {isLoadingVoice ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>અવાજ લોડ થાય છે...</span>
                    </>
                  ) : isPlaying ? (
                    <>
                      <Pause className="h-4 w-4" />
                      <span>રોકો</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>{progress >= 99.5 ? 'ફરી ચલાવો' : 'વિડિયો ચલાવો'}</span>
                    </>
                  )}
                </button>

                {/* Progress Track */}
                <div className="flex min-w-[140px] flex-1 items-center gap-2.5">
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[#090D16]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#F59E0B] transition-all duration-200"
                      style={{width: `${progress}%`}}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-300 tabular-nums">
                    {formatTime(currentTimeSec)} / {formatTime(totalDurationSec)}
                  </span>
                </div>

                {/* Audio & Music Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMusicOn((prev) => !prev)}
                    aria-pressed={isMusicOn}
                    title="Toggle background music"
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isMusicOn
                        ? 'border-[#06B6D4]/50 bg-[#06B6D4]/15 text-[#06B6D4]'
                        : 'border-white/10 bg-[#090D16] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Music className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isMusicOn ? 'બેકગ્રાઉન્ડ ચાલુ' : 'મ્યુઝિક બંધ'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-slate-200 transition-colors hover:border-[#F59E0B]/50 hover:text-white"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleRestart()}
                    aria-label="Restart video"
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-white/10 bg-[#090D16] text-slate-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {voiceError && (
                <p role="alert" className="text-xs text-amber-300">
                  વોઈસઓવર લોડ કરવામાં અડચણ: {voiceError}
                </p>
              )}
            </div>
          </div>

          {/* Single Clean Action Bar Below Video */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#131B2E] px-5 py-4">
            <p className="text-sm font-medium text-slate-200">
              “{PROMO_LINE_GU}”
            </p>
            <a
              href={buildWhatsAppUrl(
                'નમસ્તે શ્રીનાથજી ટેલિકોમ, મેં તમારો શોરૂમ વિડિયો જોયો. મારે નવા સ્માર્ટફોન અને 0% EMI ઓફર વિશે પૂછવું છે.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#06B6D4] px-4 py-2 text-xs font-bold text-[#090D16] whitespace-nowrap shrink-0 transition-colors hover:bg-[#22D3EE] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>શોરૂમ વિઝિટ બુક કરો</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
