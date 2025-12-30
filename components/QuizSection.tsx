
import React, { useState } from 'react';
import { generateQuiz } from '../services/geminiService';
import { QuizQuestion, Category } from '../types';

const QuizSection: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.MECHANICS);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);

  const startQuiz = async () => {
    setLoading(true);
    setShowResults(false);
    setUserAnswers([]);
    try {
      const q = await generateQuiz(selectedCategory);
      setQuestions(q);
      setUserAnswers(new Array(q.length).fill(null));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAnswer = (qIdx: number, aIdx: number) => {
    if (showResults) return;
    const newAnswers = [...userAnswers];
    newAnswers[qIdx] = aIdx;
    setUserAnswers(newAnswers);
  };

  const getScore = () => {
    return userAnswers.filter((ans, idx) => ans === questions[idx].correctAnswer).length;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI 智能练习</h2>
          <p className="text-slate-500">针对薄弱知识点，让 AI 为你出题</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as Category)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.values(Category).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button 
            onClick={startQuiz}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <i className="fas fa-spinner animate-spin"></i> : <i className="fas fa-play"></i>}
            开始出题
          </button>
        </div>
      </div>

      {!loading && questions.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed border-slate-100 rounded-xl">
          <i className="fas fa-vial text-5xl text-slate-200 mb-4"></i>
          <p className="text-slate-400">选择一个分类并点击“开始出题”来生成专属练习题</p>
        </div>
      )}

      {questions.map((q, qIdx) => (
        <div key={qIdx} className="mb-10 last:mb-0 bg-slate-50/50 p-6 rounded-xl border border-slate-100">
          <p className="text-lg font-medium text-slate-800 mb-4">{qIdx + 1}. {q.question}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {q.options.map((opt, aIdx) => {
              let btnClass = "text-left p-4 rounded-lg border text-sm transition-all ";
              if (userAnswers[qIdx] === aIdx) {
                btnClass += showResults 
                  ? (aIdx === q.correctAnswer ? "bg-green-100 border-green-500 text-green-700" : "bg-red-100 border-red-500 text-red-700")
                  : "bg-blue-100 border-blue-500 text-blue-700";
              } else if (showResults && aIdx === q.correctAnswer) {
                btnClass += "bg-green-100 border-green-500 text-green-700";
              } else {
                btnClass += "bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50";
              }

              return (
                <button 
                  key={aIdx} 
                  onClick={() => handleSelectAnswer(qIdx, aIdx)}
                  className={btnClass}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + aIdx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>
          {showResults && (
            <div className="mt-4 p-4 bg-white rounded-lg border border-slate-200 text-sm">
              <span className="font-bold text-blue-600">解析：</span>
              <span className="text-slate-600">{q.explanation}</span>
            </div>
          )}
        </div>
      ))}

      {questions.length > 0 && !showResults && (
        <button 
          onClick={() => setShowResults(true)}
          className="w-full mt-6 bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-900 transition-colors"
        >
          提交并查看解析
        </button>
      )}

      {showResults && (
        <div className="mt-8 text-center bg-blue-50 p-6 rounded-xl border border-blue-100">
          <p className="text-xl font-bold text-blue-800">练习结束</p>
          <p className="text-blue-600 mt-1">正确率: {getScore()} / {questions.length}</p>
          <button 
            onClick={startQuiz}
            className="mt-4 bg-blue-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-blue-700"
          >
            再来一组
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizSection;
