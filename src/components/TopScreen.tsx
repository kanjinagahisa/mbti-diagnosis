import { FC } from 'react';

type Props = {
  onStart: () => void;
};

export const TopScreen: FC<Props> = ({ onStart }) => (
  <section className="mx-auto max-w-3xl space-y-6 rounded-2xl bg-white/80 p-8 shadow-sm">
    <p className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600">
      日本語版 MBTI診断
    </p>
    <header className="space-y-3">
      <h1 className="text-3xl font-bold text-slate-900">あなたのタイプを10分でチェック</h1>
      <p className="text-slate-600">
        60問に答えて、自分のMBTIタイプを詳しく知りましょう。診断後は棒グラフ・タイプマップ・PDF保存・過去結果との比較まで、スマホだけで完結します。
      </p>
    </header>
    <ul className="grid gap-3 text-sm text-slate-600 md:grid-cols-2">
      <li className="rounded-xl border border-slate-200 bg-white/70 p-4">
        <p className="font-semibold text-slate-900">所要時間</p>
        <p>約8〜10分（全10ページ）</p>
      </li>
      <li className="rounded-xl border border-slate-200 bg-white/70 p-4">
        <p className="font-semibold text-slate-900">回答形式</p>
        <p>5段階リッカートで直感的に選ぶだけ</p>
      </li>
    </ul>
    <button
      onClick={onStart}
      className="w-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-95"
    >
      診断をはじめる
    </button>
    <p className="text-center text-xs text-slate-400">※診断結果はブラウザのローカルにのみ保存されます。</p>
  </section>
);
