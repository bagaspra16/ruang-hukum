import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function PageHeader({ eyebrow, title, subtitle, action }: PageHeaderProps) {
  return (
    <section className="bg-[var(--oxblood)] text-white border-b border-white/10">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 sm:py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-px bg-[var(--antique-gold)]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--antique-gold)] font-semibold">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.12] text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  );
}
