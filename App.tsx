
import React, { useState, useMemo } from 'react';
import { CATEGORIES, PHYSICS_FORMULAS } from './constants';
import { Category, Formula } from './types';
import FormulaCard from './components/FormulaCard';
import AIChat from './components/AIChat';
import QuizSection from './components/QuizSection';
import { getAIExplanation } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'formulas' | 'quiz' | 'chat'>('formulas');
  const [selectedCategory, setSelectedCategory] = useState<Category | '全部'>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [explaining, setExplaining] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);

  const filteredFormulas = useMemo(() => {
    return PHYSICS_FORMULAS.filter(f => {
      const matchCategory = selectedCategory === '全部' || f.category === selectedCategory;
      const matchSearch = f.name.includes(searchQuery) || f.formula.includes(searchQuery);
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleExplain = async (formula: Formula) => {
    setExplaining(formula.name);
    setAiExplanation(null);
    setActiveTab('chat');
    try {
      const explanation = await getAIExplanation(formula.name + ' (' + formula.formula + ')');
      setAiExplanation(explanation);
    } catch (err) {
      setAiExplanation("AI老师暂时离开了一会儿，请稍后再试。");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <i className="fas fa-atom fa-lg"></i>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">初中物理知识通</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {['formulas', 'quiz', 'chat'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === tab 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {tab === 'formulas' && '公式库'}
                  {tab === 'quiz' && '智能练习'}
                  {tab === 'chat' && 'AI 助手'}
                </button>
              ))}
            </nav>
            
            <div className="md:hidden">
              <button className="text-slate-500 p-2">
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'formulas' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input 
                  type="text" 
                  placeholder="搜索公式或知识点..." 
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex overflow-x-auto gap-2 w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                <button 
                  onClick={() => setSelectedCategory('全部')}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === '全部' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  全部
                </button>
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredFormulas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFormulas.map(formula => (
                  <FormulaCard 
                    key={formula.id} 
                    formula={formula} 
                    onExplain={handleExplain}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-search text-slate-300 text-3xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-700">未找到相关公式</h3>
                <p className="text-slate-400 mt-2">试试更换搜索词或切换分类</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-4xl mx-auto">
            <QuizSection />
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <AIChat />
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                  <i className="fas fa-graduation-cap text-blue-600"></i>
                  {explaining ? '正在讲解：' + explaining : 'AI 学习建议'}
                </h3>
                <div className="text-sm text-slate-600 leading-relaxed min-h-[100px] whitespace-pre-wrap">
                  {aiExplanation ? (
                    aiExplanation
                  ) : explaining ? (
                    <div className="flex flex-col items-center justify-center h-32 text-slate-400">
                      <i className="fas fa-spinner animate-spin mb-3 text-2xl"></i>
                      <p>AI老师正在整理思路...</p>
                    </div>
                  ) : (
                    "在这里你可以随时向AI老师提问。或者在公式库中点击“AI详解”来深入学习特定知识。AI老师会结合生活场景为你举例，让你学得更透彻。"
                  )}
                </div>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                <h3 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
                  <i className="fas fa-lightbulb"></i>
                  学习小贴士
                </h3>
                <ul className="text-xs text-amber-700 space-y-2 list-disc list-inside">
                  <li>物理公式不仅要背，更要理解变量含义。</li>
                  <li>单位统一是解计算题的关键。</li>
                  <li>多联想生活中的现象，物理就在身边。</li>
                  <li>控制变量法是初中物理最重要的思想。</li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Mobile Navigation */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 z-20">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => setActiveTab('formulas')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'formulas' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <i className="fas fa-book-open"></i>
            <span className="text-[10px] font-medium">公式库</span>
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'quiz' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <i className="fas fa-tasks"></i>
            <span className="text-[10px] font-medium">智能练习</span>
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <i className="fas fa-comment-dots"></i>
            <span className="text-[10px] font-medium">AI助手</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
