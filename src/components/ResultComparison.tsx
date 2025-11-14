import { FC } from 'react';
import { MbtiResultKey, MbtiPole } from '../lib/mbtiCore';
import { ResultHistoryEntry } from '../hooks/useMbtiFlow';

const poles: MbtiPole[] = ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'];

type Props = {
  current: MbtiResultKey;
  history: ResultHistoryEntry[];
};

export const ResultComparison: FC<Props> = ({ current, history }) => {
  const previous = history[1];
  if (!previous) return null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">直近結果との比較</p>
      <p className="text-xs text-slate-400">{previous.type}（{previous.timestamp.slice(0, 16).replace('T', ' ')}）と比較</p>
      <div className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-2">
        {poles.map((pole) => {
          const diff = Math.round(current.scores[pole] - previous.scores[pole]);
          const sign = diff > 0 ? '+' : diff < 0 ? '−' : '±';
          const displayDiff = diff === 0 ? '変化なし' : `${sign}${Math.abs(diff)}pt`;
          return (
            <div key={pole} className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
              <span className="font-semibold">{pole}</span>
              <span className={diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-rose-600' : 'text-slate-500'}>{displayDiff}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
