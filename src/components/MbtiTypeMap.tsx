import { FC } from 'react';
import { MbtiMapPoint, mbtiMapPositions } from '../lib/mbtiCore';

type Props = {
  userPoint: MbtiMapPoint;
  accentColor: string;
};

export const MbtiTypeMap: FC<Props> = ({ userPoint, accentColor }) => (
  <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
    <p className="text-sm font-semibold text-slate-500">タイプ距離マップ</p>
    <div className="relative mt-4 h-72 w-full rounded-3xl border border-dashed border-slate-200 bg-slate-50">
      <div className="absolute inset-0 flex flex-col">
        <div className="flex-1 border-b border-dashed border-slate-200" />
        <div className="flex-1 border-b border-dashed border-slate-200" />
        <div className="flex-1 border-b border-dashed border-slate-200" />
        <div className="flex-1" />
      </div>
      <div className="absolute inset-0 flex">
        <div className="flex-1 border-r border-dashed border-slate-200" />
        <div className="flex-1 border-r border-dashed border-slate-200" />
        <div className="flex-1 border-r border-dashed border-slate-200" />
        <div className="flex-1" />
      </div>
      {mbtiMapPositions.map((point) => (
        <div
          key={point.type}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-[10px] font-semibold text-slate-500"
          style={{ left: `${point.x}%`, top: `${100 - point.y}%` }}
        >
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span>{point.type}</span>
        </div>
      ))}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
        style={{ left: `${userPoint.x}%`, top: `${100 - userPoint.y}%` }}
      >
        <div
          className="mx-auto h-6 w-6 rounded-full border-4 border-white shadow-lg"
          style={{ backgroundColor: accentColor }}
        />
        <p className="mt-1 text-xs font-bold text-slate-900">あなた</p>
      </div>
      <p className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">E</p>
      <p className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">I</p>
      <p className="absolute left-1/2 top-3 -translate-x-1/2 text-xs font-semibold text-slate-500">N</p>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-slate-500">S</p>
    </div>
  </div>
);
