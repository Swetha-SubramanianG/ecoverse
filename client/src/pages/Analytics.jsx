import { Line, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, RadialLinearScale, CategoryScale, LinearScale, Filler, Tooltip, Legend } from 'chart.js';
import { Section } from '../components/Cards.jsx';

ChartJS.register(LineElement, PointElement, RadialLinearScale, CategoryScale, LinearScale, Filler, Tooltip, Legend);

export default function Analytics() {
  const line = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Carbon saved', data: [18, 44, 66, 103, 151, 210], borderColor: '#16A34A', backgroundColor: 'rgba(22,163,74,.12)', fill: true, tension: 0.35 },
      { label: 'Plastic reduced', data: [8, 21, 39, 58, 84, 121], borderColor: '#0EA5E9', backgroundColor: 'rgba(14,165,233,.10)', fill: true, tension: 0.35 }
    ]
  };
  const radar = {
    labels: ['Learning', 'Challenges', 'Quizzes', 'Streak', 'Teamwork', 'Impact'],
    datasets: [{ label: 'Eco Score', data: [86, 72, 91, 64, 77, 83], backgroundColor: 'rgba(22,163,74,.18)', borderColor: '#16A34A' }]
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Section title="Sustainability Tracking">
          <Line data={line} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </Section>
        <Section title="Eco Competency Radar">
          <Radar data={radar} options={{ plugins: { legend: { display: false } }, scales: { r: { beginAtZero: true, max: 100 } } }} />
        </Section>
      </div>
      <Section title="Report Insights">
        <div className="grid gap-4 md:grid-cols-4">
          {['District carbon reduction up 22%', '87% challenge proof approval rate', 'Top SDG focus: Climate Action', '216 certificates issued'].map((item) => (
            <div key={item} className="rounded-2xl bg-slate-50 p-5 font-black dark:bg-slate-800">{item}</div>
          ))}
        </div>
      </Section>
    </div>
  );
}
