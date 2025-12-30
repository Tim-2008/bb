
import React from 'react';
import { Formula } from '../types';

interface FormulaCardProps {
  formula: Formula;
  onExplain: (f: Formula) => void;
}

const FormulaCard: React.FC<FormulaCardProps> = ({ formula, onExplain }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-800">{formula.name}</h3>
        {formula.important && (
          <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            必考
          </span>
        )}
      </div>
      
      <div className="bg-slate-50 rounded-lg p-4 mb-4 flex justify-center items-center">
        <span className="text-3xl font-serif italic text-blue-600 tracking-wider">
          {formula.formula}
        </span>
      </div>
      
      <p className="text-slate-600 text-sm mb-4 line-clamp-2">
        {formula.description}
      </p>
      
      <div className="space-y-2 mb-6">
        {formula.variables.map((v, idx) => (
          <div key={idx} className="flex text-xs text-slate-500">
            <span className="font-serif italic font-bold w-6">{v.symbol}</span>
            <span className="mx-2">—</span>
            <span className="flex-1">{v.meaning} ({v.unit})</span>
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => onExplain(formula)}
        className="w-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
      >
        <i className="fas fa-brain"></i>
        AI 详解与举例
      </button>
    </div>
  );
};

export default FormulaCard;
