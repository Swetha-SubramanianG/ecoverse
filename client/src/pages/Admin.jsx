import { BadgeCheck, Building2, Gift, Shield, Users } from 'lucide-react';
import { Section } from '../components/Cards.jsx';

export default function Admin() {
  const tools = [
    [Users, 'Manage Users', 'Create, suspend, and assign roles with school or department scope.'],
    [Building2, 'Manage Schools', 'Register schools, departments, classes, districts, and state mapping.'],
    [BadgeCheck, 'Badges & Certificates', 'Design certificate criteria and badge progression rules.'],
    [Gift, 'Rewards', 'Configure eco coins, awards, and leaderboard reward windows.'],
    [Shield, 'Security', 'Audit protected APIs, rate limits, file validation, and role permissions.']
  ];

  return (
    <Section title="Administration Workspace">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tools.map(([Icon, title, body]) => (
          <button key={title} className="rounded-2xl bg-white p-5 text-left shadow-soft transition hover:-translate-y-1 dark:bg-slate-800">
            <Icon className="text-green-600" size={30} />
            <h3 className="mt-4 text-lg font-black">{title}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{body}</p>
          </button>
        ))}
      </div>
    </Section>
  );
}
