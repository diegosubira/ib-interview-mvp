'use client';

import { useState } from 'react';
import Image from 'next/image';
import logo from '@/assets/bizpulse_mono.png';
import { useSession } from '@/lib/SessionContext';

interface LoginModalProps {
  onEnter: () => void;
}

export default function LoginModal({ onEnter }: LoginModalProps) {
  const { setName } = useSession();
  const [input, setInput] = useState('');

  const handleEnter = () => {
    const name = input.trim() || 'Analyst';
    setName(name);
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
      {/* Mesh gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-biz-navy/60 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-900/30 blur-3xl" />
      </div>

      {/* Modal card */}
      <div className="relative w-full max-w-md mx-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image src={logo} alt="Bizpulse" height={28} className="brightness-0 invert opacity-80" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-white text-center mb-1">
          IB Interview Trainer
        </h2>
        <p className="text-sm text-slate-400 text-center mb-8">
          The pulse of tomorrow&apos;s talent
        </p>

        {/* Name input — Excel style */}
        <div className="mb-6">
          <label className="block text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 mb-2">
            Your Name
          </label>
          <input
            type="text"
            placeholder="e.g. Ignacio"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
            className="w-full bg-transparent border-0 border-b-2 border-blue-500/60 text-blue-400 placeholder-slate-600 focus:outline-none focus:border-blue-400 text-sm py-2 font-mono tracking-wide"
          />
          <p className="text-xs text-slate-600 mt-1.5">
            Used to personalize your dashboard. Leave blank to enter as &quot;Analyst&quot;.
          </p>
        </div>

        {/* Enter button */}
        <button
          onClick={handleEnter}
          className="w-full bg-biz-yellow text-biz-navy text-sm font-bold uppercase tracking-wider py-3 rounded-xl hover:brightness-95 cursor-pointer mb-4"
        >
          Enter Platform →
        </button>

        {/* Newsletter hook */}
        <div className="border-t border-white/10 pt-5 text-center">
          <p className="text-xs text-slate-500 mb-2">Join 10K+ finance students</p>
          <a
            href="https://www.linkedin.com/company/biz-pulse"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-biz-yellow hover:underline"
          >
            Follow Bizpulse on LinkedIn →
          </a>
        </div>

      </div>
    </div>
  );
}
