import { CheckCircle2, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProgressBar, Section } from '../components/Cards.jsx';
import { modules } from '../data/mockData.js';

export default function Learning() {
  return (
    <div className="space-y-6">
      <Section title="Interactive Learning Modules" action={<button className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white shadow-glow">Continue Path</button>}>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module, index) => (
            <motion.article key={module.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="overflow-hidden rounded-2xl bg-white shadow-soft dark:bg-slate-800">
              <img src={module.image} alt="" className="h-44 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-black">{module.title}</h3>
                  <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-900 dark:text-sky-200">{module.difficulty}</span>
                </div>
                <div className="mt-4"><ProgressBar value={module.progress} /></div>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{module.progress}% complete</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {module.topics.map((topic) => <span key={topic} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold dark:bg-slate-700">{topic}</span>)}
                </div>
                <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 font-bold text-white dark:bg-white dark:text-slate-950">
                  <PlayCircle size={18} /> Start Lesson
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section title="Certificate Path">
        <div className="grid gap-4 md:grid-cols-3">
          {['Eco Explorer', 'Climate Defender', 'Sustainability Leader'].map((cert) => (
            <div key={cert} className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-green-50 to-sky-50 p-4 dark:from-slate-800 dark:to-slate-900">
              <CheckCircle2 className="text-green-600" />
              <div>
                <p className="font-black">{cert}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Unlocks after lessons, quiz score, and verified impact.</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
