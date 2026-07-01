import { Award, CalendarCheck, Medal, Sparkles } from 'lucide-react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { Section, StatCard } from '../components/Cards.jsx';
import { activities, challenges, dashboardCopy, leaderboards, stats } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard() {
  const { user } = useAuth();
  const roleCards = dashboardCopy[user.role] || dashboardCopy.Student;

  const impactData = {
    labels: ['Water', 'Energy', 'Plastic', 'Trees'],
    datasets: [{ label: 'Impact', data: [72, 58, 81, 64], backgroundColor: ['#0EA5E9', '#FACC15', '#16A34A', '#22C55E'], borderRadius: 8 }]
  };
  const progressData = {
    labels: ['Lessons', 'Quizzes', 'Challenges'],
    datasets: [{ data: [48, 29, 23], backgroundColor: ['#16A34A', '#0EA5E9', '#FACC15'], borderWidth: 0 }]
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => <StatCard key={item.label} {...item} />)}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Section title={`${user.role} Command Center`} action={<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-900 dark:text-green-200">Live</span>}>
          <div className="grid gap-4 sm:grid-cols-2">
            {roleCards.map((card, index) => {
              const Icon = [CalendarCheck, Sparkles, Award, Medal][index % 4];
              return (
                <div key={card} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <Icon className="mb-4 text-green-600" size={28} />
                  <h3 className="font-black">{card}</h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Track decisions, approvals, progress, and reward outcomes from one focused workspace.</p>
                </div>
              );
            })}
          </div>
        </Section>

        <Section title="Learning Mix">
          <div className="mx-auto max-w-xs">
            <Doughnut data={progressData} options={{ plugins: { legend: { position: 'bottom' } }, cutout: '68%' }} />
          </div>
        </Section>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Section title="Impact Analytics">
          <Bar data={impactData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />
        </Section>
        <Section title="Review Queue">
          <div className="space-y-3">
            {challenges.map((challenge) => (
              <div key={challenge.title} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex justify-between gap-3">
                  <p className="font-bold">{challenge.title}</p>
                  <span className="text-xs font-black text-green-600">+{challenge.xp} XP</span>
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{challenge.status} · {challenge.impact}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section title="Leaderboard">
          <div className="space-y-3">
            {leaderboards.map((row) => (
              <div key={row.rank} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-green-600 font-black text-white">{row.rank}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{row.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{row.badge}</p>
                </div>
                <p className="font-black">{row.score.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section title="Live Activity">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {activities.map((activity) => (
            <div key={`${activity.user}-${activity.time}`} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="font-bold">{activity.user}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{activity.action}</p>
              <p className="mt-3 text-xs font-bold text-green-600">{activity.time} · +{activity.xp} XP</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
