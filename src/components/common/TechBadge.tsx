import { TechIcon } from '@/components/common/TechIcon';

export function TechBadge({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border border-line bg-subtle/75 px-2.5 py-1 font-mono text-[11px] font-medium text-ink/90 transition-colors hover:border-line-strong hover:bg-subtle ${className}`}
    >
      <TechIcon name={name} className="h-3.5 w-3.5" />
      <span>{name}</span>
    </span>
  );
}
