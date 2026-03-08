'use client';

import { useState } from 'react';
import { concepts, ConceptCategory } from '@/data/concepts';

const allCategories: (ConceptCategory | 'All')[] = ['All', 'Accounting', 'Valuation', 'M&A', 'LBO', 'General'];

const categoryColors: Record<ConceptCategory, string> = {
  Accounting: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
  Valuation:  'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20',
  'M&A':      'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
  LBO:        'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20',
  General:    'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700',
};

export default function ConceptLibrary() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ConceptCategory | 'All'>('All');

  const filtered = concepts.filter((c) => {
    const matchesSearch =
      c.term.toLowerCase().includes(search.toLowerCase()) ||
      c.definition.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-biz-navy dark:text-white mb-1">Concept Library</h2>
        <p className="text-sm text-slate-400">Financial terms and definitions for IB interviews.</p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder="Search terms or definitions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-biz-navy text-biz-navy dark:text-white placeholder-slate-400 focus:outline-none focus:border-biz-yellow"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`
              px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer border
              ${activeCategory === cat
                ? 'bg-biz-yellow text-biz-navy border-biz-yellow'
                : 'text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-biz-yellow'
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-widest">
        {filtered.length} term{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Terms list */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-400 py-10 text-center">No results for &quot;{search}&quot;</p>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((concept) => (
            <div
              key={concept.id}
              className="bg-white dark:bg-biz-navy border border-slate-200 dark:border-slate-700 rounded-xl px-6 py-5 border-l-4 border-l-biz-yellow"
            >
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-sm font-semibold text-biz-navy dark:text-white">
                  {concept.term}
                </h3>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[concept.category]}`}>
                  {concept.category}
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {concept.definition}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
