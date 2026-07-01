import { BookOpenCheck, CheckCircle2, Loader2, Plus, Send, TimerReset, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Section } from '../components/Cards.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';

const defaultQuestionRows = [0, 1, 2];

export default function Quiz() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [subject, setSubject] = useState('All');
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const quizQuery = useQuery({
    queryKey: ['quizzes', subject],
    queryFn: async () => {
      const response = await api.get('/quizzes', { params: subject === 'All' ? {} : { subject } });
      return response.data;
    }
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post(`/quizzes/${activeQuiz._id}/submit`, {
        answers: activeQuiz.questions.map((question, index) => answers[index] || '')
      });
      return response.data;
    },
    onSuccess: (data) => setResult(data)
  });

  const quizzes = quizQuery.data?.data || [];
  const subjects = ['All', ...(quizQuery.data?.subjects || [])];
  const isTeacher = ['Teacher', 'School Administrator'].includes(user.role);
  const isStudent = user.role === 'Student';

  const scorePreview = useMemo(() => {
    if (!activeQuiz) return 0;
    return activeQuiz.questions.filter((_, index) => answers[index]).length;
  }, [activeQuiz, answers]);

  const openQuiz = async (quiz) => {
    const response = await api.get(`/quizzes/${quiz._id}`);
    setActiveQuiz(response.data.data);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {isTeacher && <TeacherQuizBuilder onCreated={() => queryClient.invalidateQueries({ queryKey: ['quizzes'] })} />}

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Section
          title="Subject Based Quiz Library"
          action={quizQuery.isFetching ? <Loader2 className="animate-spin text-green-600" size={18} /> : <span className="rounded-xl bg-green-100 px-3 py-2 text-sm font-black text-green-700 dark:bg-green-900 dark:text-green-200">{quizzes.length} quizzes</span>}
        >
          <div className="mb-4 flex gap-2 overflow-x-auto">
            {subjects.map((item) => (
              <button key={item} onClick={() => setSubject(item)} className={`shrink-0 rounded-xl px-3 py-2 text-sm font-black ${subject === item ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                {item}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {quizzes.map((quiz) => (
              <button key={quiz._id} onClick={() => openQuiz(quiz)} className="w-full rounded-2xl bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:bg-slate-800">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-black">{quiz.title}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{quiz.subject} · {quiz.module} · {quiz.classLevel}</p>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-700">+{quiz.xpReward} XP</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-700">{quiz.questions.length} questions</span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-700">{Math.round(quiz.timeLimitSeconds / 60)} min</span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-700">By {quiz.createdByName || 'Teacher'}</span>
                </div>
              </button>
            ))}
            {!quizQuery.isLoading && quizzes.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
                <BookOpenCheck className="mx-auto text-green-600" size={36} />
                <p className="mt-3 font-black">No quizzes in this subject yet</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Teacher-created quizzes will appear here instantly.</p>
              </div>
            )}
          </div>
        </Section>

        <Section title={activeQuiz ? activeQuiz.title : 'Attempt Quiz'}>
          {!activeQuiz && (
            <div className="grid min-h-80 place-items-center rounded-2xl bg-slate-50 p-8 text-center dark:bg-slate-800">
              <div>
                <BookOpenCheck className="mx-auto text-green-600" size={42} />
                <p className="mt-4 text-xl font-black">Select a subject quiz</p>
                <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">Students attempt teacher-created quizzes here. Teachers can preview the same quiz library after creating one.</p>
              </div>
            </div>
          )}

          {activeQuiz && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                <div>
                  <p className="font-black">{activeQuiz.subject}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{activeQuiz.module} · {activeQuiz.classLevel}</p>
                </div>
                <span className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-black dark:bg-slate-900"><TimerReset size={16} /> {Math.round(activeQuiz.timeLimitSeconds / 60)} min</span>
              </div>

              {activeQuiz.questions.map((item, index) => (
                <div key={`${item.question}-${index}`} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">
                  <p className="font-black">{index + 1}. {item.question}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {item.options.map((option) => {
                      const selected = answers[index] === option;
                      const correctAfterSubmit = result?.correctAnswers?.[index] === option;
                      const wrongAfterSubmit = result && selected && !correctAfterSubmit;
                      return (
                        <button key={option} disabled={!isStudent || Boolean(result)} onClick={() => setAnswers({ ...answers, [index]: option })} className={`rounded-xl border px-4 py-3 text-left font-semibold transition disabled:cursor-not-allowed ${correctAfterSubmit ? 'border-green-500 bg-green-100 text-green-800' : wrongAfterSubmit ? 'border-red-400 bg-red-50 text-red-700' : selected ? 'border-sky-500 bg-sky-50 dark:bg-sky-950' : 'border-slate-200 bg-white hover:border-green-300 dark:border-slate-700 dark:bg-slate-900'}`}>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {result?.correctAnswers?.[index] && <p className="mt-3 text-sm font-bold text-slate-500 dark:text-slate-400">Correct answer: {result.correctAnswers[index]}</p>}
                </div>
              ))}

              <div className="rounded-2xl bg-gradient-to-br from-green-600 to-sky-500 p-5 text-white shadow-glow">
                <Zap size={30} />
                <p className="mt-4 text-3xl font-black">{result ? `${result.score}/${result.total}` : `${scorePreview}/${activeQuiz.questions.length}`}</p>
                <p className="mt-1 text-sm font-semibold text-white/85">{result ? `${result.percentage}% score · ${result.xpAwarded} XP awarded by backend` : 'Select answers and submit to backend for scoring.'}</p>
                {isStudent ? (
                  <button disabled={submitMutation.isPending || Boolean(result)} onClick={() => submitMutation.mutate()} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-black text-slate-950 disabled:opacity-60">
                    {submitMutation.isPending ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />} Submit Quiz
                  </button>
                ) : (
                  <p className="mt-4 rounded-xl bg-white/15 p-3 text-sm font-bold">Teacher preview mode. Login as Student to attempt and submit.</p>
                )}
              </div>
            </div>
          )}
        </Section>
      </div>
    </div>
  );
}

function TeacherQuizBuilder({ onCreated }) {
  const [serverMessage, setServerMessage] = useState('');
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: 'Biodiversity and Forests Quiz',
      subject: 'Biology',
      module: 'Biodiversity',
      classLevel: 'Class 9',
      timeLimitSeconds: 600,
      xpReward: 150,
      questions: [
        { question: 'What does biodiversity mean?', optionA: 'Variety of living organisms', optionB: 'Only forest trees', optionC: 'Only domestic animals', optionD: 'Air pressure', answer: 'Variety of living organisms', difficulty: 'Easy', explanation: 'Biodiversity includes the variety of plants, animals, and microorganisms.' },
        { question: 'Which activity protects forest ecosystems?', optionA: 'Planting native trees', optionB: 'Dumping plastic', optionC: 'Illegal logging', optionD: 'Burning leaves daily', answer: 'Planting native trees', difficulty: 'Easy', explanation: 'Native trees support local habitats and ecological balance.' },
        { question: 'Why are pollinators important?', optionA: 'They help plants reproduce', optionB: 'They increase plastic waste', optionC: 'They stop rainfall', optionD: 'They consume electricity', answer: 'They help plants reproduce', difficulty: 'Medium', explanation: 'Pollinators move pollen and help many plants produce fruits and seeds.' }
      ]
    }
  });

  const createMutation = useMutation({
    mutationFn: async (values) => {
      const payload = {
        title: values.title,
        subject: values.subject,
        module: values.module,
        classLevel: values.classLevel,
        timeLimitSeconds: Number(values.timeLimitSeconds),
        xpReward: Number(values.xpReward),
        questions: values.questions.map((item) => ({
          question: item.question,
          options: [item.optionA, item.optionB, item.optionC, item.optionD],
          answer: item.answer,
          difficulty: item.difficulty,
          explanation: item.explanation
        }))
      };
      const response = await api.post('/quizzes', payload);
      return response.data.data;
    },
    onSuccess: (quiz) => {
      setServerMessage(`${quiz.title} was created on the backend and is available to students.`);
      onCreated();
      reset();
    },
    onError: (error) => {
      setServerMessage(error.response?.data?.message || 'Could not create quiz. Please check the fields.');
    }
  });

  return (
    <Section title="Teacher Quiz Creator" action={<span className="rounded-xl bg-sky-100 px-3 py-2 text-sm font-black text-sky-700 dark:bg-sky-900 dark:text-sky-200">Backend connected</span>}>
      <form onSubmit={handleSubmit((values) => createMutation.mutate(values))} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Quiz title" input={<input {...register('title', { required: true })} className="form-input" />} />
          <Field label="Subject" input={<input {...register('subject', { required: true })} className="form-input" />} />
          <Field label="Module" input={<input {...register('module', { required: true })} className="form-input" />} />
          <Field label="Class level" input={<input {...register('classLevel', { required: true })} className="form-input" />} />
          <Field label="Time limit seconds" input={<input type="number" {...register('timeLimitSeconds', { required: true })} className="form-input" />} />
          <Field label="XP reward" input={<input type="number" {...register('xpReward', { required: true })} className="form-input" />} />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {defaultQuestionRows.map((row) => (
            <div key={row} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="mb-3 flex items-center gap-2 font-black"><Plus size={17} /> Question {row + 1}</p>
              <div className="space-y-3">
                <input {...register(`questions.${row}.question`, { required: true })} className="form-input" />
                <input {...register(`questions.${row}.optionA`, { required: true })} className="form-input" />
                <input {...register(`questions.${row}.optionB`, { required: true })} className="form-input" />
                <input {...register(`questions.${row}.optionC`, { required: true })} className="form-input" />
                <input {...register(`questions.${row}.optionD`, { required: true })} className="form-input" />
                <input {...register(`questions.${row}.answer`, { required: true })} className="form-input" />
                <select {...register(`questions.${row}.difficulty`)} className="form-input">
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
                <textarea {...register(`questions.${row}.explanation`)} className="form-input min-h-20" />
              </div>
            </div>
          ))}
        </div>

        {serverMessage && <p className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-black text-green-700 dark:bg-green-950 dark:text-green-200"><CheckCircle2 size={18} /> {serverMessage}</p>}

        <button disabled={createMutation.isPending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-black text-white shadow-glow disabled:opacity-60 md:w-auto">
          {createMutation.isPending ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />} Create Subject Quiz
        </button>
      </form>
    </Section>
  );
}

function Field({ label, input }) {
  return (
    <label className="block">
      <span className="text-sm font-black">{label}</span>
      <div className="mt-2">{input}</div>
    </label>
  );
}
