import { Link, Outlet, useLocation } from 'react-router';
import { format } from 'date-fns';

export function Layout() {
  const location = useLocation();
  const today = format(new Date(), 'yyyy.MM.dd');
  const volNumber = format(new Date(), 'M');

  return (
    <div className="min-h-screen bg-[var(--color-bg)] font-sans text-[var(--color-text-primary)]">
      <header className="border-b-2 border-[var(--color-border-heavy)] pt-8 pb-4">
        <div className="max-w-[1024px] mx-auto px-6 sm:px-12">
          <div className="flex justify-between items-end">
            <Link to="/" className="flex items-center gap-3 hover:opacity-70 transition-none text-[var(--color-text-primary)]">
              <div className="text-current">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                  <path d="M3 21h18" />
                  <path d="M3 21V3" />
                  <path d="M7 17c5-2 7-5 10-12" />
                  <circle cx="17" cy="5" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <span className="font-serif font-black text-[24px] tracking-widest uppercase">惊艳指数</span>
            </Link>
            <div className="text-right">
              <div className="font-mono text-[10px] text-[var(--color-text-secondary)] tracking-widest uppercase mb-1">
                The Absolute Threshold
              </div>
              <div className="font-mono text-[12px] text-[var(--color-text-primary)] tnum tracking-widest">
                VOL. {volNumber} / {today}
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-[1024px] mx-auto px-6 sm:px-12 py-16">
        <Outlet />
      </main>
    </div>
  );
}
