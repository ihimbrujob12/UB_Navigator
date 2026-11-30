import React, { useState } from 'react';
import { CheckSquare, Square, FileText, AlertCircle, Sparkles } from 'lucide-react';

export const RequirementChecklist = ({ requirements = [] }) => {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleItem = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (!requirements || requirements.length === 0) return null;

  const total = requirements.length;
  const completed = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 mb-8">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-ub-gold-100 text-ub-gold-700 rounded-xl">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Required Documents Checklist
            </h3>
            <p className="text-xs text-slate-500">
              Gather these prerequisites before proceeding to campus offices
            </p>
          </div>
        </div>

        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
          {completed} of {total} Ready
        </span>
      </div>

      <div className="space-y-2.5">
        {requirements.map((req) => {
          const isChecked = !!checkedItems[req.id];
          return (
            <div
              key={req.id}
              onClick={() => toggleItem(req.id)}
              className={`flex items-start space-x-3 p-3 rounded-xl border cursor-pointer select-none transition-all ${
                isChecked
                  ? 'bg-emerald-50/60 border-emerald-200 text-slate-800'
                  : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80 text-slate-700'
              }`}
            >
              <button
                type="button"
                className="mt-0.5 text-slate-500"
                aria-label={isChecked ? 'Uncheck document' : 'Check document'}
              >
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Square className="w-5 h-5 text-slate-300" />
                )}
              </button>
              <div className="flex-1 text-sm font-medium leading-tight">
                <span className={isChecked ? 'line-through text-slate-400' : 'text-slate-800 font-semibold'}>
                  {req.name}
                </span>
                {req.isMandatory && (
                  <span className="ml-2 inline-flex items-center text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                    Mandatory
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
