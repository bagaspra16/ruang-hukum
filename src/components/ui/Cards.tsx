import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorialImageCardProps {
  href: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function EditorialImageCard({
  href,
  image,
  alt,
  eyebrow,
  title,
  description,
  className,
}: EditorialImageCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative rounded-[2px] overflow-hidden border border-[var(--border-hairline)] aspect-[16/10] bg-[var(--oxblood-deep)] block',
        className
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, 45vw"
        className="object-cover opacity-75 sepia-[.32] group-hover:scale-[1.03] transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1f0605]/95 via-[#240908]/55 to-[#240908]/20" />
      <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between text-white">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--antique-gold)] font-semibold">
            {eyebrow}
          </span>
          <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium mt-1.5 leading-snug">
            {title}
          </h3>
        </div>
        <div className="flex items-end justify-between gap-4">
          <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed max-w-[82%]">
            {description}
          </p>
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-[2px] bg-[var(--burgundy)] text-white flex items-center justify-center shrink-0 group-hover:bg-[#8d4945] transition-colors"
          >
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}

interface EducationalCardProps {
  href: string;
  title: string;
  description: string;
  category?: string;
  meta?: string;
  icon: React.ElementType;
  actionLabel?: string;
  className?: string;
}

export function EducationalCard({
  href,
  title,
  description,
  category,
  meta,
  icon: Icon,
  actionLabel = 'Pelajari Materi',
  className,
}: EducationalCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group bg-white hover:bg-[var(--ivory-surface)] p-6 transition-colors flex flex-col justify-between gap-5',
        className
      )}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[var(--burgundy)]">
            <Icon size={15} />
            {category && (
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                {category}
              </span>
            )}
          </div>
          {meta && <span className="text-[11px] text-[var(--ink-muted)]">{meta}</span>}
        </div>
        <h3 className="font-serif text-xl font-semibold text-[var(--oxblood)] group-hover:text-[var(--burgundy)] transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] leading-relaxed">
          {description}
        </p>
      </div>
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--burgundy)]">
        <span>{actionLabel}</span>
        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  );
}

interface CompactInfoCardProps {
  eyebrow: string;
  value: React.ReactNode;
  description?: string;
  icon?: React.ElementType;
  footer?: React.ReactNode;
  className?: string;
}

export function CompactInfoCard({
  eyebrow,
  value,
  description,
  icon: Icon,
  footer,
  className,
}: CompactInfoCardProps) {
  return (
    <div className={cn('bg-white p-5 sm:p-6 space-y-2.5', className)}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--burgundy)]">
          {eyebrow}
        </span>
        {Icon && <Icon size={16} className="text-[var(--antique-gold)]" />}
      </div>
      <div className="text-2xl font-serif font-semibold text-[var(--oxblood)]">{value}</div>
      {description && (
        <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{description}</p>
      )}
      {footer && <div className="pt-1">{footer}</div>}
    </div>
  );
}
