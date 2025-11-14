import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AnswerMap,
  MbtiQuestion,
  MbtiResultKey,
  MbtiScores,
  MbtiType,
  getMbtiResultKey,
  mbtiQuestions,
} from '../lib/mbtiCore';

const HISTORY_KEY = 'mbti_results_history';
const MAX_HISTORY = 10;

export type ResultHistoryEntry = {
  timestamp: string;
  type: MbtiType;
  scores: MbtiScores;
};

type UseMbtiFlowResult = {
  currentPage: number;
  totalPages: number;
  answers: AnswerMap;
  pageQuestions: MbtiQuestion[];
  progressPercent: number;
  answeredCount: number;
  isCurrentPageCompleted: boolean;
  currentPageAnswered: number;
  selectAnswer: (questionId: number, value: number) => void;
  goNextPage: () => void;
  goPrevPage: () => void;
  resetFlow: () => void;
  submitResult: () => MbtiResultKey;
  result: MbtiResultKey | null;
  history: ResultHistoryEntry[];
};

export const useMbtiFlow = (): UseMbtiFlowResult => {
  const totalPages = 10;
  const totalQuestions = mbtiQuestions.length;
  const [currentPage, setCurrentPage] = useState(1);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [result, setResult] = useState<MbtiResultKey | null>(null);
  const [history, setHistory] = useState<ResultHistoryEntry[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ResultHistoryEntry[];
        setHistory(parsed);
      }
    } catch (error) {
      console.warn('Failed to load MBTI history', error);
    }
  }, []);

  const pageQuestions = useMemo(
    () => mbtiQuestions.filter((question) => question.page === currentPage),
    [currentPage],
  );

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const currentPageAnswered = pageQuestions.filter((question) => Boolean(answers[question.id])).length;
  const isCurrentPageCompleted = currentPageAnswered === pageQuestions.length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const selectAnswer = useCallback((questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const goNextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }, [totalPages]);

  const goPrevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  const resetFlow = useCallback(() => {
    setAnswers({});
    setCurrentPage(1);
    setResult(null);
  }, []);

  const submitResult = useCallback(() => {
    const computed = getMbtiResultKey(mbtiQuestions, answers);
    setResult(computed);

    if (typeof window !== 'undefined') {
      const entry: ResultHistoryEntry = {
        timestamp: new Date().toISOString(),
        type: computed.type,
        scores: computed.scores,
      };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, MAX_HISTORY);
        try {
          window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
        } catch (error) {
          console.warn('Failed to save MBTI history', error);
        }
        return next;
      });
    }

    return computed;
  }, [answers]);

  return {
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
  };
};
