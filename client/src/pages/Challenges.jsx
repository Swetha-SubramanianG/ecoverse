import { ImagePlus, MapPin, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Section } from '../components/Cards.jsx';
import { challenges } from '../data/mockData.js';

export default function Challenges() {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = () => reset();

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Section title="Submit Real-World Proof">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <label className="block">
            <span className="text-sm font-bold">Challenge</span>
            <select {...register('challenge')} className="focus-ring mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-700 dark:bg-slate-800">
              {challenges.map((challenge) => <option key={challenge.title}>{challenge.title}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-bold">Impact notes</span>
            <textarea {...register('notes')} className="focus-ring mt-2 min-h-28 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 dark:border-slate-700 dark:bg-slate-800" placeholder="Describe what you did, where, and who participated." />
          </label>
          <div className="rounded-2xl border-2 border-dashed border-green-300 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-950/30">
            <ImagePlus className="mx-auto text-green-600" size={34} />
            <p className="mt-2 font-black">Upload image proof</p>
            <input {...register('proof')} type="file" className="mt-4 w-full text-sm" />
          </div>
          <button className="w-full rounded-xl bg-green-600 px-4 py-3 font-black text-white shadow-glow">Submit for Verification</button>
        </form>
      </Section>

      <Section title="Eco Challenge Board">
        <div className="grid gap-4 md:grid-cols-2">
          {challenges.map((challenge) => (
            <article key={challenge.title} className="rounded-2xl bg-white p-5 shadow-soft dark:bg-slate-800">
              <div className="flex justify-between gap-3">
                <h3 className="text-lg font-black">{challenge.title}</h3>
                <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-black text-yellow-700">+{challenge.xp} XP</span>
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><ShieldCheck size={16} /> {challenge.status}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin size={16} /> {challenge.impact}</p>
              <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm font-semibold dark:bg-slate-900">{challenge.proof}</p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
