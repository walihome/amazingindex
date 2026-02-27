import { Link } from 'react-router';
import { indexCategories } from '../data/mockData';

export function Home() {
  return (
    <div className="space-y-20">
      <section className="border-b-2 border-[var(--color-border-heavy)] pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="font-mono text-[11px] text-[var(--color-text-tertiary)] mb-8 uppercase tracking-[0.2em]">Daily Benchmark</h2>
            <div>
              <div className="font-serif text-[80px] sm:text-[120px] font-black tracking-tighter text-[var(--color-text-primary)] tnum leading-none mb-4">
                82.4
              </div>
              <div className="font-mono text-[12px] text-[var(--color-text-secondary)] uppercase tracking-widest">
                +2.3% VS YESTERDAY
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h2 className="font-mono text-[11px] text-[var(--color-text-tertiary)] uppercase tracking-[0.2em]">Global Leaderboards</h2>
            <div className="flex flex-wrap gap-4 font-mono text-[11px] tracking-widest">
              <Link to="/leaderboard/week" className="border border-[var(--color-border)] hover:border-[var(--color-border-heavy)] px-4 py-2 transition-colors uppercase">
                Weekly
              </Link>
              <Link to="/leaderboard/month" className="border border-[var(--color-border)] hover:border-[var(--color-border-heavy)] px-4 py-2 transition-colors uppercase">
                Monthly
              </Link>
              <Link to="/leaderboard/year" className="border border-[var(--color-border)] hover:border-[var(--color-border-heavy)] px-4 py-2 transition-colors uppercase">
                Yearly
              </Link>
              <Link to="/leaderboard/all" className="border border-[var(--color-border)] hover:border-[var(--color-border-heavy)] px-4 py-2 transition-colors uppercase bg-[var(--color-text-primary)] text-[var(--color-bg)]">
                All Time
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between border-b-2 border-[var(--color-border-heavy)] pb-4 mb-2">
          <h2 className="font-mono text-[11px] text-[var(--color-text-primary)] uppercase tracking-[0.2em] font-medium">Index Catalog</h2>
          <span className="font-mono text-[11px] text-[var(--color-text-tertiary)] tracking-widest">04 SECTORS</span>
        </div>
        
        <div className="space-y-0">
          {indexCategories.map((cat, index) => {
            const indexNumber = String(index + 1).padStart(2, '0');
            return (
              <Link key={cat.id} to={`/index/${cat.id}`} className="group block py-10 border-b border-[var(--color-border)] last:border-b-2 last:border-[var(--color-border-heavy)]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
                  <div className="md:col-span-1 font-mono text-[12px] text-[var(--color-text-tertiary)] pt-1.5">
                    {indexNumber}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-[24px] font-serif font-bold text-[var(--color-text-primary)] leading-[1.2] mb-2 group-hover:underline underline-offset-4 decoration-[var(--color-border-heavy)]">
                      {cat.name}
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-[14px] text-[var(--color-text-secondary)] leading-[1.6]">
                      {cat.description}
                    </p>
                    <div className="mt-4 font-mono text-[11px] text-[var(--color-text-tertiary)] uppercase tracking-widest">
                      Top: <span className="text-[var(--color-text-primary)]">{cat.topItem}</span>
                    </div>
                  </div>
                  <div className="md:col-span-3 text-left md:text-right">
                    <div className="font-mono text-[10px] text-[var(--color-text-tertiary)] uppercase tracking-widest mb-1">Index Score</div>
                    <div className="font-serif text-[32px] font-bold text-[var(--color-text-primary)] tnum leading-none">
                      {cat.topScore}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
