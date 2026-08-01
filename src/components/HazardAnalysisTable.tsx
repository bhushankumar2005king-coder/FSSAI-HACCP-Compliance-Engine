import React from 'react';
import { AlertCircle, Plus, Sparkles, CheckCircle2, ShieldAlert, Edit3, Trash2, Loader2, Search } from 'lucide-react';
import { ProcessStep, Hazard, CCPDecision, RiskLevel, HazardType } from '../types/haccp';
import { calculateRiskLevel } from '../utils/codexDecisionTree';

interface HazardAnalysisTableProps {
  steps: ProcessStep[];
  hazards: Hazard[];
  decisions: Record<string, CCPDecision>;
  onAddHazard: (hazard: Omit<Hazard, 'id'>) => void;
  onUpdateHazard: (hazard: Hazard) => void;
  onDeleteHazard: (hazardId: string) => void;
  onOpenDecisionTreeModal: (hazardId: string) => void;
  onOpenAIHazardModal: () => void;
  onDeepAnalyzeUncoveredSteps?: () => void;
  onDeepAnalyzeStep?: (stepNo: number) => void;
  isAnalyzingUncovered?: boolean;
}

export const HazardAnalysisTable: React.FC<HazardAnalysisTableProps> = ({
  steps,
  hazards,
  decisions,
  onAddHazard,
  onUpdateHazard,
  onDeleteHazard,
  onOpenDecisionTreeModal,
  onOpenAIHazardModal,
  onDeepAnalyzeUncoveredSteps,
  onDeepAnalyzeStep,
  isAnalyzingUncovered = false
}) => {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [selectedStepNo, setSelectedStepNo] = React.useState<number>(steps[0]?.step_no || 1);
  const [hazardType, setHazardType] = React.useState<HazardType>('biological');
  const [hazardDesc, setHazardDesc] = React.useState('');
  const [severity, setSeverity] = React.value = React.useState<RiskLevel>('medium');
  const [likelihood, setLikelihood] = React.useState<RiskLevel>('medium');
  const [controlMeasure, setControlMeasure] = React.useState('');
  const [sourceCitation, setSourceCitation] = React.useState('');

  const [editingHazardId, setEditingHazardId] = React.useState<string | null>(null);

  const handleCreateHazard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hazardDesc.trim()) return;

    onAddHazard({
      step_no: selectedStepNo,
      hazard_type: hazardType,
      hazard_description: hazardDesc.trim(),
      severity,
      likelihood,
      control_measure: controlMeasure.trim() || 'General Prerequisite Program (PRP) Sanitation',
      source_citation: sourceCitation.trim() || 'FSSAI Schedule 4 Standards'
    });

    setHazardDesc('');
    setControlMeasure('');
    setSourceCitation('');
    setShowAddForm(false);
  };

  const uncoveredCount = steps.filter((s) => !hazards.some((h) => h.step_no === s.step_no)).length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Table Header */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-amber-600 text-white rounded-md">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Step 3: Hazard Analysis & Risk Assessment (Codex Principle 1)
            </h2>
            <p className="text-xs text-slate-500">
              Evaluated {hazards.length} hazards across {steps.length} process steps (Biological, Chemical & Physical)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {uncoveredCount > 0 && onDeepAnalyzeUncoveredSteps && (
            <button
              onClick={onDeepAnalyzeUncoveredSteps}
              disabled={isAnalyzingUncovered}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm transition animate-pulse"
              title="Deep analysis to automatically identify and add hazards for all uncovered process steps"
            >
              {isAnalyzingUncovered ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Analyzing {uncoveredCount} Uncovered Steps...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Deep Analyze & Add Hazards ({uncoveredCount} Uncovered)</span>
                </>
              )}
            </button>
          )}



          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Manual Hazard</span>
          </button>
        </div>
      </div>

      {/* Manual Add Hazard Form */}
      {showAddForm && (
        <form onSubmit={handleCreateHazard} className="p-4 bg-slate-50 border-b border-slate-200 text-xs">
          <div className="font-bold text-slate-900 mb-2">Add New Hazard to Process Step</div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Process Step</label>
              <select
                value={selectedStepNo}
                onChange={(e) => setSelectedStepNo(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              >
                {steps.map((s) => (
                  <option key={s.step_no} value={s.step_no}>
                    Step #{s.step_no}: {s.step_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Hazard Category</label>
              <select
                value={hazardType}
                onChange={(e) => setHazardType(e.target.value as HazardType)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              >
                <option value="biological">Biological (Microbial)</option>
                <option value="chemical">Chemical (Toxins/Residues)</option>
                <option value="physical">Physical (Metal/Foreign)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as RiskLevel)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              >
                <option value="low">Low (Minor illness)</option>
                <option value="medium">Medium (Moderate impact)</option>
                <option value="high">High (Severe/Fatal hazard)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Likelihood</label>
              <select
                value={likelihood}
                onChange={(e) => setLikelihood(e.target.value as RiskLevel)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              >
                <option value="low">Low (Rare occurrence)</option>
                <option value="medium">Medium (Occasional)</option>
                <option value="high">High (Frequent risk)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1">FSSAI / Codex Citation Source</label>
              <input
                type="text"
                value={sourceCitation}
                onChange={(e) => setSourceCitation(e.target.value)}
                placeholder="e.g. FSSAI Regulations 2.1 Dairy Standards"
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-slate-700 font-semibold mb-1">Hazard Description <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={hazardDesc}
                onChange={(e) => setHazardDesc(e.target.value)}
                placeholder="e.g. Survival of Salmonella spp. during thermal pasteurization"
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-slate-700 font-semibold mb-1">Proposed Control / Preventive Measure</label>
              <input
                type="text"
                value={controlMeasure}
                onChange={(e) => setControlMeasure(e.target.value)}
                placeholder="e.g. HTST thermal pasteurization at 72°C for 15 sec with auto diversion valve"
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-slate-900 text-white font-semibold rounded-md"
            >
              Add Hazard to Plan
            </button>
          </div>
        </form>
      )}

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4 w-16 text-center">Step #</th>
              <th className="py-3 px-4 w-40">Process Step</th>
              <th className="py-3 px-4 min-w-[220px]">Identified Hazard & Category</th>
              <th className="py-3 px-4 w-28">Risk Matrix (Sev × Like)</th>
              <th className="py-3 px-4 min-w-[200px]">Control / Preventive Measure</th>
              <th className="py-3 px-4 w-16 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {steps.map((step) => {
              const stepHazards = hazards.filter((h) => h.step_no === step.step_no);

              if (stepHazards.length === 0) {
                return (
                  <tr key={`empty-${step.step_no}`} className="bg-amber-50/30 hover:bg-amber-50/60 transition">
                    <td className="py-3 px-4 font-bold text-slate-500 text-center">#{step.step_no}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{step.step_name}</td>
                    <td className="py-3 px-4" colSpan={3}>
                      <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-amber-50/80 border border-amber-200/80 rounded-lg">
                        <div className="flex items-center gap-2 text-xs text-amber-900">
                          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>
                            <strong>No hazards detected yet for this step.</strong> Covered by default PRP or requires deep analysis.
                          </span>
                        </div>
                        {onDeepAnalyzeStep && (
                          <button
                            onClick={() => onDeepAnalyzeStep(step.step_no)}
                            disabled={isAnalyzingUncovered}
                            className="flex items-center gap-1.5 px-3 py-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-xs rounded-md shadow-sm transition shrink-0"
                          >
                            {isAnalyzingUncovered ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Analyzing...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 text-purple-200" />
                                <span>Deep Analyze & Add Hazard</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => {
                          setSelectedStepNo(step.step_no);
                          setShowAddForm(true);
                        }}
                        className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-semibold transition border border-slate-300"
                        title="Manually add a hazard to this step"
                      >
                        + Manual
                      </button>
                    </td>
                  </tr>
                );
              }

              return stepHazards.map((h, hIdx) => {
                const dec = decisions[h.id];
                const risk = calculateRiskLevel(h.severity, h.likelihood);

                let badgeColor = 'bg-slate-100 text-slate-700 border-slate-300';
                if (h.hazard_type === 'biological') badgeColor = 'bg-rose-50 text-rose-700 border-rose-200';
                if (h.hazard_type === 'chemical') badgeColor = 'bg-purple-50 text-purple-700 border-purple-200';
                if (h.hazard_type === 'physical') badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';

                return (
                  <tr key={h.id} className="hover:bg-slate-50/80 transition">
                    {/* Step No */}
                    {hIdx === 0 && (
                      <td
                        rowSpan={stepHazards.length}
                        className="py-3 px-4 font-bold text-slate-900 text-center bg-slate-50/40 border-r border-slate-100"
                      >
                        #{step.step_no}
                      </td>
                    )}

                    {/* Step Name */}
                    {hIdx === 0 && (
                      <td
                        rowSpan={stepHazards.length}
                        className="py-3 px-4 font-bold text-slate-900 bg-slate-50/40 border-r border-slate-100"
                      >
                        {step.step_name}
                      </td>
                    )}

                    {/* Hazard Info */}
                    <td className="py-3 px-4 max-w-[240px] break-words whitespace-normal">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 font-bold uppercase text-[10px] rounded border ${badgeColor}`}>
                          {h.hazard_type}
                        </span>
                        {h.is_ai_suggested && (
                          <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 text-[9px] font-semibold rounded shrink-0">
                            AI-Suggested
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-slate-900 text-xs leading-snug break-words">{h.hazard_description}</p>
                      {h.source_citation && (
                        <p className="text-[10px] text-slate-400 mt-1 italic break-words">
                          Ref: {h.source_citation}
                        </p>
                      )}
                    </td>

                    {/* Risk Rating */}
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1">
                        <span className={`px-2 py-0.5 rounded font-bold text-[10px] border w-fit ${risk.color}`}>
                          {risk.label} Risk
                        </span>
                        <span className="text-[10px] text-slate-500 whitespace-nowrap">
                          S: <strong className="capitalize">{h.severity}</strong> • L: <strong className="capitalize">{h.likelihood}</strong>
                        </span>
                      </div>
                    </td>

                    {/* Control Measure */}
                    <td className="py-3 px-4 max-w-[240px] break-words whitespace-normal">
                      <p className="text-slate-700 leading-relaxed text-xs break-words">{h.control_measure}</p>
                    </td>

                    {/* Delete Hazard */}
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => onDeleteHazard(h.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                        title="Delete Hazard"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              });
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
