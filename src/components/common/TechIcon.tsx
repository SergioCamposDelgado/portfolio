import { ArrowLeftRight, BarChart3, Radio, ShieldCheck, type LucideIcon } from 'lucide-react';
import { resolveTechIcon } from '@/data/techIcons';
import { assetUrl } from '@/utils/assetUrl';

const FALLBACK_LUCIDE: Record<string, { Icon: LucideIcon; color: string }> = {
  WebSockets: { Icon: ArrowLeftRight, color: '#0EA5E9' },
  SSE: { Icon: Radio, color: '#10B981' },
  ApexCharts: { Icon: BarChart3, color: '#3B82F6' },
};

function OracleBadgeIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-hidden="true" className={`${className} shrink-0`}>
      <rect
        x="2"
        y="6.5"
        width="20"
        height="11"
        rx="5.5"
        fill="none"
        stroke="#EA1B22"
        strokeWidth="3.2"
      />
    </svg>
  );
}

export function TechIcon({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const entry = resolveTechIcon(name);

  if (entry?.type === 'custom-oracle') {
    return <OracleBadgeIcon className={className} />;
  }

  if (entry?.type === 'img') {
    return (
      <img
        src={assetUrl(entry.src)}
        alt=""
        aria-hidden="true"
        className={`${className} shrink-0 object-contain`}
        loading="lazy"
      />
    );
  }

  if (entry?.type === 'svg') {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-hidden="true"
        className={`${className} shrink-0 fill-current ${entry.className ?? ''}`}
        style={entry.color ? { color: entry.color } : undefined}
      >
        <path d={entry.icon.path} />
      </svg>
    );
  }

  const fallback = FALLBACK_LUCIDE[name];
  const FallbackIcon = fallback?.Icon ?? ShieldCheck;
  return (
    <FallbackIcon
      className={`${className} shrink-0`}
      style={{ color: fallback?.color ?? 'var(--signal-accent)' }}
      aria-hidden="true"
    />
  );
}
