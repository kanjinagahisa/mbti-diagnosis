import { AccentTag, MbtiType, getMbtiColor } from '../lib/mbtiCore';

export type GoodMatch = {
  type: MbtiType;
  description: string;
};

export type MbtiProfileVariant = {
  tagline: string;
  strengths: string[];
  weaknesses: string[];
  goodMatches: GoodMatch[];
  careers: string;
  relationships: string;
};

export type MbtiProfile = {
  label: string;
  color: string;
  variants: Partial<Record<AccentTag, MbtiProfileVariant>>;
};

export type MbtiProfilesMap = Record<MbtiType, MbtiProfile>;

type ProfileSeed = {
  type: MbtiType;
  label: string;
  tagline: string;
  strengths: string[];
  weaknesses: string[];
  goodMatches: GoodMatch[];
  careers: string;
  relationships: string;
};

const profileSeeds: ProfileSeed[] = [
  {
    type: 'INTJ',
    label: '戦略建築家タイプ',
    tagline: '長期ビジョンから逆算して淡々と積み上げる計画派。',
    strengths: ['俯瞰的に構造を捉える', '論理的に優先順位を決める', '困難な課題を分解できる'],
    weaknesses: ['感情面への気配りを忘れがち', '柔軟な路線変更が苦手', '完璧を求めて時間をかけすぎる'],
    goodMatches: [
      { type: 'ENFP', description: '自由な発想でインスピレーションを刺激してくれる相棒' },
      { type: 'ENTP', description: '建設的な議論で思考を深め合える同志' },
      { type: 'INFJ', description: '静かに価値観を共有できる理解者' },
    ],
    careers: '未来像から逆算し戦略を設計する職種（企画、コンサル、研究職など）で能力を発揮しやすい。',
    relationships: '信頼できる相手には深い価値観を共有するが、距離感を大切にしたい派。',
  },
  {
    type: 'INTP',
    label: '論理探究者タイプ',
    tagline: '仕組みの裏側をとことん掘り下げる知的好奇心旺盛な人。',
    strengths: ['仮説思考で問題を整理', '概念を再定義する柔軟性', '冷静な分析力'],
    weaknesses: ['興味がないと集中できない', '実行まで時間がかかる', '感情表現が控えめ'],
    goodMatches: [
      { type: 'ENTJ', description: '実行力あるリーダーがアイデアを形にしてくれる' },
      { type: 'ENFP', description: '発想の自由さで新たな視点をくれる' },
      { type: 'ISFJ', description: '穏やかにサポートし話を聞いてくれる存在' },
    ],
    careers: 'リサーチ、開発、アナリストなど知的探究が求められる領域と好相性。',
    relationships: '相手のペースを尊重し、深い対話で信頼を築くスタイル。',
  },
  {
    type: 'ENTJ',
    label: '指揮官タイプ',
    tagline: 'ゴールから逆算してチームを力強く率いるリーダー。',
    strengths: ['意思決定が速い', '仕組みづくりが得意', '責任感が強い'],
    weaknesses: ['率直すぎて強く見える', '感情面を置き去りにしがち', '妥協を良しとしない'],
    goodMatches: [
      { type: 'INTP', description: '知的な補佐役として冷静な提案をくれる' },
      { type: 'ENFP', description: '周囲のモチベーションを高めてくれるムードメーカー' },
      { type: 'ISFJ', description: '穏やかな支えで安心感をもたらしてくれる' },
    ],
    careers: '事業推進、マネジメント、プロジェクトリードなどで存在感を発揮。',
    relationships: '率直さゆえに誤解されやすいが、誠実で頼れるパートナーを目指す。',
  },
  {
    type: 'ENTP',
    label: '発想トリックスタータイプ',
    tagline: '新しい切り口を見つけて議論を楽しむアイデアマン。',
    strengths: ['逆転の発想を生む', '状況に応じて柔軟に議論する', '人との交流でひらめく'],
    weaknesses: ['飽きっぽく一貫性を失いがち', '細部の詰めを後回し', '議論がヒートアップしやすい'],
    goodMatches: [
      { type: 'INFJ', description: '芯のある視点で軌道修正してくれる' },
      { type: 'INTJ', description: 'ロジカルに未来像を固めてくれる相棒' },
      { type: 'ISFP', description: '落ち着いた感性で安心させてくれる存在' },
    ],
    careers: '企画、マーケ、スタートアップなど変化の激しい環境で力を発揮。',
    relationships: '刺激と自由を好みつつ、心から尊敬できる人を求める傾向。',
  },
  {
    type: 'INFJ',
    label: '洞察ガイドタイプ',
    tagline: '人の可能性を見抜き静かに伴走するビジョナリー。',
    strengths: ['相手の本音を察する', '価値観ベースで方向性を示す', '継続的に支援する'],
    weaknesses: ['自分の感情を溜め込みやすい', '完璧主義で疲れやすい', '変化を急ぎすぎる'],
    goodMatches: [
      { type: 'ENFP', description: 'エネルギッシュに場を温めてくれる' },
      { type: 'INTJ', description: '静かな集中力で未来像を作れる相手' },
      { type: 'ISFP', description: '穏やかに気持ちを共有できる存在' },
    ],
    careers: 'カウンセリング、教育、組織開発など、人を育てる領域にフィット。',
    relationships: '信頼を築くと深いレベルでつながり、献身的に支える。',
  },
  {
    type: 'INFP',
    label: '仲介者タイプ',
    tagline: '人の心を大切にできる“やわらかい共感者タイプ”。',
    strengths: ['相手の気持ちに寄り添える', '理想を語って周囲を励ます', '創造的なアウトプットができる'],
    weaknesses: ['現実的な調整を後回しにしがち', '感情に影響されやすい', '決断に時間がかかる'],
    goodMatches: [
      { type: 'ENFJ', description: '伴走しながら現実面を整えてくれるリーダー' },
      { type: 'INFJ', description: '価値観を共有できる静かな理解者' },
      { type: 'ESFJ', description: '日常面で頼れる温かなサポーター' },
    ],
    careers: '文章・デザイン・医療福祉など、「想い」を形にする仕事で輝きやすい。',
    relationships: '丁寧なコミュニケーションを重視し、安心できる環境で本音を語る。',
  },
  {
    type: 'ENFJ',
    label: '共感オーガナイザータイプ',
    tagline: '人の可能性を信じてまとめ上げる温かなリーダー。',
    strengths: ['相手の強みを引き出す', '場の空気を整える', '先回りして支援する'],
    weaknesses: ['自分のことを後回しにしがち', '頼みごとを断れない', '感情に振り回されることがある'],
    goodMatches: [
      { type: 'INFP', description: '想いの部分で深く共鳴できる' },
      { type: 'ISFP', description: '穏やかなペースで心を癒してくれる' },
      { type: 'ENTP', description: '発想力でチームを盛り上げてくれる' },
    ],
    careers: '人材育成、教育、コミュニティ運営などで頼れる存在に。',
    relationships: '相手の成長を一緒に喜び、感情をシェアするスタイル。',
  },
  {
    type: 'ENFP',
    label: 'ひらめきナビゲータータイプ',
    tagline: '好奇心のアンテナで可能性を見つける自由なムードメーカー。',
    strengths: ['新しい企画を次々生む', '周囲を巻き込むエネルギー', '相手の良さを言語化する'],
    weaknesses: ['飽きっぽさで継続が課題', '細かな管理が苦手', '感情がアップダウンしやすい'],
    goodMatches: [
      { type: 'INTJ', description: 'ビジョンを実行計画に落とし込んでくれる' },
      { type: 'INFJ', description: '価値観を丁寧に整理してくれる' },
      { type: 'ISFJ', description: '安心感のあるフォローで支えてくれる' },
    ],
    careers: 'PR、広報、スタートアップ、クリエイティブ領域など環境変化が刺激になる。',
    relationships: '一緒に冒険してくれる相手を求め、感情表現も豊か。',
  },
  {
    type: 'ISTJ',
    label: '堅実アドミニストレータータイプ',
    tagline: '着実な手順と責任感で信頼を積み上げる実務家。',
    strengths: ['段取りよく仕事を進める', '約束を守り信頼される', 'リスクを地道に潰す'],
    weaknesses: ['想定外の変更にストレスを感じる', '柔らかい雑談が苦手', '自分の感情を表に出しづらい'],
    goodMatches: [
      { type: 'ESFJ', description: '人間関係のサポートで安心感をくれる' },
      { type: 'ENFP', description: '新しい視点を気楽に届けてくれる' },
      { type: 'INTJ', description: 'ロジカルに進行管理を共有できる' },
    ],
    careers: 'バックオフィス、品質管理、行政職などで正確性を武器に活躍。',
    relationships: '誠実で長期的、行動で示す愛情表現が特徴。',
  },
  {
    type: 'ISFJ',
    label: '慈愛ケアテイカータイプ',
    tagline: '周囲の安心を守るあたたかなサポーター。',
    strengths: ['細やかな気遣い', '状況を俯瞰して支援する', '約束を守る堅実さ'],
    weaknesses: ['自分の気持ちを後回し', '変化に時間が必要', '溜め込みすぎて疲れることがある'],
    goodMatches: [
      { type: 'ENFP', description: 'ポジティブな刺激をもらえる' },
      { type: 'ISTJ', description: '価値観と生活リズムを共有しやすい' },
      { type: 'ESFP', description: '楽しい空気を運んでくれるムードメーカー' },
    ],
    careers: '医療・福祉・教育・バックオフィスなど、支える役割が生きる。',
    relationships: '相手に安心を届けながら、穏やかな時間を大切にする。',
  },
  {
    type: 'ESTJ',
    label: '実務指揮タイプ',
    tagline: '現場を仕切り結果を出す頼もしさが武器。',
    strengths: ['決断が早い', '段取りが明快', '責任感が強い'],
    weaknesses: ['柔らかさに欠けると言われやすい', '相手のペースを急かしがち', '予定外の変更が苦手'],
    goodMatches: [
      { type: 'ISFJ', description: '裏方で丁寧に支えてくれる' },
      { type: 'ENFP', description: '柔らかい視点で空気を和ませてくれる' },
      { type: 'INTP', description: '新しいアイデアを論理的に提案してくれる' },
    ],
    careers: '管理職、オペレーション、公共系などで力を発揮。',
    relationships: '信頼できるパートナーには行動と責任で応えようとする。',
  },
  {
    type: 'ESFJ',
    label: 'ホスピタリティマイスタータイプ',
    tagline: '場を温め調和を生むサポート力が光る。',
    strengths: ['気配りと調整力', '人を励ますコミュニケーション', '習慣を守り安定させる'],
    weaknesses: ['断れず抱え込みがち', '変化に慎重', '他人の評価に左右されやすい'],
    goodMatches: [
      { type: 'INFP', description: '価値観を共有し共感し合える' },
      { type: 'ISTJ', description: '堅実な面で頼り合える' },
      { type: 'ENFP', description: '新鮮な刺激で日常を彩ってくれる' },
    ],
    careers: '接客、教育、チームサポート、イベント運営などで活躍。',
    relationships: '日常の小さな気遣いで愛情を示すスタイル。',
  },
  {
    type: 'ISTP',
    label: 'クールクラフタータイプ',
    tagline: '状況に応じて淡々と最適解を導く実践派。',
    strengths: ['冷静な分析力', 'トラブルシューティングが得意', '一人で集中する作業に強い'],
    weaknesses: ['感情表現が少なめ', '興味のないことにエネルギーを割けない', '長期計画が面倒に感じる'],
    goodMatches: [
      { type: 'ESTP', description: 'アクティブな刺激を与えてくれる' },
      { type: 'INFJ', description: '静かに支えてくれる理解者' },
      { type: 'ENFP', description: '柔らかく感情を引き出してくれる' },
    ],
    careers: 'エンジニア、整備、クリエイターなど、手を動かしながら考える仕事が似合う。',
    relationships: '自由さを尊重しつつ、必要な場面では頼もしく支える。',
  },
  {
    type: 'ISFP',
    label: '感性アーティストタイプ',
    tagline: '静かな情熱で世界を味わうクリエイター気質。',
    strengths: ['空気を読みながら自己表現する', '柔らかな共感力', '美意識や感覚に優れる'],
    weaknesses: ['決断を先延ばしにしがち', '主張が伝わりづらい', '計画立てが負担になる'],
    goodMatches: [
      { type: 'ENFJ', description: '丁寧に背中を押してくれる' },
      { type: 'ENTP', description: '遊び心で刺激をくれる' },
      { type: 'INFJ', description: '静かに価値観を共有できる' },
    ],
    careers: 'デザイン、映像、医療福祉、職人仕事など“手触り”のある領域。',
    relationships: '自然体でいられる相手を求め、ゆっくり信頼を深めたい。',
  },
  {
    type: 'ESTP',
    label: 'アクションストライカータイプ',
    tagline: 'チャンスを逃さず体験から学ぶ現場型リーダー。',
    strengths: ['瞬発力と行動力', '問題を見つけてすぐ動く', '人を巻き込む明るさ'],
    weaknesses: ['計画を詰めるのが苦手', 'リスクを低く見積もりがち', '飽きっぽさが顔を出す'],
    goodMatches: [
      { type: 'ISFJ', description: '落ち着いたフォローで安全網を張ってくれる' },
      { type: 'INFJ', description: '方向性を示してくれる心強いガイド' },
      { type: 'ENTP', description: 'スピーディーな発想で相性がいい' },
    ],
    careers: '営業、イベント、スタートアップなど現場裁量が大きい仕事。',
    relationships: '一緒にアクティブに動ける相手と相互尊重を大切にする。',
  },
  {
    type: 'ESFP',
    label: 'ポジティブエンターテイナータイプ',
    tagline: '人を笑顔にするムードメーカーで現場の潤滑油。',
    strengths: ['場を明るくする才能', '臨機応変な対応力', '感覚的なセンスが良い'],
    weaknesses: ['計画の細部が苦手', '楽観的に見積もりがち', '飽きると集中が続かない'],
    goodMatches: [
      { type: 'ISFJ', description: '安心できる生活面のサポートをくれる' },
      { type: 'INTJ', description: '目標設定を手伝ってくれるストイックな相手' },
      { type: 'ENFJ', description: '共感力で一緒に人を喜ばせられる' },
    ],
    careers: '接客、イベント、表現活動など、人の反応を直接感じられる仕事。',
    relationships: '楽しい時間を共有しつつ、信頼できる相手には深く尽くすタイプ。',
  },
];

export const mbtiProfiles: MbtiProfilesMap = profileSeeds.reduce<MbtiProfilesMap>((acc, seed) => {
  acc[seed.type] = {
    label: seed.label,
    color: getMbtiColor(seed.type),
    variants: {
      balanced: {
        tagline: seed.tagline,
        strengths: seed.strengths,
        weaknesses: seed.weaknesses,
        goodMatches: seed.goodMatches,
        careers: seed.careers,
        relationships: seed.relationships,
      },
    },
  };
  return acc;
}, {} as MbtiProfilesMap);
