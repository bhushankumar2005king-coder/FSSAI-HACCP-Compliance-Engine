import React from 'react';
import { ShieldCheck, Download, RefreshCw } from 'lucide-react';
import { FoodCategory, HACCPPlanState } from '../types/haccp';
import { generateHACCPPDF } from '../utils/pdfGenerator';

interface HeaderProps {
  state: HACCPPlanState;
  onSelectCategory: (category: FoodCategory) => void;
  onResetToCategoryDefault: () => void;
  onSaveDraft: () => void;
  onLoadDraft: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenReportView?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  state,
  onSelectCategory,
  onResetToCategoryDefault,
  onSaveDraft,
  onLoadDraft,
  onOpenReportView
}) => {
  const categories: { id: FoodCategory; label: string }[] = [
    { id: 'dairy', label: 'Dairy' },
    { id: 'bakery', label: 'Bakery' },
    { id: 'meat_poultry', label: 'Meat & Poultry' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'spices', label: 'Spices' },
    { id: 'fruits_veg', label: 'Fruits & Veg' },
    { id: 'custom', label: 'Custom Line' }
  ];

  const ccpCount = Object.values(state.decisions).filter((d: any) => d.is_ccp).length;

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 relative z-30 shadow-lg">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-600 rounded-lg shadow-md text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white">
                SafetyLogic Food Compliance Engine
              </h1>
            </div>
            <p className="text-xs text-slate-400">
              Food Safety Management System (FSMS) & CCP Decision Tree Generator
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Quick Stats Pill */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/90 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
            <span className="text-slate-400">Identified CCPs:</span>
            <span className={`font-bold px-1.5 py-0.5 rounded ${ccpCount > 0 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-700 text-slate-300'}`}>
              {ccpCount} CCP{ccpCount === 1 ? '' : 's'}
            </span>
          </div>

          {/* Reset */}
          <button
            onClick={onResetToCategoryDefault}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg border border-slate-700 transition"
            title="Reset to category preset defaults"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset</span>
          </button>

          {/* Exports */}
          <div className="h-4 w-px bg-slate-700 mx-1 hidden md:block" />

          <button
            onClick={() => generateHACCPPDF(state)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      {/* Category Selector Tab Bar */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-medium text-slate-400 mr-2 shrink-0">Product Category:</span>
            {categories.map((cat) => {
              const active = state.plantDetails.product_category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition whitespace-nowrap ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
