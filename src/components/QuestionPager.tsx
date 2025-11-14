import { FC, ReactNode, useState } from 'react';

type Props = {
  page: number;
  totalPages: number;
  progressPercent: number;
  answeredCount: number;
  currentPageAnswered: number;
  isCurrentPageCompleted: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
  children: ReactNode;
};

export const QuestionPager: FC<Props> = ({
  page,
  totalPages,
  progressPercent,
  answeredCount,
  currentPageAnswered,
  isCurrentPageCompleted,
  onPrev,
  onNext,
  onSubmit,
  children,
}) => {
  const [showValidation, setShowValidation] = useState(false);
  const isLastPage = page === totalPages;

  const handleNext = () => {
    if (!isCurrentPageCompleted) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    onNext();
  };

  const handleSubmit = () => {
    if (!isCurrentPageCompleted) {
      setShowValidation(true);
      return;
    }
    onSubmit();
  };

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-500">
              {page} / {totalPages}ページ
            </p>
            <p className="text-2xl font-bold text-slate-900">進捗 {answeredCount} / 60問</p>
          </div>
          <p className="text-sm text-slate-500">このページの回答済み: {currentPageAnswered} / 6問</p>
        </div>
        <div className="mt-4 h-3 rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {children}

      <div className="space-y-3">
        {showValidation && !isCurrentPageCompleted && (
          <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
            すべての設問を選んでから進んでください。
          </p>
        )}
        <div className="flex gap-3">
          <button
            onClick={onPrev}
            disabled={page === 1}
            className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
          >
            前へ
          </button>
          {isLastPage ? (
            <button
              onClick={handleSubmit}
              className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-3 font-semibold text-white shadow-md"
            >
              結果を見る
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 rounded-2xl bg-indigo-500 px-4 py-3 font-semibold text-white shadow-md"
            >
              次へ
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
