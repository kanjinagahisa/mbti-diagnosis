import { FC } from 'react';
import { ResultHistoryEntry } from '../hooks/useMbtiFlow';

const formatTimestamp = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

type Props = {
  history: ResultHistoryEntry[];
};

export const HistoryList: FC<Props> = ({ history }) => {
  if (!history.length) return null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">診断履歴</p>
      <ul className="mt-4 space-y-3 text-sm text-slate-700">
        {history.map((entry) => (
          <li key={entry.timestamp} className="rounded-2xl border border-slate-100 px-4 py-3">
            <p className="font-semibold text-slate-900">
              {formatTimestamp(entry.timestamp)} ・ {entry.type}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              E:{Math.round(entry.scores.E)} / I:{Math.round(entry.scores.I)} ・ S:{Math.round(entry.scores.S)} / N:{Math.round(entry.scores.N)} ・ T:{Math.round(entry.scores.T)} / F:{Math.round(entry.scores.F)} ・ J:{Math.round(entry.scores.J)} / P:{Math.round(entry.scores.P)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
