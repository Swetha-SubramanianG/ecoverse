import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Leaf, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { demoUsers, roles } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedRole, setSelectedRole] = useState('Student');
  const [error, setError] = useState('');
  const selectedUser = useMemo(() => demoUsers.find((item) => item.role === selectedRole), [selectedRole]);
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      email: selectedUser.email,
      password: selectedUser.password,
      role: selectedRole
    }
  });

  if (user) return <Navigate to="/" replace />;

  const chooseRole = (role) => {
    const nextUser = demoUsers.find((item) => item.role === role);
    setSelectedRole(role);
    setError('');
    setValue('role', role);
    setValue('email', nextUser.email);
    setValue('password', nextUser.password);
  };

  const onSubmit = (values) => {
    const result = login(values);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate(location.state?.from?.pathname || '/', { replace: true });
  };

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <main className="gradient-grid min-h-screen px-4 py-6 text-slate-950 dark:text-white">
        <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl items-center">
          <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-green-600 text-white shadow-glow"><Leaf size={26} /></span>
                  <div>
                    <p className="text-2xl font-black tracking-tight">EcoVerse</p>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Smart India Hackathon platform</p>
                  </div>
                </div>
                <button onClick={toggleTheme} className="focus-ring rounded-xl bg-white px-4 py-2 text-sm font-black shadow-soft dark:bg-slate-800">
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-black text-green-700 dark:bg-green-900 dark:text-green-200">
                  <Sparkles size={16} /> AI powered gamified learning
                </span>
                <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Log in to turn eco learning into verified real-world impact.</h1>
                <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-slate-600 dark:text-slate-300">
                  Students complete missions, teachers verify proof, schools and government teams track sustainability outcomes, and AI helps personalize every step.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {['JWT secured', 'Role dashboards', 'Live analytics'].map((item) => (
                  <div key={item} className="glass rounded-2xl p-4 shadow-soft">
                    <CheckCircle2 className="text-green-600" />
                    <p className="mt-3 font-black">{item}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: 0.05 }} className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/80 sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-sm font-black text-green-700 dark:text-green-300"><ShieldCheck size={17} /> Secure Login</p>
                  <h2 className="mt-2 text-3xl font-black tracking-tight">Welcome back</h2>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Choose a role, use the demo credentials, and enter the live dashboard.</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-100">{selectedUser.avatar}</span>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {roles.map((role) => (
                  <button key={role} type="button" onClick={() => chooseRole(role)} className={`focus-ring rounded-xl px-3 py-2 text-sm font-black transition ${selectedRole === role ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'bg-slate-100 text-slate-700 hover:bg-green-100 dark:bg-slate-800 dark:text-slate-200'}`}>
                    {role}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <input type="hidden" {...register('role')} />
                <label className="block">
                  <span className="text-sm font-black">Email</span>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-800">
                    <Mail size={18} className="text-slate-400" />
                    <input {...register('email', { required: true })} className="focus-ring min-h-12 flex-1 bg-transparent font-semibold outline-none" />
                  </div>
                </label>
                <label className="block">
                  <span className="text-sm font-black">Password</span>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-800">
                    <Lock size={18} className="text-slate-400" />
                    <input {...register('password', { required: true })} type="password" className="focus-ring min-h-12 flex-1 bg-transparent font-semibold outline-none" />
                    <Eye size={18} className="text-slate-400" />
                  </div>
                </label>

                {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p>}

                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-black text-white shadow-glow">
                  Login as {watch('role')} <ArrowRight size={18} />
                </button>
              </form>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                <p className="text-sm font-black">Demo credentials</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {selectedUser.email} / {selectedUser.password}
                </p>
              </div>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
  );
}
