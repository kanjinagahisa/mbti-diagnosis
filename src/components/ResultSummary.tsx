import { FC } from 'react';
import { AccentTag, MbtiResultKey } from '../lib/mbtiCore';
import { mbtiProfiles } from '../data/mbtiProfiles';

const accentLabelMap: Record<AccentTag, string> = {
  super_introvert: '内向性が際立つ傾向',
  super_extrovert: '外向性が際立つ傾向',
  super_sensing: '五感重視の傾向',
  super_intuitive: '直感重視の傾向',
  super_think: '論理重視の傾向',
  super_feel: '共感重視の傾向',
  super_judging: '計画重視の傾向',
  super_perceiving: '柔軟性重視の傾向',
  balanced: 'バランス型',
};

type Props = {
  result: MbtiResultKey;
};

export const ResultSummary: FC<Props> = ({ result }) => {
  const profile = mbtiProfiles[result.type];
  const variant = profile?.variants[result.accent] ?? profile?.variants.balanced;
  if (!profile || !variant) return null;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white/90 p-6 shadow-sm">
        <p className="text-sm font-semibold text-slate-500">診断結果</p>
        <div
          className="mt-3 rounded-3xl p-6 text-white shadow-inner"
          style={{ background: `linear-gradient(135deg, ${profile.color}, #f472b6)` }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em]">{result.type}</p>
          <h2 className="mt-2 text-3xl font-black">{profile.label}</h2>
          <p className="mt-3 text-lg font-semibold">{variant.tagline}</p>
          <p className="mt-4 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
            {accentLabelMap[result.accent]}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
          <p className="text-sm font-semibold text-emerald-700">強み BEST3</p>
          <ul className="mt-3 space-y-2 text-sm text-emerald-900">
            {variant.strengths.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
          <p className="text-sm font-semibold text-rose-700">弱み・気をつけたい点</p>
          <ul className="mt-3 space-y-2 text-sm text-rose-900">
            {variant.weaknesses.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white/90 p-6">
        <p className="text-sm font-semibold text-slate-500">相性の良いタイプ</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {variant.goodMatches.map((match) => (
            <div key={match.type} className="rounded-2xl border border-slate-100 p-4">
              <p className="text-sm font-bold text-slate-900">{match.type}</p>
              <p className="text-sm text-slate-600">{match.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
          <p className="text-sm font-semibold text-indigo-600">向いている仕事の傾向</p>
          <p className="mt-2 text-sm text-indigo-900">{variant.careers}</p>
        </div>
        <div className="rounded-2xl border border-pink-100 bg-pink-50/70 p-5">
          <p className="text-sm font-semibold text-pink-600">人間関係の特徴</p>
          <p className="mt-2 text-sm text-pink-900">{variant.relationships}</p>
        </div>
      </div>
    </section>
  );
};
