export type MbtiDimension = 'EI' | 'SN' | 'TF' | 'JP';
export type MbtiPole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type MbtiType =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export type MbtiQuestion = {
  id: number;
  page: number;
  text: string;
  dimension: MbtiDimension;
  pole: MbtiPole;
};

export type AnswerMap = Record<number, number>;

export type MbtiScores = Record<MbtiPole, number>;

export type AccentTag =
  | 'super_introvert'
  | 'super_extrovert'
  | 'super_sensing'
  | 'super_intuitive'
  | 'super_think'
  | 'super_feel'
  | 'super_judging'
  | 'super_perceiving'
  | 'balanced';

export type AxisChartData = {
  axis: MbtiDimension;
  leftLabel: string;
  rightLabel: string;
  leftValue: number;
  rightValue: number;
};

export type MbtiMapPoint = {
  type: MbtiType;
  x: number;
  y: number;
};

const poleList: MbtiPole[] = ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'];

const rawQuestions: Array<Omit<MbtiQuestion, 'id' | 'page'>> = [
  { text: '初対面の場では自分から会話を切り出すことが多い。', dimension: 'EI', pole: 'E' },
  { text: '一人で過ごす時間がエネルギー補給になる。', dimension: 'EI', pole: 'I' },
  { text: '数字や具体的なデータをもとに判断したい。', dimension: 'SN', pole: 'S' },
  { text: 'ひらめいたアイデアをすぐ共有したくなる。', dimension: 'SN', pole: 'N' },
  { text: '迷ったら論理的な正しさを優先する。', dimension: 'TF', pole: 'T' },
  { text: '人の感情を傷つけないよう慎重に言葉を選ぶ。', dimension: 'TF', pole: 'F' },
  { text: '予定は細かく決めないと落ち着かない。', dimension: 'JP', pole: 'J' },
  { text: '状況に合わせて計画を柔軟に変えるのが得意だ。', dimension: 'JP', pole: 'P' },
  { text: '熱気のある場にいると気分が上がる。', dimension: 'EI', pole: 'E' },
  { text: '大勢の雑談よりも少人数の深い会話が好きだ。', dimension: 'EI', pole: 'I' },
  { text: '結果よりも過程を丁寧に確認することが大切だと思う。', dimension: 'SN', pole: 'S' },
  { text: '未来の可能性について考えるとワクワクする。', dimension: 'SN', pole: 'N' },
  { text: '議論では感情よりも筋道の通った主張を重視する。', dimension: 'TF', pole: 'T' },
  { text: '誰かが困っているとすぐに助け舟を出したくなる。', dimension: 'TF', pole: 'F' },
  { text: 'ToDoリストで進捗を管理するのが習慣だ。', dimension: 'JP', pole: 'J' },
  { text: '締切直前の追い込みで力を発揮しがちだ。', dimension: 'JP', pole: 'P' },
  { text: 'グループをまとめる役割を自然と引き受ける。', dimension: 'EI', pole: 'E' },
  { text: '考えを整理してから発言したいタイプだ。', dimension: 'EI', pole: 'I' },
  { text: '経験済みの方法を繰り返すほうが安心できる。', dimension: 'SN', pole: 'S' },
  { text: '抽象的な概念を組み合わせて新しい発想を生みたい。', dimension: 'SN', pole: 'N' },
  { text: '感情に流されずフェアに判断する自信がある。', dimension: 'TF', pole: 'T' },
  { text: '周囲の雰囲気が険しくなるとすぐに気づく。', dimension: 'TF', pole: 'F' },
  { text: '旅のしおりを事前に細かく作り込みたい。', dimension: 'JP', pole: 'J' },
  { text: 'その場のノリで予定を変えても楽しめる。', dimension: 'JP', pole: 'P' },
  { text: '仲間を集めてイベントを企画するのが好きだ。', dimension: 'EI', pole: 'E' },
  { text: '通知は必要なとき以外ミュートしておきたい。', dimension: 'EI', pole: 'I' },
  { text: '手触りや匂いなど五感の情報を大切にする。', dimension: 'SN', pole: 'S' },
  { text: '無関係に見える事柄の関連性を考える癖がある。', dimension: 'SN', pole: 'N' },
  { text: '建設的な批評を受けるとやる気が出る。', dimension: 'TF', pole: 'T' },
  { text: '誰かを励ます言葉を自然と探してしまう。', dimension: 'TF', pole: 'F' },
  { text: '早めに決断して残り時間は仕上げに充てたい。', dimension: 'JP', pole: 'J' },
  { text: '状況が動いている方がむしろ集中できる。', dimension: 'JP', pole: 'P' },
  { text: '沈黙が続くとつい話題を提供してしまう。', dimension: 'EI', pole: 'E' },
  { text: 'メールやメッセージはじっくり考えて返す。', dimension: 'EI', pole: 'I' },
  { text: 'ルールや手順を守ることが安心につながる。', dimension: 'SN', pole: 'S' },
  { text: '大枠を捉えてから細部を埋める方が動きやすい。', dimension: 'SN', pole: 'N' },
  { text: '複数の選択肢を比較して最適解を探すのが得意だ。', dimension: 'TF', pole: 'T' },
  { text: '誰かが認められている姿を見ると自分も嬉しい。', dimension: 'TF', pole: 'F' },
  { text: '机やファイルなど身の回りをきちんと整えたい。', dimension: 'JP', pole: 'J' },
  { text: '予定が空くと新しいことを入れたくなる。', dimension: 'JP', pole: 'P' },
  { text: '話しているうちにアイデアが洗練されていく。', dimension: 'EI', pole: 'E' },
  { text: '長文を書く方が口頭よりも正確に伝えられる。', dimension: 'EI', pole: 'I' },
  { text: '実績や証拠を確認してから挑戦したい。', dimension: 'SN', pole: 'S' },
  { text: '直感的に面白そうだと感じたらすぐ動く。', dimension: 'SN', pole: 'N' },
  { text: '率直なフィードバックを求める方だ。', dimension: 'TF', pole: 'T' },
  { text: '対立が起きたら橋渡し役に回りたくなる。', dimension: 'TF', pole: 'F' },
  { text: '計画通りに一日が進むと達成感がある。', dimension: 'JP', pole: 'J' },
  { text: '突発的な誘いにもノリよく乗る方だ。', dimension: 'JP', pole: 'P' },
  { text: '人と一緒に作業すると集中力が高まる。', dimension: 'EI', pole: 'E' },
  { text: '疲れたときは静かな場所で充電したい。', dimension: 'EI', pole: 'I' },
  { text: '現実的な制約を把握してから提案を練る。', dimension: 'SN', pole: 'S' },
  { text: '未知の組み合わせを試す実験が好きだ。', dimension: 'SN', pole: 'N' },
  { text: '公平性を守るためなら厳しい判断も辞さない。', dimension: 'TF', pole: 'T' },
  { text: '相手の表情のわずかな変化が気になってしまう。', dimension: 'TF', pole: 'F' },
  { text: '締切より前に終わらせて余裕を作りたい。', dimension: 'JP', pole: 'J' },
  { text: 'いくつかの選択肢を残したまま進めたい。', dimension: 'JP', pole: 'P' },
  { text: '感情を言葉に出して共有することで整理できる。', dimension: 'EI', pole: 'E' },
  { text: '心の中で深く考えたことを選んで伝える。', dimension: 'EI', pole: 'I' },
  { text: '結果を分析して次回の改善につなげるのが好きだ。', dimension: 'SN', pole: 'S' },
  { text: '「もし〜だったら」とシナリオを想像して遊ぶ。', dimension: 'SN', pole: 'N' },
];

export const mbtiQuestions: MbtiQuestion[] = rawQuestions.map((question, index) => ({
  ...question,
  id: index + 1,
  page: Math.floor(index / 6) + 1,
}));

export const calcMbtiScores = (questions: MbtiQuestion[], answers: AnswerMap): MbtiScores => {
  const totals: MbtiScores = poleList.reduce((acc, pole) => ({ ...acc, [pole]: 0 }), {} as MbtiScores);
  const counts: Record<MbtiPole, number> = poleList.reduce(
    (acc, pole) => ({ ...acc, [pole]: 0 }),
    {} as Record<MbtiPole, number>,
  );

  questions.forEach((question) => {
    const value = answers[question.id];
    if (!value) return;
    const normalized = (value - 1) / 4;
    totals[question.pole] += normalized;
    counts[question.pole] += 1;
  });

  const scores: MbtiScores = { ...totals };
  poleList.forEach((pole) => {
    scores[pole] = counts[pole] === 0 ? 50 : (totals[pole] / counts[pole]) * 100;
  });

  return scores;
};

export const getMbtiTypeFromScores = (scores: MbtiScores): MbtiType => {
  const letters = [
    scores.E >= scores.I ? 'E' : 'I',
    scores.S >= scores.N ? 'S' : 'N',
    scores.T >= scores.F ? 'T' : 'F',
    scores.J >= scores.P ? 'J' : 'P',
  ];
  return letters.join('') as MbtiType;
};

export const mbtiTypeColors: Record<MbtiType, string> = {
  INTJ: '#5c6ac4',
  INTP: '#4c7ba3',
  ENTJ: '#f97316',
  ENTP: '#fb7185',
  INFJ: '#a855f7',
  INFP: '#f472b6',
  ENFJ: '#f59e0b',
  ENFP: '#fb7185',
  ISTJ: '#0ea5e9',
  ISFJ: '#14b8a6',
  ESTJ: '#fbbf24',
  ESFJ: '#34d399',
  ISTP: '#38bdf8',
  ISFP: '#f472b6',
  ESTP: '#f97316',
  ESFP: '#fb7185',
};

export const getMbtiColor = (type: MbtiType): string => mbtiTypeColors[type] ?? '#825cf7';

export const mbtiMapPositions: MbtiMapPoint[] = [
  { type: 'ESTJ', x: 15, y: 30 },
  { type: 'ESTP', x: 20, y: 20 },
  { type: 'ESFJ', x: 15, y: 60 },
  { type: 'ESFP', x: 25, y: 70 },
  { type: 'ENTJ', x: 15, y: 80 },
  { type: 'ENTP', x: 25, y: 85 },
  { type: 'ENFJ', x: 20, y: 75 },
  { type: 'ENFP', x: 30, y: 85 },
  { type: 'ISTJ', x: 80, y: 30 },
  { type: 'ISTP', x: 85, y: 20 },
  { type: 'ISFJ', x: 80, y: 60 },
  { type: 'ISFP', x: 85, y: 70 },
  { type: 'INTJ', x: 80, y: 80 },
  { type: 'INTP', x: 85, y: 85 },
  { type: 'INFJ', x: 75, y: 85 },
  { type: 'INFP', x: 78, y: 90 },
];

const clamp = (value: number, min = 5, max = 95) => Math.min(Math.max(value, min), max);

export const getBaseMapPoint = (type: MbtiType): MbtiMapPoint => {
  const found = mbtiMapPositions.find((point) => point.type === type);
  return found ?? { type, x: 50, y: 50 };
};

export const getUserMapPoint = (type: MbtiType, scores: MbtiScores): MbtiMapPoint => {
  const base = getBaseMapPoint(type);
  const totalEI = scores.E + scores.I || 1;
  const totalSN = scores.S + scores.N || 1;
  const ratioI = scores.I / totalEI;
  const ratioN = scores.N / totalSN;
  const offsetX = (ratioI - 0.5) * 20;
  const offsetY = (ratioN - 0.5) * 20;

  return {
    type,
    x: clamp(base.x + offsetX),
    y: clamp(base.y + offsetY),
  };
};

export const getAccentTag = (scores: MbtiScores): AccentTag => {
  const diffs = [
    { key: 'EI' as const, value: Math.abs(scores.E - scores.I) },
    { key: 'SN' as const, value: Math.abs(scores.S - scores.N) },
    { key: 'TF' as const, value: Math.abs(scores.T - scores.F) },
    { key: 'JP' as const, value: Math.abs(scores.J - scores.P) },
  ];

  const top = diffs.sort((a, b) => b.value - a.value)[0];
  if (!top || top.value < 15) return 'balanced';

  switch (top.key) {
    case 'EI':
      return scores.E > scores.I ? 'super_extrovert' : 'super_introvert';
    case 'SN':
      return scores.S > scores.N ? 'super_sensing' : 'super_intuitive';
    case 'TF':
      return scores.T > scores.F ? 'super_think' : 'super_feel';
    case 'JP':
      return scores.J > scores.P ? 'super_judging' : 'super_perceiving';
    default:
      return 'balanced';
  }
};

export const getAxisChartData = (scores: MbtiScores): AxisChartData[] => {
  const toPercent = (left: number, right: number): [number, number] => {
    const total = left + right;
    if (total <= 0) return [50, 50];
    return [(left / total) * 100, (right / total) * 100];
  };

  const ei = toPercent(scores.E, scores.I);
  const sn = toPercent(scores.S, scores.N);
  const tf = toPercent(scores.T, scores.F);
  const jp = toPercent(scores.J, scores.P);

  return [
    { axis: 'EI', leftLabel: 'E', rightLabel: 'I', leftValue: ei[0], rightValue: ei[1] },
    { axis: 'SN', leftLabel: 'S', rightLabel: 'N', leftValue: sn[0], rightValue: sn[1] },
    { axis: 'TF', leftLabel: 'T', rightLabel: 'F', leftValue: tf[0], rightValue: tf[1] },
    { axis: 'JP', leftLabel: 'J', rightLabel: 'P', leftValue: jp[0], rightValue: jp[1] },
  ];
};

export type MbtiResultKey = {
  type: MbtiType;
  accent: AccentTag;
  scores: MbtiScores;
};

export const getMbtiResultKey = (questions: MbtiQuestion[], answers: AnswerMap): MbtiResultKey => {
  const scores = calcMbtiScores(questions, answers);
  const type = getMbtiTypeFromScores(scores);
  const accent = getAccentTag(scores);
  return { type, accent, scores };
};
