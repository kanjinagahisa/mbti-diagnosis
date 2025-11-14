import { useState } from 'react';
import { TopScreen } from './components/TopScreen';
import { QuestionPager } from './components/QuestionPager';
import { QuestionList } from './components/QuestionList';
import { ResultSummary } from './components/ResultSummary';
import { AxisBarChart } from './components/AxisBarChart';
import { MbtiTypeMap } from './components/MbtiTypeMap';
import { PdfDownloadButton } from './components/PdfDownloadButton';
import { HistoryList } from './components/HistoryList';
import { ResultComparison } from './components/ResultComparison';
import { useMbtiFlow } from './hooks/useMbtiFlow';
import { getAxisChartData, getMbtiColor, getUserMapPoint } from './lib/mbtiCore';

const RESULT_SECTION_ID = 'mbti-result-section';

type Stage = 'intro' | 'questions' | 'result';

function App() {
  const {
    currentPage,
    totalPages,
    answers,
    pageQuestions,
    progressPercent,
    answeredCount,
    isCurrentPageCompleted,
    currentPageAnswered,
    selectAnswer,
    goNextPage,
    goPrevPage,
    resetFlow,
    submitResult,
    result,
    history,
  } = useMbtiFlow();
  const [stage, setStage] = useState<Stage>('intro');

  const handleStart = () => {
    setStage('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    submitResult();
    setStage('result');
    setTimeout(() => document.getElementById(RESULT_SECTION_ID)?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleRetake = () => {
    resetFlow();
    setStage('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const accentColor = result ? getMbtiColor(result.type) : '#6366f1';
  const axisData = result ? getAxisChartData(result.scores) : [];
  const userPoint = result ? getUserMapPoint(result.type, result.scores) : null;

  let content: JSX.Element | null = null;

  if (stage === 'intro') {
    content = <TopScreen onStart={handleStart} />;
  } else if (stage === 'questions') {
    content = (
      <QuestionPager
        page={currentPage}
        totalPages={totalPages}
        progressPercent={progressPercent}
        answeredCount={answeredCount}
        currentPageAnswered={currentPageAnswered}
        isCurrentPageCompleted={isCurrentPageCompleted}
        onPrev={goPrevPage}
        onNext={goNextPage}
        onSubmit={handleSubmit}
      >
        <QuestionList questions={pageQuestions} answers={answers} onSelect={selectAnswer} />
      </QuestionPager>
    );
  } else if (stage === 'result' && result) {
    content = (
      <div id={RESULT_SECTION_ID} className="space-y-6">
        <div id="result-card" className="space-y-6">
          <ResultSummary result={result} />
          <AxisBarChart data={axisData} accentColor={accentColor} />
          {userPoint && <MbtiTypeMap userPoint={userPoint} accentColor={accentColor} />}
        </div>
        <ResultComparison current={result} history={history} />
        <PdfDownloadButton targetId="result-card" />
        <HistoryList history={history} />
        <button
          onClick={handleRetake}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm"
        >
          もう一度診断する
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-pink-50 px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-8">
        {stage !== 'intro' && (
          <header className="space-y-2 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">MBTI Japan</p>
            <h1 className="text-3xl font-bold text-slate-900">MBTI診断（日本語版）</h1>
          </header>
        )}
        {content}
      </div>
    </main>
  );
}

export default App;
