'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle, XCircle, RefreshCw, HelpCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/ncertData';
import { QuizQuestion } from '../types';

interface KnowledgeChallengeProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover' | 'success' | 'error') => void;
}

export default function KnowledgeChallenge({ onCompleteModule, playSound }: KnowledgeChallengeProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState<boolean>(false);

  const question: QuizQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    playSound('click');
    setSelectedOption(idx);
  };

  const handleMatchingSelect = (leftItem: string, rightItem: string) => {
    if (isSubmitted) return;
    playSound('click');
    setMatchingAnswers((prev) => ({
      ...prev,
      [leftItem]: rightItem
    }));
  };

  const handleSubmitAnswer = () => {
    if (isSubmitted) return;

    let isCorrect = false;

    if (question.type === 'mcq') {
      if (selectedOption === question.correctAnswer) {
        isCorrect = true;
      }
    } else if (question.type === 'matching') {
      const correctPairs = question.correctAnswer as Record<string, string>;
      const matchKeys = Object.keys(correctPairs);
      let allMatches = true;
      for (const k of matchKeys) {
        if (matchingAnswers[k] !== correctPairs[k]) {
          allMatches = false;
          break;
        }
      }
      if (allMatches && Object.keys(matchingAnswers).length === matchKeys.length) {
        isCorrect = true;
      }
    }

    if (isCorrect) {
      playSound('success');
      setScore((prev) => prev + 1);
    } else {
      playSound('error');
    }

    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    playSound('click');
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setMatchingAnswers({});
      setIsSubmitted(false);
    } else {
      setIsQuizCompleted(true);
      onCompleteModule();
    }
  };

  const handleResetQuiz = () => {
    playSound('click');
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setMatchingAnswers({});
    setIsSubmitted(false);
    setScore(0);
    setIsQuizCompleted(false);
  };

  return (
    <section id="challenge" className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      {/* Title */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400">
          <Award className="h-3.5 w-3.5" />
          <span>Module 6: Knowledge Challenge</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Biology <span className="text-amber-400">Knowledge Quiz</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Test your comprehension of drug classifications, botanical sources, physiological effects, and prevention strategies.
        </p>
      </div>

      {!isQuizCompleted ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-10 backdrop-blur-2xl shadow-2xl space-y-6">
          {/* Progress & Score Bar */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-b border-slate-800 pb-4">
            <span>
              Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-amber-400">Current Score: {score}</span>
          </div>

          {/* Question Text */}
          <h3 className="text-lg font-bold text-white leading-relaxed">{question.question}</h3>

          {/* Question Render: MCQ */}
          {question.type === 'mcq' && question.options && (
            <div className="space-y-3">
              {question.options.map((optionText, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = isSubmitted && idx === question.correctAnswer;
                const isWrong = isSubmitted && isSelected && idx !== question.correctAnswer;

                let borderStyle = 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700';
                if (isSelected) borderStyle = 'border-amber-500 bg-amber-500/10 text-white';
                if (isCorrect) borderStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-200';
                if (isWrong) borderStyle = 'border-rose-500 bg-rose-500/20 text-rose-200';

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-4 rounded-2xl border text-sm font-semibold transition flex items-center justify-between ${borderStyle}`}
                  >
                    <span>{optionText}</span>
                    {isCorrect && <CheckCircle className="h-5 w-5 text-emerald-400" />}
                    {isWrong && <XCircle className="h-5 w-5 text-rose-400" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Question Render: Matching */}
          {question.type === 'matching' && question.matchingPairs && (
            <div className="space-y-4">
              {question.matchingPairs.map((pair, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center p-3 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs font-bold text-slate-200">{pair.left}</span>
                  <select
                    value={matchingAnswers[pair.left] || ''}
                    onChange={(e) => handleMatchingSelect(pair.left, e.target.value)}
                    disabled={isSubmitted}
                    className="w-full bg-slate-950 border border-slate-700 text-xs font-medium text-emerald-400 rounded-xl p-2.5 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">Select Botanical Source...</option>
                    {(question.matchingPairs || []).map((p, i) => (
                      <option key={i} value={p.right}>
                        {p.right}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* Submit / Next Button */}
          <div className="flex justify-end pt-4 border-t border-slate-800">
            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={question.type === 'mcq' ? selectedOption === null : Object.keys(matchingAnswers).length < (question.matchingPairs ? question.matchingPairs.length : 0)}
                className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-xs font-bold text-slate-950 hover:scale-105 transition disabled:opacity-50"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                <span>{currentQuestionIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Results'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Explanation Modal box */}
          {isSubmitted && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-slate-900 border border-amber-500/30 space-y-1.5">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Curriculum Reference ({question.ncertRef}):
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">{question.explanation}</p>
            </motion.div>
          )}
        </div>
      ) : (
        /* Quiz Completion View */
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-amber-500/40 bg-slate-950/90 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/20 border border-amber-500/40">
            <Award className="h-10 w-10 text-amber-400" />
          </div>
          <h3 className="text-3xl font-extrabold text-white">Quiz Challenge Completed!</h3>
          <p className="text-sm text-slate-300">
            You scored <strong className="text-amber-400 text-lg">{score}</strong> out of <strong className="text-white text-lg">{QUIZ_QUESTIONS.length}</strong> questions correctly based on Class 12 Section 7.5.
          </p>

          <button
            onClick={handleResetQuiz}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-6 py-3 text-xs font-bold text-white hover:bg-slate-700 transition"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retake Quiz</span>
          </button>
        </motion.div>
      )}
    </section>
  );
}
