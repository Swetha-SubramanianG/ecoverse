import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, BookOpen, Bot, ChartNoAxesCombined, Home, Leaf, LogOut, Moon, ShieldCheck, Sun, Trophy, UploadCloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

const nav = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/challenges', label: 'Challenges', icon: UploadCloud },
  { to: '/quiz', label: 'Quiz', icon: Trophy },
  { to: '/ai', label: 'AI Tutor', icon: Bot },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/admin', label: 'Admin', icon: ShieldCheck }
];

export default function Layout() {
  const { user, logout, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();

  const endSession = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <div className="gradient-grid min-h-screen text-slate-950 dark:text-white">
        <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-950/70">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-600 text-white shadow-glow"><Leaf size={24} /></span>
              <div>
                <p className="text-lg font-black tracking-tight">EcoVerse</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">AI gamified sustainability learning</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-green-600 text-white shadow-soft' : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                  <Icon size={16} /> {label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} className="focus-ring grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft dark:bg-slate-800" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="focus-ring grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft dark:bg-slate-800" aria-label="Notifications"><Bell size={18} /></button>
              <button onClick={endSession} className="focus-ring grid h-10 w-10 place-items-center rounded-xl bg-white shadow-soft dark:bg-slate-800" aria-label="Logout"><LogOut size={18} /></button>
              <div className="hidden items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-soft dark:bg-slate-800 sm:flex">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky-100 text-xs font-black text-sky-700 dark:bg-sky-900 dark:text-sky-100">{user.avatar}</span>
                <div className="max-w-40">
                  <p className="truncate text-sm font-bold">{user.name}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 lg:hidden">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${isActive ? 'bg-green-600 text-white' : 'bg-white/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                <Icon size={16} /> {label}
              </NavLink>
            ))}
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6">
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/70 bg-white/65 p-4 shadow-soft backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/70 lg:flex-row lg:items-center">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-green-700 dark:text-green-300"><ShieldCheck size={16} /> {user.role} workspace</p>
                <h1 className="mt-1 text-2xl font-black tracking-tight md:text-3xl">Welcome back, {user.name.split(' ')[0]}</h1>
                <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{user.school}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-slate-800">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-100 font-black text-green-700 dark:bg-green-900 dark:text-green-100">{user.avatar}</span>
                <div>
                  <p className="text-sm font-black">{user.email}</p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Authenticated demo session</p>
                </div>
              </div>
            </div>
            <Outlet />
          </motion.section>
        </main>
      </div>
    </div>
  );
}
