import React, { useState } from 'react';
import { ClipboardCheck, Sparkles, CheckCircle2, Star, Gift, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Surveys: React.FC = () => {
  const { surveys, submitSurvey, t } = useApp();

  const [activeSurveyId, setActiveSurveyId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const handleRating = (qId: string, rating: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: rating }));
  };

  const handleTextChange = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleSurveySubmit = (surveyId: string) => {
    submitSurvey(surveyId, answers);
    setActiveSurveyId(null);
    setAnswers({});
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl border border-slate-800 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase">
              EARN EXTRA POINTS
            </span>
            <span className="text-xs text-slate-400 font-mono">Market Pulse & Painter Insights</span>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl tracking-tight mt-1">
            Retailer Surveys & Feedback
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Share feedback on packaging, market demand & painter preferences to earn bonus loyalty points
          </p>
        </div>
      </div>

      {/* Survey List */}
      <div className="space-y-4">
        {surveys.map((sur) => (
          <div
            key={sur.id}
            className={`rounded-3xl bg-white p-6 shadow-sm border border-slate-200 space-y-4 transition-all ${
              sur.isCompleted ? 'bg-slate-50/50 opacity-90' : 'hover:border-blue-300'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">{sur.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{sur.description}</p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  +{sur.pointsReward} Points
                </span>
                {sur.isCompleted ? (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                  </span>
                ) : (
                  <button
                    onClick={() => setActiveSurveyId(activeSurveyId === sur.id ? null : sur.id)}
                    className="rounded-xl bg-blue-900 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800"
                  >
                    {activeSurveyId === sur.id ? 'Close' : 'Start Survey'}
                  </button>
                )}
              </div>
            </div>

            {/* Active Survey Questions Form */}
            {activeSurveyId === sur.id && !sur.isCompleted && (
              <div className="mt-4 space-y-5 rounded-2xl bg-blue-50/50 p-4 border border-blue-100 animate-slide-down">
                {sur.questions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <label className="text-xs font-bold text-slate-900 block">{q.question}</label>

                    {q.type === 'rating' && (
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => handleRating(q.id, star)}
                            className="p-1 text-amber-400 hover:scale-110 transition-transform"
                          >
                            <Star className={`h-6 w-6 ${answers[q.id] >= star ? 'fill-amber-400' : 'text-slate-300'}`} />
                          </button>
                        ))}
                      </div>
                    )}

                    {q.type === 'single_choice' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleRating(q.id, opt)}
                            className={`rounded-xl p-2.5 text-xs font-semibold text-left transition-all ${
                              answers[q.id] === opt
                                ? 'bg-blue-900 text-amber-300 font-bold border border-blue-900'
                                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {q.type === 'text' && (
                      <textarea
                        rows={2}
                        value={answers[q.id] || ''}
                        onChange={(e) => handleTextChange(q.id, e.target.value)}
                        placeholder="Type your feedback..."
                        className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
                      />
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => handleSurveySubmit(sur.id)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3 text-xs font-black text-slate-950 shadow-md hover:bg-amber-300 transition-all"
                >
                  <Gift className="h-4 w-4" />
                  Submit Answers & Claim +{sur.pointsReward} Loyalty Points
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
