import { FC } from 'react';
import { AxisChartData } from '../lib/mbtiCore';

type Props = {
  data: AxisChartData[];
  accentColor: string;
};

export const AxisBarChart: FC<Props> = ({ data, accentColor }) => (
  <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
    <p className="text-sm font-semibold text-slate-500">4軸バランス</p>
    <div className="mt-5 space-y-5">
      {data.map((axis) => (
        <div key={axis.axis}>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              {axis.leftLabel} {Math.round(axis.leftValue)}%
            </span>
            <span>
              {Math.round(axis.rightValue)}% {axis.rightLabel}
            </span>
          </div>
          <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-l-full"
              style={{ width: `${axis.leftValue}%`, backgroundColor: accentColor }}
            />
            <div
              className="h-full rounded-r-full bg-slate-300"
              style={{ width: `${axis.rightValue}%` }}
            />
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-700">{axis.axis}</p>
        </div>
      ))}
    </div>
  </div>
);
