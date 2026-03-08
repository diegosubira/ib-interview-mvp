'use client';

import { useState } from 'react';
import { questions, topicLabels, Topic } from '@/data/questions';
import QuestionCard from '@/components/QuestionCard';

const topics = Object.keys(topicLabels) as Topic[];

export default function QuestionBank() {
  const [activeTopic, setActiveTopic] = useState<Topic>('accounting');

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-biz-navy dark:text-white mb-1">Question Bank</h2>
        <p className="text-sm text-slate-400">Technical interview questions by category.</p>
      </div>

      {/* Topic tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setActiveTopic(topic)}
            className={`
              px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer border
              ${activeTopic === topic
                ? 'bg-biz-yellow text-biz-navy border-biz-yellow'
                : 'bg-transparent text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-biz-yellow hover:text-biz-navy dark:hover:text-white'
              }
            `}
          >
            {topicLabels[topic]}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-widest">
        {questions[activeTopic].length} questions
      </p>

      {/* Cards */}
      <div className="flex flex-col gap-3">
        {questions[activeTopic].map((q, idx) => (
          <QuestionCard key={q.id} question={q} index={idx} topicKey={activeTopic} />
        ))}
      </div>
    </div>
  );
}
