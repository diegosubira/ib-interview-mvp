'use client';

import { useState } from 'react';
import { caseStudies } from '@/data/caseStudies';

type Tab = 'context' | 'data' | 'solution';
const tabs: Tab[] = ['context', 'data', 'solution'];
const tabOrder: Record<Tab, number> = { context: 0, data: 1, solution: 2 };

export default function CaseStudies() {
  const [activeCaseId, setActiveCaseId] = useState(caseStudies[0].id);
  const [activeTab, setActiveTab]       = useState<Tab>('context');
  const [slideClass, setSlideClass]     = useState('');

  const activeCase = caseStudies.find((c) => c.id === activeCaseId)!;

  const handleCaseChange = (id: number) => {
    setActiveCaseId(id);
    setSlideClass('');
    requestAnimationFrame(() => {
      setActiveTab('context');
      setSlideClass('slide-right');
    });
  };

  const handleTabChange = (newTab: Tab) => {
    if (newTab === activeTab) return;
    const dir = tabOrder[newTab] > tabOrder[activeTab] ? 'slide-right' : 'slide-left';
    setSlideClass('');
    requestAnimationFrame(() => {
      setActiveTab(newTab);
      setSlideClass(dir);
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-biz-navy dark:text-white mb-1">Case Studies</h2>
        <p className="text-sm text-slate-400">Structured deal analysis — work through each case before revealing the solution.</p>
      </div>

      {/* Case selector — glassmorphism in dark mode */}
      <div className="flex flex-col sm:flex-row gap-3 mb-7">
        {caseStudies.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCaseChange(c.id)}
            className={`
              flex-1 text-left px-4 py-4 rounded-xl border cursor-pointer
              ${activeCaseId === c.id
                ? 'border-biz-yellow bg-white dark:bg-white/10 dark:backdrop-blur-sm'
                : 'border-slate-200 dark:border-white/10 bg-transparent dark:bg-white/5 dark:backdrop-blur-sm hover:border-biz-yellow'
              }
            `}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-biz-yellow block mb-1">{c.category}</span>
            <span className="text-sm font-semibold text-biz-navy dark:text-white block">{c.title}</span>
            <span className="text-xs text-slate-400">{c.difficulty}</span>
          </button>
        ))}
      </div>

      {/* Active case — glassmorphism */}
      <div className="bg-white dark:bg-white/5 dark:backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
        {/* Case header */}
        <div className="px-6 pt-6 pb-0 border-b border-slate-100 dark:border-white/10">
          <span className="text-xs font-semibold uppercase tracking-widest text-biz-yellow">
            {activeCase.category} · {activeCase.difficulty}
          </span>
          <h3 className="text-base font-semibold text-biz-navy dark:text-white mt-1 mb-1">{activeCase.title}</h3>
          <p className="text-xs text-slate-400 mb-4">{activeCase.subtitle}</p>

          {/* Tabs */}
          <div className="flex gap-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`
                  px-5 py-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer border-b-2
                  ${activeTab === tab
                    ? 'border-biz-yellow text-biz-navy dark:text-white'
                    : 'border-transparent text-slate-400 hover:text-biz-navy dark:hover:text-white'
                  }
                `}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content — slide animation */}
        <div className="px-6 py-6 overflow-hidden">
          <div key={`${activeCaseId}-${activeTab}`} className={slideClass}>

            {activeTab === 'context' && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeCase.context}
              </p>
            )}

            {activeTab === 'data' && (
              <ul className="flex flex-col gap-3">
                {activeCase.data.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-biz-yellow/20 text-biz-navy dark:text-biz-yellow flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'solution' && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-biz-yellow flex-shrink-0" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-biz-yellow">Model Solution</span>
                </div>
                <pre className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                  {activeCase.solution}
                </pre>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
