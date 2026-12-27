import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Server } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

const BASE_SERIES = [42, 48, 45, 56, 52, 64, 59, 68, 63, 74, 69, 78, 72, 81, 76, 85, 79, 88];

function buildSparklinePaths(points: number[], width: number, height: number) {
  const padY = 14;
  const min = Math.min(...points) - 6;
  const max = Math.max(...points) + 6;
  const stepX = width / (points.length - 1);

  const coords = points.map((val, idx) => {
    const x = idx * stepX;
    const normalized = (val - min) / (max - min);
    const y = height - padY - normalized * (height - padY * 2);
    return { x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const last = coords[coords.length - 1];

  return { linePath, areaPath, last };
}

export function TelemetryWidget() {
  const { lang } = useLanguage();
  const [series, setSeries] = useState<number[]>(BASE_SERIES);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setTick((prev) => prev + 1);
      setSeries((prev) => {
        const last = prev[prev.length - 1];
        const wave = Math.sin(prev.length + Date.now() / 1800) * 6;
        const next = Math.max(38, Math.min(92, Math.round(last * 0.55 + 64 * 0.45 + wave)));
        return [...prev.slice(1), next];
      });
    }, 2200);

    return () => window.clearInterval(id);
  }, []);

  const width = 420;
  const height = 132;
  const { linePath, areaPath, last } = buildSparklinePaths(series, width, height);

  return (
    <div className="card-surface relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent uppercase">
              {t(UI_COPY.hero.telemetryTitle, lang)}
            </p>
          </div>
          <p className="mt-1 text-xs text-muted">{t(UI_COPY.hero.telemetrySub, lang)}</p>
        </div>
        <span className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-muted tabular-nums">
          #{String(tick + 24).padStart(3, '0')}
        </span>
      </div>

      {/* Illustrative live sparkline */}
      <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-bg/60 p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-28 w-full sm:h-32"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="signalAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--signal-accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--signal-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1="0"
              x2={width}
              y1={height * ratio}
              y2={height * ratio}
              stroke="var(--border-line)"
              strokeDasharray="4 6"
            />
          ))}

          <motion.path d={areaPath} fill="url(#signalAreaGrad)" transition={{ duration: 0.6 }} />
          <motion.path
            d={linePath}
            fill="none"
            stroke="var(--signal-accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            transition={{ duration: 0.6 }}
          />
          <circle cx={last.x} cy={last.y} r="4.5" fill="var(--signal-amber)" />
          <circle cx={last.x} cy={last.y} r="9" fill="var(--signal-amber)" fillOpacity="0.22" />
        </svg>

        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
          <span>MD · ID1 · ID2 · ID3 · XBID</span>
          <span className="text-ink tabular-nums">SSE / WS</span>
        </div>
      </div>

      {/* Verified metrics grid */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {PROFILE.metrics.map((metric) => (
          <div
            key={metric.value}
            className="rounded-xl border border-line bg-subtle/40 px-3.5 py-3"
          >
            <p className="font-display text-xl font-bold tracking-tight text-ink tabular-nums sm:text-2xl">
              {t(metric.display, lang)}
            </p>
            <p className="mt-0.5 text-xs font-medium text-ink/90">{t(metric.label, lang)}</p>
            <p className="mt-0.5 font-mono text-[10px] text-muted">{t(metric.detail, lang)}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3.5 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-accent" />
          {t(UI_COPY.hero.telemetryStat1, lang)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
          {t(UI_COPY.hero.telemetryStat2, lang)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Server className="h-3.5 w-3.5 text-amber" />
          ARM64 Docker
        </span>
      </div>
    </div>
  );
}
