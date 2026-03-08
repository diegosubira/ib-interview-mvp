'use client';

import { useState } from 'react';
import { Question } from '@/data/questions';
import { useSession } from '@/lib/SessionContext';
import { ConfidenceLevel } from '@/lib/userSession';

interface QuestionCardProps {
  question: Question;
  index: number;
  topicKey: string;
}

const confidenceButtons: { level: ConfidenceLevel; label: string; xp: string; colors: string }[] = [
  {
    level: 'easy',
    label: 'Fácil',
    xp: '+100 XP',
    colors: 'border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500',
  },
  {
    level: 'unsure',
    label: 'Dudoso',
    xp: '+50 XP',
    colors: 'border-amber-500/40 text-amber-400 hover:bg-amber-500/10 hover:border-amber-500',
  },
  {
    level: 'hard',
    label: 'Difícil',
    xp: '+0 XP',
    colors: 'border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500',
  },
];

const ratedBadge: Record<ConfidenceLevel, { label: string; cls: string }> = {
  easy:  { label: 'Fácil ✓',  cls: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
  unsure: { label: 'Dudoso ✓', cls: 'bg-amber-500/10 border-amber-500/30 text-amber-400' },
  hard:  { label: 'Difícil ✓', cls: 'bg-red-500/10 border-red-500/30 text-red-400' },
};

export default function QuestionCard({ question, index, topicKey }: QuestionCardProps) {
  const { session, recordAnswer } = useSession();
  const questionKey = `${topicKey}-${question.id}`;
  const existing = session.masteredQuestions[questionKey] as ConfidenceLevel | undefined;

  const [showAnswer, setShowAnswer] = useState(false);
  const [rated, setRated]   = useState<ConfidenceLevel | undefined>(existing);
  const [badgeBounce, setBadgeBounce] = useState(false);

  const handleConfidence = (level: ConfidenceLevel) => {
    if (rated) return;
    recordAnswer(questionKey, level);
    setRated(level);
    setBadgeBounce(true);
    setTimeout(() => setBadgeBounce(false), 450);
  };

  return (
    <div className="bg-white dark:bg-white/5 dark:backdrop-blur-sm border border-slate-200/60 dark:border-white/10 rounded-xl px-6 py-5 border-l-[3px] border-l-biz-yellow">
      <div className="flex items-start gap-4">

        {/* Index — mono font */}
        <span className="flex-shrink-0 font-mono text-xs font-medium text-slate-300 dark:text-slate-600 pt-0.5 w-5 text-right select-none">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="flex-1 min-w-0">
          {/* Question */}
          <p className="text-biz-navy dark:text-slate-100 font-medium text-sm leading-relaxed">
            {question.question}
          </p>

          {/* Show/Hide Answer button */}
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className={`
              mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider
              px-4 py-2 rounded cursor-pointer border
              transition-all duration-200 ease-out
              ${showAnswer
                ? 'bg-biz-yellow text-biz-navy border-biz-yellow shadow-[0_0_0_3px_rgba(242,229,0,0.15)]'
                : 'bg-transparent text-biz-yellow border-biz-yellow/30 hover:border-biz-yellow hover:bg-biz-yellow hover:text-biz-navy'
              }
            `}
          >
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${showAnswer ? 'bg-biz-navy' : 'bg-biz-yellow'}`} />
            {showAnswer ? 'Hide Answer' : 'Show Answer'}
          </button>

          {/* Answer reveal */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              showAnswer ? 'max-h-[800px] opacity-100 mt-5' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="border-l-2 border-biz-yellow/40 pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-biz-yellow mb-2">
                Answer
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {question.answer}
              </p>

              {/* Confidence rating */}
              <div className="mt-5">
                {rated ? (
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${ratedBadge[rated].cls} ${badgeBounce ? 'ring-bounce' : ''}`}>
                    {ratedBadge[rated].label}
                  </span>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-600 mr-1">
                      How did it go?
                    </span>
                    {confidenceButtons.map(({ level, label, xp, colors }) => (
                      <button
                        key={level}
                        onClick={() => handleConfidence(level)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border cursor-pointer transition-all duration-150 ${colors}`}
                      >
                        {label}
                        <span className="font-mono opacity-60">{xp}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
