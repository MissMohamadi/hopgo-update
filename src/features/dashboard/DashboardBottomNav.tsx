import { Activity, Dog, HeartPulse, Home, PawPrint } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/src/utils/cn';

const MOBILE_TABS = [
  { to: '/app', label: 'خانه', icon: Home, end: true },
  { to: '/app/pets', label: 'حیوانات', icon: PawPrint, end: false },
  { to: '/app/walks', label: 'هاپ‌گردی', icon: Dog, end: false },
  { to: '/app/activity', label: 'فعالیت', icon: Activity, end: false },
  { to: '/app/health', label: 'سلامت', icon: HeartPulse, end: false },
] as const;

export function DashboardBottomNav() {
  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="fixed bottom-0 start-0 end-0 z-30 border-t border-plum-800/10 bg-white/95 backdrop-blur-md pb-safe lg:hidden dark:border-cream/10 dark:bg-plum-900/95"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  'flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold transition-colors',
                  isActive
                    ? 'text-coral-700 dark:text-coral'
                    : 'text-plum-800/58 hover:text-plum-900 dark:text-cream/60 dark:hover:text-cream'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn('h-5 w-5', isActive && 'stroke-[2.5]')}
                    aria-hidden="true"
                  />
                  <span className="truncate">{tab.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
