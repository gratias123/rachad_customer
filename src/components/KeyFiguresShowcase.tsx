import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Pause, Play, Rows3 } from 'lucide-react';

interface KeyFiguresShowcaseProps {
  totalEdits?: number;
  activeWikis?: number;
  createdFr?: number;
  createdFon?: number;
}

interface FigureItem {
  id: string;
  index: string;
  tabLabel: string;
  valueDisplay: string;
  targetNumber?: number;
  secondaryNumber?: number;
  suffix?: string;
  title: string;
  description: string;
  sourceNote: string;
}

const SLIDE_DURATION_MS = 6000;
const EXIT_DURATION_MS = 220;
const COUNT_DURATION_MS = 950;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Counts cleanly from 0 -> target without ever overshooting above verified truth.
 * Uses a quartic ease-out curve for crisp initial momentum and calm editorial lock-in.
 */
function useCountUp(
  target: number | undefined,
  activeKey: string,
  enabled: boolean,
  reducedMotion: boolean,
  delayMs = 0
): number | undefined {
  const [value, setValue] = useState<number | undefined>(() => {
    if (target === undefined || reducedMotion || !enabled) return target;
    return 0;
  });
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (target === undefined) {
      setValue(undefined);
      return;
    }
    if (reducedMotion || !enabled) {
      setValue(target);
      return;
    }

    setValue(0);

    timeoutRef.current = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * eased);
        setValue(current);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, activeKey, enabled, reducedMotion, delayMs]);

  return value;
}

function formatFigureValue(
  item: FigureItem,
  primary: number | undefined,
  secondary: number | undefined
): string {
  if (item.id === 'edits') {
    return primary !== undefined ? primary.toLocaleString('fr-FR') : '—';
  }
  if (item.id === 'articles') {
    return primary !== undefined && secondary !== undefined
      ? `${primary} · ${secondary}`
      : '—';
  }
  if (primary !== undefined && item.suffix) {
    return `${primary}${item.suffix}`;
  }
  return item.valueDisplay;
}

const GridAnimatedFigure: React.FC<{
  item: FigureItem;
  index: number;
  inView: boolean;
  reducedMotion: boolean;
}> = ({ item, index, inView, reducedMotion }) => {
  const animatedPrimary = useCountUp(
    item.targetNumber,
    `grid-${item.id}`,
    inView,
    reducedMotion,
    index * 95
  );
  const animatedSecondary = useCountUp(
    item.secondaryNumber,
    `grid-${item.id}-sec`,
    inView,
    reducedMotion,
    index * 95
  );

  return (
    <p className="mt-1.5 font-mono-tabular text-3xl font-semibold tracking-tight text-[#142D29] whitespace-nowrap">
      {formatFigureValue(item, animatedPrimary, animatedSecondary)}
    </p>
  );
};

export const KeyFiguresShowcase: React.FC<KeyFiguresShowcaseProps> = ({
  totalEdits,
  activeWikis,
  createdFr,
  createdFon,
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [navDir, setNavDir] = useState<'forward' | 'backward'>('forward');
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [viewMode, setViewMode] = useState<'sequence' | 'grid'>('sequence');
  const [cycleToken, setCycleToken] = useState(0);

  // Trigger initial reveal only once the section enters the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const items = useMemo<FigureItem[]>(
    () => [
      {
        id: 'edits',
        index: '01',
        tabLabel: 'Modifications',
        valueDisplay: totalEdits ? totalEdits.toLocaleString('fr-FR') : '—',
        targetNumber: totalEdits,
        title: 'Modifications globales vérifiées',
        description: `Activité éditoriale et technique répartie sur ${activeWikis ?? '—'} projets Wikimedia depuis janvier 2024.`,
        sourceNote: 'Source · API Wikimedia CentralAuth',
      },
      {
        id: 'articles',
        index: '02',
        tabLabel: 'Articles créés',
        valueDisplay: createdFr && createdFon ? `${createdFr} · ${createdFon}` : '—',
        targetNumber: createdFr,
        secondaryNumber: createdFon,
        title: 'Créations d’articles (fr · fon)',
        description:
          'Nouvelles pages encyclopédiques créées dans l’espace principal sur Wikipédia en français et en langue fongbe.',
        sourceNote: 'Espace principal · drapeau « new » vérifié',
      },
      {
        id: 'wikidays',
        index: '03',
        tabLabel: '100 WikiDays',
        valueDisplay: '100 jours',
        targetNumber: 100,
        suffix: ' jours',
        title: 'Challenge consécutif #100WikiDays',
        description:
          'Au moins un article créé par jour pour valoriser des chercheuses et chercheurs lauréats de l’ACFAS et du CNRS.',
        sourceNote: '30 juillet – 6 novembre 2026 · Wikipédia en français',
      },
      {
        id: 'cohorts',
        index: '04',
        tabLabel: 'Cohortes',
        valueDisplay: '20+ novices',
        targetNumber: 20,
        suffix: '+ novices',
        title: 'Cohortes accompagnées (résultat collectif)',
        description:
          'Contributeurs formés et suivis dans AWA Digitalise Youth 2026 et les ateliers AWA Inclusion & Climat 2025.',
        sourceNote: 'Bénin · Niger · Tchad · RDC · Côte d’Ivoire · Guinée',
      },
    ],
    [totalEdits, activeWikis, createdFr, createdFon]
  );

  // Clean two-phase exit -> swap -> enter transition
  const transitionTo = useCallback(
    (nextIndex: number, dir: 'forward' | 'backward') => {
      if (nextIndex === activeIndex && phase === 'in') return;

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }

      setActiveIndex(nextIndex);
      setNavDir(dir);

      if (reducedMotion) {
        setDisplayIndex(nextIndex);
        setPhase('in');
        setCycleToken((t) => t + 1);
        return;
      }

      setPhase('out');
      exitTimerRef.current = window.setTimeout(() => {
        setDisplayIndex(nextIndex);
        setPhase('in');
        setCycleToken((t) => t + 1);
      }, EXIT_DURATION_MS);
    },
    [activeIndex, phase, reducedMotion]
  );

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const paused = !inView || isPaused || isHovered || viewMode === 'grid' || reducedMotion;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      transitionTo((activeIndex + 1) % items.length, 'forward');
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, cycleToken, items.length, transitionTo]);

  const current = items[displayIndex];
  const activeTabItem = items[activeIndex];
  const transitionKey = `${current.id}-${cycleToken}`;

  const animatedPrimary = useCountUp(
    current.targetNumber,
    transitionKey,
    inView && phase === 'in',
    reducedMotion
  );
  const animatedSecondary = useCountUp(
    current.secondaryNumber,
    transitionKey,
    inView && phase === 'in',
    reducedMotion
  );

  const renderedValue = useMemo(
    () => formatFigureValue(current, animatedPrimary, animatedSecondary),
    [current, animatedPrimary, animatedSecondary]
  );

  const handlePrev = () => {
    transitionTo((activeIndex - 1 + items.length) % items.length, 'backward');
  };

  const handleNext = () => {
    transitionTo((activeIndex + 1) % items.length, 'forward');
  };

  const handleTabKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      transitionTo((idx + 1) % items.length, 'forward');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      transitionTo((idx - 1 + items.length) % items.length, 'backward');
    }
  };

  const stageAnimationClass =
    phase === 'out'
      ? navDir === 'forward'
        ? 'animate-kf-out-forward'
        : 'animate-kf-out-backward'
      : navDir === 'forward'
        ? 'animate-kf-in-forward'
        : 'animate-kf-in-backward';

  return (
    <div
      ref={sectionRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
    >
      {/* Quiet top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#142D29]/10">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold uppercase tracking-[0.14em] text-[#BB8955]">
            Repères vérifiés
          </span>
          <span aria-hidden="true" className="text-[#142D29]/25">
            /
          </span>
          <span className="font-mono-tabular text-[#142D29]/70">
            {viewMode === 'sequence'
              ? `${activeTabItem.index} sur 0${items.length}`
              : 'Vue complète'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'sequence' && (
            <>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'
                }
                className="inline-flex items-center justify-center w-9 h-9 text-[#142D29]/75 hover:text-[#142D29] border border-[#142D29]/15 hover:border-[#142D29]/40 bg-[#F5F2EA]/50 hover:bg-[#F5F2EA] transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" strokeWidth={1.75} />
                ) : (
                  <Pause className="w-3.5 h-3.5" strokeWidth={1.75} />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Indicateur précédent"
                className="inline-flex items-center justify-center w-9 h-9 text-[#142D29]/75 hover:text-[#142D29] border border-[#142D29]/15 hover:border-[#142D29]/40 bg-[#F5F2EA]/50 hover:bg-[#F5F2EA] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Indicateur suivant"
                className="inline-flex items-center justify-center w-9 h-9 text-[#142D29]/75 hover:text-[#142D29] border border-[#142D29]/15 hover:border-[#142D29]/40 bg-[#F5F2EA]/50 hover:bg-[#F5F2EA] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'sequence' ? 'grid' : 'sequence'))}
            className="inline-flex items-center gap-2 px-3.5 h-9 text-xs font-medium text-[#142D29] border border-[#142D29]/15 hover:border-[#142D29]/40 bg-[#FFFFFF] hover:bg-[#F5F2EA]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {viewMode === 'sequence' ? (
              <>
                <LayoutGrid className="w-3.5 h-3.5 text-[#BB8955]" strokeWidth={1.75} />
                <span>Tout afficher</span>
              </>
            ) : (
              <>
                <Rows3 className="w-3.5 h-3.5 text-[#BB8955]" strokeWidth={1.75} />
                <span>Vue séquentielle</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Display Area */}
      {viewMode === 'sequence' ? (
        <div className="pt-8">
          <div className="overflow-hidden min-h-[144px] sm:min-h-[120px] flex items-center">
            <div
              key={transitionKey}
              role="tabpanel"
              aria-live="polite"
              className={`w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center ${stageAnimationClass}`}
            >
              {/* Left: Stat focal point */}
              <div className="lg:col-span-5">
                <p className="font-mono-tabular text-[clamp(2.25rem,3.6vw,3.35rem)] leading-none font-semibold tracking-tight text-[#142D29] whitespace-nowrap">
                  {renderedValue}
                </p>
                <span
                  key={`rule-${transitionKey}`}
                  aria-hidden="true"
                  className="block mt-4 h-[1px] w-20 bg-[#BB8955] animate-kf-rule-draw"
                />
              </div>

              {/* Right: Editorial context with delicate hairline divider */}
              <div className="lg:col-span-7 lg:border-l lg:border-[#142D29]/12 lg:pl-10">
                <h2
                  className="font-display text-lg sm:text-xl font-semibold text-[#142D29] animate-kf-stagger"
                  style={{ animationDelay: phase === 'in' ? '60ms' : '0ms' }}
                >
                  {current.title}
                </h2>
                <p
                  className="mt-2 text-sm text-[#262B29]/80 leading-relaxed max-w-2xl animate-kf-stagger"
                  style={{ animationDelay: phase === 'in' ? '120ms' : '0ms' }}
                >
                  {current.description}
                </p>
                <p
                  className="mt-2.5 text-xs text-[#262B29]/55 tracking-wide animate-kf-stagger"
                  style={{ animationDelay: phase === 'in' ? '180ms' : '0ms' }}
                >
                  {current.sourceNote}
                </p>
              </div>
            </div>
          </div>

          {/* Chapter index selector rail */}
          <div
            role="tablist"
            aria-label="Sélection des indicateurs clés"
            className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => transitionTo(idx, idx < activeIndex ? 'backward' : 'forward')}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="group relative pt-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142D29]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[1px] bg-[#142D29]/15 transition-colors group-hover:bg-[#142D29]/35"
                  />
                  {isActive && (
                    <span
                      key={`bar-${activeIndex}-${cycleToken}`}
                      aria-hidden="true"
                      className={`absolute top-[-0.5px] left-0 right-0 h-[2px] bg-[#BB8955] ${
                        reducedMotion
                          ? 'scale-x-100'
                          : `animate-kf-progress ${paused ? 'animate-kf-progress-paused' : ''}`
                      }`}
                    />
                  )}
                  <span
                    className={`flex items-baseline gap-2.5 text-xs transition-colors duration-200 ${
                      isActive
                        ? 'text-[#142D29] font-semibold'
                        : 'text-[#262B29]/55 group-hover:text-[#142D29]/85'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular ${
                        isActive ? 'text-[#BB8955]' : 'text-[#262B29]/45'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="truncate whitespace-nowrap">{item.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="animate-kf-stagger flex flex-col justify-between border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#142D29]/10 pb-6 sm:pb-0 sm:pr-6 last:pr-0"
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div>
                <span className="font-mono-tabular text-[11px] font-medium text-[#BB8955]">
                  {item.index}
                </span>
                <GridAnimatedFigure
                  item={item}
                  index={idx}
                  inView={inView}
                  reducedMotion={reducedMotion}
                />
                <p className="mt-2.5 text-sm font-semibold text-[#142D29]">{item.title}</p>
                <p className="mt-1.5 text-xs text-[#262B29]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <p className="mt-3 text-[11px] text-[#262B29]/55">{item.sourceNote}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
