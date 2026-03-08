'use client';

import Image from 'next/image';
import logo from '@/assets/bizpulse_mono.png';

import { useSession } from '@/lib/SessionContext';
import { getAnalystLevel } from '@/lib/userSession';

export type ActiveView = 'home' | 'trainer';

const levelColors: Record<string, string> = {
  Intern:    'text-slate-400',
  Analyst:   'text-blue-400',
  Associate: 'text-violet-400',
  VP:        'text-biz-yellow',
};

interface NavbarProps {
  activeView: ActiveView;
  onViewChange: (v: ActiveView) => void;
}

export default function Navbar({ activeView, onViewChange }: NavbarProps) {
  const { session } = useSession();
  const level = getAnalystLevel(session.xp);
  const showUser = session.name && activeView === 'trainer';

  return (
    <header className="h-14 flex-shrink-0 bg-white dark:bg-biz-navy border-b border-slate-200 dark:border-slate-700 flex items-center px-6 justify-between z-10">

      {/* Left — Logo */}
      <button onClick={() => onViewChange('home')} className="flex items-center gap-3 cursor-pointer">
        <Image
          src={logo}
          alt="Bizpulse"
          height={22}
          className="dark:brightness-0 dark:invert"
        />
      </button>

      {/* Center — Nav tabs */}
      <nav className="flex items-center gap-1">
        {(['home', 'trainer'] as ActiveView[]).map((view) => {
          const label = view === 'home' ? 'Home' : 'IB Trainer';
          const isActive = activeView === view;
          return (
            <button
              key={view}
              onClick={() => onViewChange(view)}
              className={`
                px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer
                ${isActive
                  ? 'bg-biz-yellow text-biz-navy'
                  : 'text-slate-500 dark:text-slate-400 hover:text-biz-navy dark:hover:text-white'
                }
              `}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {/* Right — User badge */}
      <div className="flex items-center">
        {showUser && (
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-medium text-slate-400 font-mono">
              {session.name}
            </span>
            <span className={`text-xs font-bold font-mono ${levelColors[level]}`}>
              · {level}
            </span>
            <span className="font-mono text-xs text-slate-600">
              {session.xp.toLocaleString()} XP
            </span>
          </div>
        )}
      </div>

    </header>
  );
}
