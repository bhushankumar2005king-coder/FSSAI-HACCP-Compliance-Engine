import React from 'react';
import { Sparkles, AlertCircle, Plus, X, Check, ShieldCheck, Loader2 } from 'lucide-react';
import { ProcessStep, Hazard, FoodCategory } from '../types/haccp';
import { generateDeepHazardsForStep } from '../utils/fallbackHazardGenerator';

interface AIHazardModalProps {
  steps: ProcessStep[];
  category: FoodCategory;
  onAddHazards: (hazards: Array<Omit<Hazard, 'id'>>) => void;
  onClose: () => void;
}

export const AIHazardModal: React.FC<AIHazardModalProps> = ({
  steps,
  category,
  onAddHazards,
  onClose
}) => {
  const [selectedStepNo, setSelectedStepNo] = React.useState<number>(steps[0]?.step_no || 1);
  const [customStepName, setCustomStepName] = React.useState('');
  const [customStepDesc, setCustomStepDesc] = React.useState('');

  const [isLoading, setIsLoading] = React.useState(false);
  const [suggestedHazards, setSuggestedHazards] = React.useState<any[]>([]);
  const [selectedIndices, setSelectedIndices] = React.useState<number[]>([]);
  const [errorMessage, setErrorMessage] = React.useState('');

  const currentStep = steps.find((s) => s.step_no === selectedStepNo);

  const handleGenerate = async () => {
    setIsLoading(true);
    setErrorMessage('');
    setSuggestedHazards([]);
    setSelectedIndices([]);

    const stepName = currentStep ? currentStep.step_name : customStepName;
    const stepDesc = currentStep ? currentStep.description : customStepDesc;

    try {
      const res = await fetch('/api/ai/suggest-hazards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stepName,
          stepDescription: stepDesc,
          category
        })
      });

      const data = await res.json();

      if (data.hazards && Array.isArray(data.hazards) && data.hazards.length > 0) {
        setSuggestedHazards(data.hazards);
        setSelectedIndices(data.hazards.map((_: any, i: number) => i));
      } else {
        throw new Error('No hazards returned');
      }
    } catch (err: any) {
      console.warn('Using local fallback hazard generator:', err);
      const dummyStep: ProcessStep = currentStep || {
        step_no: selectedStepNo,
        step_name: stepName || 'Process Step',
        description: stepDesc || '',
        category
      };
      const fallbackList = generateDeepHazardsForStep(dummyStep);
      setSuggestedHazards(fallbackList);
      setSelectedIndices(fallbackList.map((_, i) => i));
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSelect = (idx: number) => {
    if (selectedIndices.includes(idx)) {
      setSelectedIndices(selectedIndices.filter((i) => i !== idx));
    } else {
      setSelectedIndices([...selectedIndices, idx]);
    }
  };

  const handleApplySelected = () => {
    const toAdd = selectedIndices.map((idx) => {
      const h = suggestedHazards[idx];
      return {
        step_no: selectedStepNo,
        hazard_type: h.hazard_type || 'biological',
        hazard_description: h.hazard_description || 'Unspecified hazard',
        severity: (h.severity || 'medium').toLowerCase(),
        likelihood: (h.likelihood || 'medium').toLowerCase(),
        control_measure: h.control_measure || 'General Prerequisite Program (PRP)',
        source_citation: h.source_citation || 'Food Safety Standard',
        is_ai_suggested: true
      };
    });

    onAddHazards(toAdd);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-purple-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-purple-600 text-white rounded-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                AI Hazard Identification Assistant
              </h3>
              <p className="text-xs text-purple-200">
                AI hazard analysis based on global food safety standards & HACCP principles
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-purple-300 hover:text-white hover:bg-purple-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Step Selector */}
          <div>
            <label className="block text-slate-700 font-bold mb-1">
              Select Target Process Step:
            </label>
            <select
              value={selectedStepNo}
              onChange={(e) => setSelectedStepNo(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg font-semibold text-slate-900 outline-none"
            >
              {steps.map((s) => (
                <option key={s.step_no} value={s.step_no}>
                  Step #{s.step_no}: {s.step_name}
                </option>
              ))}
            </select>
          </div>

          {currentStep && (
            <div className="p-3 bg-purple-50/60 border border-purple-200 rounded-lg text-purple-950">
              <p className="font-semibold text-xs">Target Step: {currentStep.step_name}</p>
              <p className="text-[11px] text-purple-800 mt-0.5">{currentStep.description}</p>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-2.5 bg-purple-700 hover:bg-purple-600 text-white font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition disabled:opacity-50 text-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing Step Hazards via Gemini AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Hazard Analysis</span>
              </>
            )}
          </button>

          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs">
              <span className="font-bold">Error: </span> {errorMessage}
            </div>
          )}

          {/* Results List */}
          {suggestedHazards.length > 0 && (
            <div className="space-y-3 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">
                  AI Generated Hazards ({suggestedHazards.length} identified)
                </span>
                <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded">
                  AI-suggested, please verify
                </span>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {suggestedHazards.map((h, idx) => {
                  const selected = selectedIndices.includes(idx);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleSelect(idx)}
                      className={`p-3 rounded-lg border cursor-pointer transition ${
                        selected
                          ? 'bg-purple-50/80 border-purple-400 ring-1 ring-purple-400'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => {}}
                            className="w-4 h-4 text-purple-600 rounded"
                          />
                          <span className="font-extrabold uppercase text-[10px] bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded">
                            {h.hazard_type}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500">
                            Sev: {h.severity} • Like: {h.likelihood}
                          </span>
                        </div>
                      </div>

                      <p className="font-bold text-slate-900 text-xs mt-1.5">{h.hazard_description}</p>
                      <p className="text-[11px] text-slate-600 mt-1">
                        <strong>Control:</strong> {h.control_measure}
                      </p>
                      {h.source_citation && (
                        <p className="text-[10px] text-purple-700 italic mt-0.5">
                          Citation: {h.source_citation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-200 font-semibold rounded-lg text-xs"
          >
            Close
          </button>

          {suggestedHazards.length > 0 && (
            <button
              onClick={handleApplySelected}
              disabled={selectedIndices.length === 0}
              className="px-5 py-2 bg-purple-700 hover:bg-purple-600 text-white font-bold rounded-lg shadow-sm text-xs disabled:opacity-50"
            >
              Add {selectedIndices.length} Selected Hazard(s) to Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
