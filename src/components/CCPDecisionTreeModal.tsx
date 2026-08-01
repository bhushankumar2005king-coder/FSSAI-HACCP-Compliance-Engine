import React from 'react';
import { GitBranch, CheckCircle2, XCircle, AlertCircle, Sparkles, HelpCircle, X, ShieldAlert, ArrowRight } from 'lucide-react';
import { Hazard, ProcessStep, CCPDecision } from '../types/haccp';
import { evaluateCodexDecisionTree, DecisionTreeResult } from '../utils/codexDecisionTree';

interface CCPDecisionTreeModalProps {
  hazard: Hazard;
  step: ProcessStep;
  decision?: CCPDecision;
  onSaveDecision: (decision: CCPDecision) => void;
  onClose: () => void;
}

export const CCPDecisionTreeModal: React.FC<CCPDecisionTreeModalProps> = ({
  hazard,
  step,
  decision,
  onSaveDecision,
  onClose
}) => {
  const [q1, setQ1] = React.useState<boolean>(decision?.q1_control_measure_exists ?? true);
  const [q2, setQ2] = React.useState<boolean>(decision?.q2_step_designed_to_control ?? true);
  const [q3, setQ3] = React.useState<boolean>(decision?.q3_contamination_could_exceed_limit ?? true);
  const [q4, setQ4] = React.useState<boolean>(decision?.q4_later_step_controls_it ?? false);
  const [overrideComment, setOverrideComment] = React.useState<string>(decision?.override_comment || '');

  const [aiExplanation, setAiExplanation] = React.useState<string>('');
  const [isAiLoading, setIsAiLoading] = React.useState<boolean>(false);

  // Compute Codex logic in real-time
  const evalResult: DecisionTreeResult = evaluateCodexDecisionTree(q1, q2, q3, q4);

  const handleSave = () => {
    onSaveDecision({
      hazard_id: hazard.id,
      q1_control_measure_exists: q1,
      q2_step_designed_to_control: q2,
      q3_contamination_could_exceed_limit: q3,
      q4_later_step_controls_it: q4,
      is_ccp: evalResult.isCCP,
      reasoning: evalResult.reasoning,
      override_comment: overrideComment
    });
    onClose();
  };

  const handleFetchAiExplanation = async () => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/explain-ccp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stepName: step.step_name,
          hazardDescription: hazard.hazard_description,
          isCCP: evalResult.isCCP,
          reasoning: evalResult.reasoning
        })
      });
      const data = await res.json();
      if (data.explanation) {
        setAiExplanation(data.explanation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 text-slate-900 rounded-lg">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                CCP Decision Tree Inspector
              </h3>
              <p className="text-xs text-slate-400">
                Transparent 4-Question Logic Evaluation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto text-xs">
          {/* Target Hazard Context */}
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Process Step #{step.step_no}</span>
              <h4 className="font-bold text-slate-900 text-sm">{step.step_name}</h4>
              <p className="text-slate-600 text-xs mt-1">{step.description}</p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-slate-200 pt-2 md:pt-0 md:pl-4">
              <span className="text-[10px] font-bold uppercase text-slate-400">Target Hazard ({hazard.hazard_type.toUpperCase()})</span>
              <p className="font-bold text-slate-900 text-xs text-rose-900 mt-0.5">{hazard.hazard_description}</p>
              <p className="text-slate-600 text-[11px] mt-1">
                <strong>Control Measure:</strong> {hazard.control_measure}
              </p>
            </div>
          </div>

          {/* Question Toggles */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-500">
              CCP Decision Tree Questions (Interactive Toggles)
            </h4>

            {/* Q1 */}
            <div className={`p-4 rounded-lg border transition ${q1 ? 'bg-slate-50 border-slate-300' : 'bg-red-50/60 border-red-200'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-900 bg-slate-200 px-2 py-0.5 rounded text-xs">Q1</span>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">Do control preventive measure(s) exist for the identified hazard?</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">If NO, modify step or process to introduce control before evaluating CCP.</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setQ1(true)}
                    className={`px-3 py-1 font-bold rounded-md transition ${q1 ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setQ1(false)}
                    className={`px-3 py-1 font-bold rounded-md transition ${!q1 ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>

            {/* Q2 */}
            <div className={`p-4 rounded-lg border transition ${!q1 ? 'opacity-40 pointer-events-none bg-slate-100' : q2 ? 'bg-amber-50/80 border-amber-300' : 'bg-slate-50 border-slate-300'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-900 bg-slate-200 px-2 py-0.5 rounded text-xs">Q2</span>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">Is the step specifically designed to eliminate or reduce the likely occurrence of the hazard to an acceptable level?</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">e.g., thermal pasteurization, metal detection, sterilization. If YES → CCP!</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setQ2(true)}
                    className={`px-3 py-1 font-bold rounded-md transition ${q2 ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setQ2(false)}
                    className={`px-3 py-1 font-bold rounded-md transition ${!q2 ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>

            {/* Q3 */}
            <div className={`p-4 rounded-lg border transition ${!q1 || q2 ? 'opacity-40 pointer-events-none bg-slate-100' : q3 ? 'bg-slate-50 border-slate-300' : 'bg-emerald-50/50 border-emerald-200'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-900 bg-slate-200 px-2 py-0.5 rounded text-xs">Q3</span>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">Could contamination with identified hazard(s) occur in excess of acceptable level(s) or increase to unacceptable levels?</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">If NO → Not a CCP (stop).</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setQ3(true)}
                    className={`px-3 py-1 font-bold rounded-md transition ${q3 ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setQ3(false)}
                    className={`px-3 py-1 font-bold rounded-md transition ${!q3 ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>

            {/* Q4 */}
            <div className={`p-4 rounded-lg border transition ${!q1 || q2 || !q3 ? 'opacity-40 pointer-events-none bg-slate-100' : q4 ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/80 border-amber-300'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-900 bg-slate-200 px-2 py-0.5 rounded text-xs">Q4</span>
                  <div>
                    <p className="font-bold text-slate-900 text-xs">Will a subsequent step eliminate identified hazard(s) or reduce likely occurrence to acceptable level(s)?</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">If YES → Controlled downstream (Not a CCP at this step). If NO → CCP!</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={() => setQ4(true)}
                    className={`px-3 py-1 font-bold rounded-md transition ${q4 ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setQ4(false)}
                    className={`px-3 py-1 font-bold rounded-md transition ${!q4 ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'}`}
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Computed Decision Outcome Box */}
          <div className={`p-4 rounded-xl border-2 shadow-sm ${
            evalResult.isCCP
              ? 'bg-amber-500/10 border-amber-500 text-amber-950'
              : 'bg-emerald-50 border-emerald-500 text-emerald-950'
          }`}>
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <GitBranch className={`w-5 h-5 ${evalResult.isCCP ? 'text-amber-600' : 'text-emerald-600'}`} />
                <h4 className="font-bold text-sm">
                  Computed Determination: {evalResult.isCCP ? 'CRITICAL CONTROL POINT (CCP)' : 'NOT A CCP (Control Point / PRP)'}
                </h4>
              </div>

              <span className={`px-2.5 py-0.5 font-extrabold text-xs rounded uppercase ${
                evalResult.isCCP ? 'bg-amber-600 text-white' : 'bg-emerald-600 text-white'
              }`}>
                {evalResult.isCCP ? 'CCP REQUIRED' : 'NO CCP'}
              </span>
            </div>

            <p className="font-medium text-xs leading-relaxed">{evalResult.reasoning}</p>
          </div>

          {/* Optional AI Plain Language Explanation */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slate-800 flex items-center gap-1.5 text-xs">
                <Sparkles className="w-4 h-4 text-purple-600" />
                Plain-Language Guidance for Factory Workers (AI Assistant)
              </span>

              <button
                type="button"
                onClick={handleFetchAiExplanation}
                disabled={isAiLoading}
                className="px-3 py-1 bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold rounded-md text-xs transition disabled:opacity-50"
              >
                {isAiLoading ? 'Generating...' : 'Explain in Simple Terms'}
              </button>
            </div>

            {aiExplanation && (
              <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-lg text-purple-950 space-y-2 text-xs leading-relaxed">
                <p>{aiExplanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-200 font-semibold rounded-lg text-xs"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg shadow-sm text-xs"
          >
            Save Decision
          </button>
        </div>
      </div>
    </div>
  );
};
