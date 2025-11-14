import { FC } from 'react';
import { AnswerMap, MbtiQuestion } from '../lib/mbtiCore';

type Props = {
  questions: MbtiQuestion[];
  answers: AnswerMap;
  onSelect: (questionId: number, value: number) => void;
};

const likertOptions = [
  { value: 1, label: '全くそう思わない', className: 'bg-sky-100 text-sky-600 border-sky-200' },
  { value: 2, label: 'あまりそう思わない', className: 'bg-sky-50 text-sky-500 border-sky-100' },
  { value: 3, label: 'どちらともいえない', className: 'bg-violet-50 text-violet-500 border-violet-100' },
  { value: 4, label: 'まあそう思う', className: 'bg-pink-50 text-pink-500 border-pink-100' },
  { value: 5, label: 'とてもそう思う', className: 'bg-rose-100 text-rose-600 border-rose-200' },
];

export const QuestionList: FC<Props> = ({ questions, answers, onSelect }) => (
  <div className="space-y-6">
    {questions.map((question) => {
      const selected = answers[question.id];
      return (
        <div key={question.id} className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Q{question.id}</p>
          <p className="mt-2 text-lg font-medium text-slate-900">{question.text}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-5">
            {likertOptions.map((option) => {
              const isActive = selected === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onSelect(question.id, option.value)}
                  className={`rounded-xl border px-3 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                    option.className
                  } ${isActive ? 'ring-2 ring-offset-2 ring-indigo-400 border-transparent' : 'opacity-90 hover:opacity-100'}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      );
    })}
  </div>
);
