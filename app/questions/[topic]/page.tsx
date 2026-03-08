import Link from 'next/link';
import { notFound } from 'next/navigation';
import { questions, topicLabels, Topic } from '@/data/questions';
import QuestionCard from '@/components/QuestionCard';

interface PageProps {
  params: Promise<{ topic: string }>;
}

export default async function QuestionsPage({ params }: PageProps) {
  const { topic } = await params;
  const validTopic = topic as Topic;

  if (!questions[validTopic]) {
    notFound();
  }

  const topicQuestions = questions[validTopic];
  const label = topicLabels[validTopic];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 py-12">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-biz-navy mb-10 transition-colors"
        >
          ← All Topics
        </Link>

        {/* Header */}
        <div className="mb-8 pb-6 border-b border-slate-200">
          <h1 className="text-2xl font-semibold text-biz-navy mb-1">{label}</h1>
          <p className="text-slate-400 text-sm">
            {topicQuestions.length} questions · Click &quot;Show Answer&quot; to reveal
          </p>
        </div>

        {/* Question list */}
        <div className="flex flex-col gap-3">
          {topicQuestions.map((q, idx) => (
            <QuestionCard key={q.id} question={q} index={idx} topicKey={validTopic} />
          ))}
        </div>

        {/* Bottom nav */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-biz-navy transition-colors"
          >
            ← Back to Question Bank
          </Link>
        </div>

      </div>
    </div>
  );
}
