'use client';

import { useState, useEffect, useCallback } from 'react';
import { mockQuestions, MockCategory } from '@/data/mockTests';

const TIMER_SECONDS = 90;
const categories: (MockCategory | 'All')[] = ['All', 'Accounting', 'Valuation', 'M&A', 'LBO'];

export default function MockTest() {
  const [categoryFilter, setCategoryFilter] = useState<MockCategory | 'All'>('All');
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);

  const filtered = categoryFilter === 'All'
    ? mockQuestions
    : mockQuestions.filter((q) => q.category === categoryFilter);

  const current = filtered[currentIndex];
  const isAnswered = selected !== null;

  const goNext = useCallback(() => {
    if (currentIndex + 1 >= filtered.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setTimeLeft(TIMER_SECONDS);
    }
  }, [currentIndex, filtered.length]);

  // Timer
  useEffect(() => {
    if (!started || finished || isAnswered) return;
    if (timeLeft <= 0) {
      goNext();
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, finished, isAnswered, timeLeft, goNext]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelected(idx);
    if (idx === current.correctIndex) setScore((s) => s + 1);
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(false);
    setTimeLeft(TIMER_SECONDS);
  };

  const timerColor = timeLeft > 30 ? 'text-slate-400' : timeLeft > 10 ? 'text-orange-400' : 'text-red-500';

  // Start screen
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-biz-navy dark:text-white mb-1">Mock Test</h2>
          <p className="text-sm text-slate-400">Multiple choice · {TIMER_SECONDS}s per question</p>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`
                px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer border
                ${categoryFilter === cat
                  ? 'bg-biz-yellow text-biz-navy border-biz-yellow'
                  : 'text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-biz-yellow'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-white dark:bg-biz-navy border border-slate-200 dark:border-slate-700 rounded-xl p-8 text-center">
          <p className="font-mono text-3xl font-bold text-biz-navy dark:text-white mb-1">{filtered.length}</p>
          <p className="text-sm text-slate-400 mb-6">questions selected</p>
          <button
            onClick={() => setStarted(true)}
            className="bg-biz-yellow text-biz-navy text-sm font-bold uppercase tracking-wider px-8 py-3 rounded-lg hover:brightness-95 cursor-pointer"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  // Results screen
  if (finished) {
    const pct = Math.round((score / filtered.length) * 100);
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-biz-navy border border-slate-200 dark:border-slate-700 rounded-xl p-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Results</p>
          <p className="font-mono text-6xl font-bold text-biz-navy dark:text-white mb-1">{score}/{filtered.length}</p>
          <p className="font-mono text-2xl font-semibold text-biz-yellow mb-6">{pct}%</p>
          <p className="text-sm text-slate-400 mb-8">
            {pct >= 80 ? 'Strong performance. You\'re well-prepared.' : pct >= 60 ? 'Good foundation. Review weak areas.' : 'Keep studying — review the Question Bank.'}
          </p>
          <button
            onClick={restart}
            className="bg-biz-yellow text-biz-navy text-sm font-bold uppercase tracking-wider px-8 py-3 rounded-lg hover:brightness-95 cursor-pointer"
          >
            Retake Test
          </button>
        </div>
      </div>
    );
  }

  // Question screen
  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar + timer */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mr-4">
          <div
            className="bg-biz-yellow h-1.5 rounded-full"
            style={{ width: `${((currentIndex + 1) / filtered.length) * 100}%` }}
          />
        </div>
        <span className="font-mono text-xs text-slate-400 font-medium mr-3">
          {String(currentIndex + 1).padStart(2,'0')} / {filtered.length}
        </span>
        <span className={`font-mono text-xs font-bold tabular-nums w-8 text-right ${timerColor}`}>
          {timeLeft}s
        </span>
      </div>

      {/* Card */}
      <div className="bg-white dark:bg-biz-navy border border-slate-200 dark:border-slate-700 rounded-xl p-7">
        {/* Category badge */}
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-biz-yellow mb-4">
          {current.category}
        </span>

        {/* Question */}
        <p className="text-biz-navy dark:text-white font-medium text-sm leading-relaxed mb-6">
          {current.question}
        </p>

        {/* Options — Excel cell style: white bg, blue text, mono font */}
        <div className="flex flex-col gap-1.5">
          {current.options.map((opt, idx) => {
            let style = 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:border-biz-yellow cursor-pointer';
            if (isAnswered) {
              if (idx === current.correctIndex) {
                style = 'bg-green-50 dark:bg-green-900/20 border-green-400 text-green-700 dark:text-green-400';
              } else if (idx === selected) {
                style = 'bg-red-50 dark:bg-red-900/20 border-red-400 text-red-600 dark:text-red-400';
              } else {
                style = 'bg-white dark:bg-slate-800/30 border-slate-100 dark:border-slate-800 text-slate-300 dark:text-slate-600 cursor-default';
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
                className={`text-left text-sm px-4 py-3 rounded border font-mono ${style}`}
              >
                <span className="font-bold mr-2 text-xs">{String.fromCharCode(65 + idx)}.</span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation + Next */}
        {isAnswered && (
          <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-700">
            <p className="text-xs font-semibold uppercase tracking-widest text-biz-yellow mb-2">Explanation</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {current.explanation}
            </p>
            <button
              onClick={goNext}
              className="bg-biz-yellow text-biz-navy text-xs font-bold uppercase tracking-wider px-5 py-2 rounded-lg hover:brightness-95 cursor-pointer"
            >
              {currentIndex + 1 >= filtered.length ? 'See Results' : 'Next Question →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
