import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { Species } from '../types';
import { formatDistanceToNow, subDays, subWeeks, subMonths, subYears, isAfter } from 'date-fns';
import { mockSpecies, indexCategories } from '../data/mockData';

type Timeframe = 'today' | 'week' | 'month' | 'year' | 'all';

const timeframeLabels: Record<Timeframe, string> = {
  today: 'TODAY',
  week: 'THIS WEEK',
  month: 'THIS MONTH',
  year: 'THIS YEAR',
  all: 'ALL TIME'
};

export function IndexDetail() {
  const { id } = useParams<{ id: string }>();
  const [species, setSpecies] = useState<Species[]>([]);
  const [timeframe, setTimeframe] = useState<Timeframe>('all');
  const [loading, setLoading] = useState(true);

  const category = indexCategories.find(c => c.id === id);

  useEffect(() => {
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      const now = new Date();
      let filtered = mockSpecies.filter(s => s.categoryId === id);

      if (timeframe !== 'all') {
        let thresholdDate = now;
        if (timeframe === 'today') thresholdDate = subDays(now, 1);
        if (timeframe === 'week') thresholdDate = subWeeks(now, 1);
        if (timeframe === 'month') thresholdDate = subMonths(now, 1);
        if (timeframe === 'year') thresholdDate = subYears(now, 1);

        filtered = filtered.filter(s => isAfter(new Date(s.created_at), thresholdDate));
      }

      // Sort by wow_index descending
      filtered.sort((a, b) => b.wow_index - a.wow_index);
      setSpecies(filtered);
      setLoading(false);
    }, 150);
  }, [timeframe, id]);

  if (!category) {
    return <div className="text-[16px] py-16 text-[var(--color-text-tertiary)] font-mono">404 NOT FOUND</div>;
  }

  return (
    <div className="space-y-16">
      <div className="mb-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-none uppercase tracking-[0.2em]"
        >
          ← BACK TO CATALOG
        </Link>
      </div>

      <header className="border-b-2 border-[var(--color-border-heavy)] pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h1 className="text-[48px] font-serif font-black text-[var(--color-text-primary)] leading-[1.1] mb-4 tracking-tight">{category.name}</h1>
            <p className="text-[16px] text-[var(--color-text-secondary)] leading-[1.6]">{category.description}</p>
          </div>
          <div className="flex flex-wrap gap-6 font-mono">
            {(Object.keys(timeframeLabels) as Timeframe[]).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`text-[11px] tracking-widest transition-none uppercase ${
                  timeframe === t 
                    ? 'text-[var(--color-text-primary)] font-bold border-b-2 border-[var(--color-text-primary)] pb-1' 
                    : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] pb-1'
                }`}
              >
                {timeframeLabels[t]}
              </button>
            ))}
          </div>
        </div>
      </header>

      {loading ? (
        <div className="space-y-8 py-8">
          <div className="h-4 bg-[var(--color-border)] w-1/3 animate-pulse"></div>
          <div className="h-4 bg-[var(--color-border)] w-1/2 animate-pulse"></div>
          <div className="h-4 bg-[var(--color-border)] w-1/4 animate-pulse"></div>
        </div>
      ) : species.length === 0 ? (
        <div className="py-24 border-b border-[var(--color-border)] text-center">
          <div className="font-mono text-[12px] text-[var(--color-text-tertiary)] uppercase tracking-widest mb-2">NO DATA AVAILABLE</div>
          <p className="text-[14px] text-[var(--color-text-secondary)]">No records found for the selected timeframe.</p>
        </div>
      ) : (
        <div className="space-y-0">
          {species.map((s, index) => {
            const rank = String(index + 1).padStart(2, '0');
            return (
              <article key={s.id} className="py-12 border-b border-[var(--color-border)] last:border-b-2 last:border-[var(--color-border-heavy)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  
                  {/* Left Column: Rank & Meta */}
                  <div className="lg:col-span-2 flex flex-row lg:flex-col justify-between lg:justify-start gap-4">
                    <div className="font-mono text-[14px] text-[var(--color-text-tertiary)]">
                      NO. {rank}
                    </div>
                    <div className="flex flex-row lg:flex-col gap-2 flex-wrap">
                      {s.wow_index >= 95 ? (
                        <div className="inline-block border border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-[var(--color-bg)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">EXCEPTIONAL</span>
                        </div>
                      ) : s.wow_index >= 90 ? (
                        <div className="inline-block border border-[var(--color-text-primary)] text-[var(--color-text-primary)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">OUTSTANDING</span>
                        </div>
                      ) : s.wow_index >= 85 ? (
                        <div className="inline-block border border-[var(--color-text-tertiary)] text-[var(--color-text-tertiary)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">NOTABLE</span>
                        </div>
                      ) : null}
                      
                      {s.score_innovation >= 92 && (
                        <div className="inline-block border border-dashed border-[var(--color-text-secondary)] text-[var(--color-text-secondary)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">INNOVATIVE</span>
                        </div>
                      )}
                      {s.score_tech >= 92 && (
                        <div className="inline-block border border-dashed border-[var(--color-text-secondary)] text-[var(--color-text-secondary)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">DEEP TECH</span>
                        </div>
                      )}
                      {s.score_potential >= 92 && (
                        <div className="inline-block border border-dashed border-[var(--color-text-secondary)] text-[var(--color-text-secondary)] px-2 py-1">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest block text-center">VISIONARY</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Middle Column: Content */}
                  <div className="lg:col-span-7">
                    <h3 className="text-[32px] font-serif font-bold text-[var(--color-text-primary)] leading-[1.2] mb-4">
                      {s.title}
                    </h3>
                    <p className="text-[15px] text-[var(--color-text-secondary)] leading-[1.8] mb-8">
                      {s.description}
                    </p>
                    
                    {/* Editorial Metadata */}
                    <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col gap-3">
                      <div className="font-mono text-[11px] uppercase tracking-widest flex flex-wrap gap-x-8 gap-y-2">
                        <div><span className="text-[var(--color-text-tertiary)] mr-2">INNOVATION</span><span className="text-[var(--color-text-primary)]">{s.score_innovation}</span></div>
                        <div><span className="text-[var(--color-text-tertiary)] mr-2">UTILITY</span><span className="text-[var(--color-text-primary)]">{s.score_utility}</span></div>
                        <div><span className="text-[var(--color-text-tertiary)] mr-2">POTENTIAL</span><span className="text-[var(--color-text-primary)]">{s.score_potential}</span></div>
                        <div><span className="text-[var(--color-text-tertiary)] mr-2">TECH</span><span className="text-[var(--color-text-primary)]">{s.score_tech}</span></div>
                      </div>
                      
                      <div className="font-mono text-[11px] text-[var(--color-text-tertiary)] uppercase tracking-widest flex flex-wrap items-center gap-x-6 gap-y-2">
                        <span>SRC: {s.source}</span>
                        <span>DATE: {formatDistanceToNow(new Date(s.created_at))} AGO</span>
                        {s.url && (
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-primary)] hover:underline underline-offset-4">
                            VIEW SOURCE ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Score */}
                  <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start border-t lg:border-t-0 border-[var(--color-border)] pt-6 lg:pt-0">
                    <div className="font-mono text-[11px] text-[var(--color-text-tertiary)] uppercase tracking-widest mb-2">
                      WOW INDEX
                    </div>
                    <div className="font-serif text-[64px] font-black tracking-tighter text-[var(--color-text-primary)] tnum leading-none">
                      {s.wow_index}
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}


