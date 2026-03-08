'use client';

import { LayoutDashboard, BookOpen, ClipboardCheck, Library, FileText } from 'lucide-react';

export type Section = 'dashboard' | 'questions' | 'mocktest' | 'library' | 'cases';

interface NavItem {
  id: Section;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard',       sublabel: 'XP & mastery',      icon: <LayoutDashboard size={18} /> },
  { id: 'questions', label: 'Question Bank',   sublabel: '4 topics · 28 Q',   icon: <BookOpen size={18} /> },
  { id: 'mocktest',  label: 'Mock Test',        sublabel: '12 questions',       icon: <ClipboardCheck size={18} /> },
  { id: 'library',   label: 'Concept Library', sublabel: '28 terms',           icon: <Library size={18} /> },
  { id: 'cases',     label: 'Case Studies',    sublabel: '3 cases',            icon: <FileText size={18} /> },
];

interface SidebarProps {
  active: Section;
  onSelect: (s: Section) => void;
}

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside className="w-56 flex-shrink-0 bg-white dark:bg-biz-navy border-r border-slate-200 dark:border-slate-700 flex flex-col">
      <div className="flex-1 py-6 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`
                w-full text-left flex items-start gap-3 px-3 py-3 rounded-lg cursor-pointer
                border-l-2 transition-none
                ${isActive
                  ? 'border-biz-yellow bg-slate-50 dark:bg-slate-800 text-biz-navy dark:text-white'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-biz-navy dark:hover:text-white'
                }
              `}
            >
              <span className={`mt-0.5 flex-shrink-0 ${isActive ? 'text-biz-yellow' : ''}`}>
                {item.icon}
              </span>
              <span className="flex flex-col min-w-0">
                <span className={`text-sm font-medium leading-tight ${isActive ? 'text-biz-navy dark:text-white' : ''}`}>
                  {item.label}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  {item.sublabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-[10px] text-slate-300 dark:text-slate-700 font-mono">Bizpulse · 2025</p>
      </div>
    </aside>
  );
}
