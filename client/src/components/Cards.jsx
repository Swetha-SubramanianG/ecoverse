import { motion } from 'framer-motion';

export function StatCard({ label, value, delta, color }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="glass rounded-2xl p-5 shadow-soft">
      <span className={`mb-5 block h-2 w-14 rounded-full ${color}`} />
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <h3 className="text-3xl font-black tracking-tight">{value}</h3>
        <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-200">{delta}</span>
      </div>
    </motion.div>
  );
}

export function Section({ title, action, children }) {
  return (
    <section className="rounded-2xl border border-white/70 bg-white/75 p-5 shadow-soft backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/75">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-black tracking-tight">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ProgressBar({ value }) {
  return (
    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700">
      <div className="h-2 rounded-full bg-gradient-to-r from-green-500 to-sky-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function EmptyState({ icon: Icon, title, body }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <Icon className="mb-3 text-green-600" size={36} />
      <h3 className="font-black">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">{body}</p>
    </div>
  );
}
