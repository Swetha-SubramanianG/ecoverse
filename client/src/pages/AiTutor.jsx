import { Bot, Calculator, FileText, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/Cards.jsx';

const prompts = [
  'Explain climate change for class 8 with a simple activity.',
  'Generate a 5 question quiz on water conservation.',
  'Estimate my weekly carbon footprint from commute and electricity.',
  'Recommend missions for a school eco club this month.'
];

export default function AiTutor() {
  const [messages, setMessages] = useState([{ from: 'ai', text: 'Hi, I am your Eco Tutor. Ask me for lessons, quizzes, carbon calculations, reports, or personalized missions.' }]);
  const [input, setInput] = useState('');

  const send = (text = input) => {
    if (!text.trim()) return;
    setMessages((current) => [...current, { from: 'user', text }, { from: 'ai', text: `Here is an actionable plan: start with one measurable habit, record proof, compare impact, and convert it into XP. For "${text}", I would create a short lesson, one field activity, and a reflection quiz.` }]);
    setInput('');
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Section title="AI Eco Tutor">
        <div className="flex h-[560px] flex-col rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {messages.map((message, index) => (
              <div key={`${message.text}-${index}`} className={`flex ${message.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm font-medium ${message.from === 'user' ? 'bg-green-600 text-white' : 'bg-white text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-100'}`}>{message.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && send()} className="focus-ring flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900" placeholder="Ask EcoVerse AI..." />
            <button onClick={() => send()} className="grid h-12 w-12 place-items-center rounded-xl bg-green-600 text-white"><Send size={18} /></button>
          </div>
        </div>
      </Section>

      <div className="space-y-6">
        <Section title="AI Tools">
          <div className="space-y-3">
            {[
              [Bot, 'Personalized Learning', 'Adapts module difficulty from quiz and challenge history.'],
              [Calculator, 'Carbon Calculator', 'Estimates CO2, water, plastic, and energy savings.'],
              [FileText, 'Report Generator', 'Builds teacher, NGO, and government PDF summaries.'],
              [Sparkles, 'Quiz Generator', 'Creates leveled questions from lesson objectives.']
            ].map(([Icon, title, body]) => (
              <div key={title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <Icon className="text-green-600" />
                <p className="mt-2 font-black">{title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Try Prompts">
          <div className="space-y-2">
            {prompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)} className="w-full rounded-xl bg-white p-3 text-left text-sm font-bold shadow-sm dark:bg-slate-800">{prompt}</button>)}
          </div>
        </Section>
      </div>
    </div>
  );
}
