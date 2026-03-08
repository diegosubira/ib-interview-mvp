'use client';

import { useEffect, useRef, useState } from 'react';
import { useSession } from '@/lib/SessionContext';
import {
  getAnalystLevel,
  getNextLevelXP,
  getMasteryForTopic,
  getQuestionsForReview,
} from '@/lib/userSession';
import { topicLabels } from '@/data/questions';

const QUESTIONS_PER_TOPIC = 7;
const topicKeys = ['accounting', 'valuation', 'ma', 'lbo'] as const;

const levelColors: Record<string, string> = {
  Intern:    'text-slate-400',
  Analyst:   'text-blue-400',
  Associate: 'text-violet-400',
  VP:        'text-biz-yellow',
};

const levelBadgeBg: Record<string, string> = {
  Intern:    'bg-slate-400/10 border-slate-400/20',
  Analyst:   'bg-blue-400/10 border-blue-400/20',
  Associate: 'bg-violet-400/10 border-violet-400/20',
  VP:        'bg-biz-yellow/10 border-biz-yellow/20',
};

// ── Animated SVG mastery ring ─────────────────────────────────────────────────
function MasteryRing({
  mastery,
  label,
  reviewCount,
  bounce,
}: {
  mastery: number;
  label: string;
  reviewCount: number;
  bounce: boolean;
}) {
  // Animate from 0 → mastery on mount / mastery change
  const [animMastery, setAnimMastery] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnimMastery(mastery), 150);
    return () => clearTimeout(t);
  }, [mastery]);

  const r    = 38;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - animMastery / 100);

  return (
    <div className={`flex flex-col items-center gap-2 ${bounce ? 'ring-bounce' : ''}`}>
      <div className="relative">
        <svg width="96" height="96" viewBox="0 0 96 96">
          {/* Track */}
          <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          {/* Progress */}
          <circle
            cx="48" cy="48" r={r}
            fill="none"
            stroke="#f2e500"
            strokeWidth="6"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 48 48)"
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)' }}
          />
          {/* Center value */}
          <text x="48" y="44" textAnchor="middle" fontSize="15" fontWeight="700" fill="white" fontFamily="var(--font-mono)">
            {mastery}%
          </text>
          <text x="48" y="58" textAnchor="middle" fontSize="9" fill="rgba(148,163,184,0.8)">
            mastery
          </text>
        </svg>
        {reviewCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
            {reviewCount}
          </span>
        )}
      </div>
      <span className="text-xs font-semibold text-slate-300 text-center leading-tight">{label}</span>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function MasteryDashboard() {
  const { session } = useSession();
  const level = getAnalystLevel(session.xp);
  const { current: curXP, next: nextXP } = getNextLevelXP(session.xp);
  const xpProgress = Math.min(100, Math.round((curXP / nextXP) * 100));

  const masteries = topicKeys.map((t) => ({
    key: t,
    label: topicLabels[t],
    mastery: getMasteryForTopic(session, t, QUESTIONS_PER_TOPIC),
  }));

  const reviewKeys    = getQuestionsForReview(session);
  const totalAnswered = Object.keys(session.masteredQuestions).length;
  const totalMastery  = Math.round(masteries.reduce((s, m) => s + m.mastery, 0) / 4);

  const getReviewCountForTopic = (key: string) => reviewKeys.filter((k) => k.startsWith(key)).length;

  // XP glow when XP increases
  const prevXP = useRef(session.xp);
  const [xpGlow, setXpGlow] = useState(false);
  useEffect(() => {
    if (session.xp > prevXP.current) {
      setXpGlow(true);
      const t = setTimeout(() => setXpGlow(false), 1200);
      prevXP.current = session.xp;
      return () => clearTimeout(t);
    }
    prevXP.current = session.xp;
  }, [session.xp]);

  // Ring bounce when a new question is answered
  const prevAnswered = useRef(totalAnswered);
  const [ringBounce, setRingBounce] = useState(false);
  useEffect(() => {
    if (totalAnswered > prevAnswered.current) {
      setRingBounce(true);
      const t = setTimeout(() => setRingBounce(false), 450);
      prevAnswered.current = totalAnswered;
      return () => clearTimeout(t);
    }
    prevAnswered.current = totalAnswered;
  }, [totalAnswered]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          {session.name ? `Welcome back, ${session.name}` : 'Dashboard'}
        </h2>
        <p className="text-sm text-slate-400">Track your mastery across all IB topics.</p>
      </div>

      {/* Level + XP card */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 mb-1">Current Level</p>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-bold ${levelBadgeBg[level]} ${levelColors[level]}`}>
              {level}
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 mb-0.5">Total XP</p>
            <p className={`font-mono text-2xl font-bold text-white ${xpGlow ? 'xp-glow' : ''}`}>
              {session.xp.toLocaleString()}
            </p>
          </div>
        </div>

        {/* XP bar */}
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span className="font-mono">{curXP} XP</span>
            <span className="font-mono">{nextXP} XP → {level === 'VP' ? 'Max' : getAnalystLevel(nextXP)}</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-biz-yellow rounded-full"
              style={{ width: `${xpProgress}%`, transition: 'width 0.8s cubic-bezier(.4,0,.2,1)' }}
            />
          </div>
        </div>
      </div>

      {/* Mastery Rings */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">Skill Mastery</p>
          <span className="font-mono text-xs text-slate-500">
            {totalAnswered} / {topicKeys.length * QUESTIONS_PER_TOPIC} answered
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-items-center">
          {masteries.map((m) => (
            <MasteryRing
              key={m.key}
              mastery={m.mastery}
              label={m.label}
              reviewCount={getReviewCountForTopic(m.key)}
              bounce={ringBounce}
            />
          ))}
        </div>

        {/* Overall bar */}
        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Overall Mastery</span>
            <span className="font-mono font-semibold text-white">{totalMastery}%</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-biz-yellow rounded-full"
              style={{ width: `${totalMastery}%`, transition: 'width 0.8s ease' }}
            />
          </div>
        </div>
      </div>

      {/* Review queue */}
      {reviewKeys.length > 0 && (
        <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-400 mb-3">
            Marked for Review — {reviewKeys.length} question{reviewKeys.length > 1 ? 's' : ''}
          </p>
          <div className="flex flex-wrap gap-2">
            {reviewKeys.map((key) => {
              const [topic, id] = key.split('-');
              return (
                <span key={key} className="font-mono text-xs bg-red-500/10 border border-red-500/20 text-red-300 px-2.5 py-1 rounded-md">
                  {topicLabels[topic as keyof typeof topicLabels] ?? topic} #{id}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Questions Answered', value: totalAnswered },
          { label: 'Easy (×1.0)',        value: Object.values(session.masteredQuestions).filter((v) => v === 'easy').length },
          { label: 'For Review',         value: reviewKeys.length },
        ].map((s) => (
          <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <p className="font-mono text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
