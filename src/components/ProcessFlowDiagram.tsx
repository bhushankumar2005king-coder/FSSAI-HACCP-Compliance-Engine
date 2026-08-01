import React, { useState, useRef, useEffect } from 'react';
import { 
  ProcessStep, 
  Hazard, 
  CCPDecision, 
  CCPPlan 
} from '../types/haccp';
import { 
  ShieldCheck, 
  Thermometer, 
  Flame, 
  Layers, 
  Filter, 
  Box, 
  PieChart,
  ChevronRight,
  CheckCircle2,
  X,
  AlertTriangle,
  FileText,
  Activity,
  CheckCircle
} from 'lucide-react';

interface ProcessFlowDiagramProps {
  steps: ProcessStep[];
  hazards: Hazard[];
  decisions: Record<string, CCPDecision>;
  ccpPlans: Record<string, CCPPlan>;
  productCategory: string;
}

export const ProcessFlowDiagram: React.FC<ProcessFlowDiagramProps> = ({
  steps,
  hazards,
  decisions,
  ccpPlans,
  productCategory
}) => {
  const [selectedStepNo, setSelectedStepNo] = useState<number | null>(null);
  const inspectorRef = useRef<HTMLDivElement>(null);

  // Compute stats
  const totalSteps = steps.length;
  const totalHazards = hazards.length;
  const ccpList = Object.values(decisions).filter((d: CCPDecision) => d.is_ccp);
  const totalCCPs = ccpList.length;

  const bioCount = hazards.filter((h) => h.hazard_type === 'biological').length;
  const chemCount = hazards.filter((h) => h.hazard_type === 'chemical').length;
  const physCount = hazards.filter((h) => h.hazard_type === 'physical').length;

  // Selected step details
  const activeStep = steps.find((s) => s.step_no === selectedStepNo);
  const activeHazards = activeStep ? hazards.filter((h) => h.step_no === activeStep.step_no) : [];

  // Smooth scroll to inspector when step is selected
  useEffect(() => {
    if (selectedStepNo !== null && inspectorRef.current) {
      inspectorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedStepNo]);

  const getStepIcon = (stepName: string) => {
    const name = stepName.toLowerCase();
    if (name.includes('heat') || name.includes('pasteur') || name.includes('cook') || name.includes('bake') || name.includes('retort') || name.includes('sterili')) {
      return <Flame className="w-4 h-4 text-amber-500" />;
    }
    if (name.includes('chill') || name.includes('cool') || name.includes('freeze') || name.includes('refrigerat')) {
      return <Thermometer className="w-4 h-4 text-cyan-500" />;
    }
    if (name.includes('pack') || name.includes('fill') || name.includes('seal') || name.includes('canning')) {
      return <Box className="w-4 h-4 text-emerald-500" />;
    }
    if (name.includes('sift') || name.includes('filter') || name.includes('metal') || name.includes('separat')) {
      return <Filter className="w-4 h-4 text-purple-500" />;
    }
    return <Layers className="w-4 h-4 text-slate-500" />;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      {/* Visual Header */}
      <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
        {/* Subtle Decorative Background Vector Pattern */}
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-8">
          <svg className="w-96 h-96 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-slate-400 font-medium">Category: <strong className="text-slate-200 capitalize">{productCategory.replace('_', ' ')}</strong></span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-white">
              End-to-End Process Flow & CCP Distribution Diagram
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl mt-1 leading-relaxed">
              Interactive process node map detailing critical control points, biological/chemical/physical hazard density, and preventative barrier positioning.
            </p>
          </div>

          {/* KPI Mini Grid */}
          <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur-sm p-3 rounded-xl border border-slate-700/80">
            <div className="px-3 py-1.5 text-center border-r border-slate-700">
              <div className="text-xs text-slate-400 font-medium">Steps</div>
              <div className="text-lg font-black text-white">{totalSteps}</div>
            </div>
            <div className="px-3 py-1.5 text-center border-r border-slate-700">
              <div className="text-xs text-slate-400 font-medium">Hazards</div>
              <div className="text-lg font-black text-amber-400">{totalHazards}</div>
            </div>
            <div className="px-3 py-1.5 text-center">
              <div className="text-xs text-slate-400 font-medium">CCPs</div>
              <div className="text-lg font-black text-emerald-400">{totalCCPs}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Flow Grid Canvas */}
      <div className="p-6 bg-slate-50/60">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center justify-between">
          <span>Sequential Process Flow Nodes (Click step node or 'Details' for deep analysis)</span>
          <span className="text-slate-400 font-normal">Click any node to view full details</span>
        </div>

        {/* Process Flow Node Chain */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {steps.map((step) => {
            const stepHazards = hazards.filter((h) => h.step_no === step.step_no);
            const stepCCPs = stepHazards
              .map((h) => decisions[h.id])
              .filter((d) => d && d.is_ccp);

            const isSelected = selectedStepNo === step.step_no;

            const bioStepCount = stepHazards.filter((h) => h.hazard_type === 'biological').length;
            const chemStepCount = stepHazards.filter((h) => h.hazard_type === 'chemical').length;
            const physStepCount = stepHazards.filter((h) => h.hazard_type === 'physical').length;

            return (
              <div
                key={step.step_no}
                onClick={() => setSelectedStepNo(step.step_no)}
                className={`relative group cursor-pointer p-4 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-white border-slate-900 shadow-md ring-2 ring-slate-900/20'
                    : stepCCPs.length > 0
                    ? 'bg-white border-emerald-300 hover:border-emerald-500 shadow-2xs hover:shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-400 shadow-2xs hover:shadow-md'
                }`}
              >
                {/* Node Top Row */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                      {step.step_no}
                    </span>
                    <div className="p-1.5 bg-slate-100 rounded-md shrink-0">
                      {getStepIcon(step.step_name)}
                    </div>
                  </div>

                  {/* CCP Badges if present */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {stepCCPs.length > 0 ? (
                      stepCCPs.map((ccpDec) => {
                        const plan = ccpPlans[ccpDec.hazard_id];
                        return (
                          <span
                            key={ccpDec.hazard_id}
                            className="px-2 py-0.5 bg-emerald-600 text-white font-black text-[10px] rounded-full shadow-2xs flex items-center gap-1"
                          >
                            <ShieldCheck className="w-3 h-3" />
                            {plan?.ccp_number || 'CCP'}
                          </span>
                        );
                      })
                    ) : (
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-500 font-semibold text-[10px] rounded-md border border-slate-200">
                        PRP Step
                      </span>
                    )}
                  </div>
                </div>

                {/* Step Title & Description */}
                <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-1 group-hover:text-slate-800">
                  {step.step_name}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                  {step.description}
                </p>

                {/* Bottom Badges */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    {bioStepCount > 0 && (
                      <span className="px-1.5 py-0.5 bg-rose-50 text-rose-700 font-bold rounded border border-rose-200" title={`${bioStepCount} Biological Hazard(s)`}>
                        Bio: {bioStepCount}
                      </span>
                    )}
                    {chemStepCount > 0 && (
                      <span className="px-1.5 py-0.5 bg-purple-50 text-purple-700 font-bold rounded border border-purple-200" title={`${chemStepCount} Chemical Hazard(s)`}>
                        Chem: {chemStepCount}
                      </span>
                    )}
                    {physStepCount > 0 && (
                      <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 font-bold rounded border border-amber-200" title={`${physStepCount} Physical Hazard(s)`}>
                        Phys: {physStepCount}
                      </span>
                    )}
                    {stepHazards.length === 0 && (
                      <span className="text-amber-600 font-semibold italic text-[10px]">No hazard identified</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedStepNo(step.step_no);
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Details</span> <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Selected Step Inspector */}
        {activeStep && (
          <div ref={inspectorRef} className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 shadow-lg mb-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-900 font-black text-sm flex items-center justify-center">
                  #{activeStep.step_no}
                </span>
                <div>
                  <h4 className="font-extrabold text-base text-white">{activeStep.step_name}</h4>
                  <p className="text-xs text-slate-400">{activeStep.description}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStepNo(null)}
                className="text-xs px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition"
              >
                Close Details
              </button>
            </div>

            {/* Hazards for this step */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Associated Hazards ({activeHazards.length})</span>
                {activeHazards.length > 0 && (
                  <span className="text-emerald-400 font-semibold">
                    {activeHazards.filter(h => decisions[h.id]?.is_ccp).length} Critical Control Point(s)
                  </span>
                )}
              </div>

              {activeHazards.length === 0 ? (
                <div className="p-3 bg-slate-800/60 rounded-lg text-xs text-slate-400 italic">
                  No hazards logged for this step yet. Use Deep Analysis in Step 3 to auto-generate hazards or add manually.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeHazards.map((h) => {
                    const dec = decisions[h.id];
                    const plan = ccpPlans[h.id];

                    return (
                      <div key={h.id} className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-xs space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-0.5 font-bold uppercase text-[10px] rounded ${
                            h.hazard_type === 'biological' ? 'bg-rose-900/60 text-rose-300 border border-rose-700' :
                            h.hazard_type === 'chemical' ? 'bg-purple-900/60 text-purple-300 border border-purple-700' :
                            'bg-amber-900/60 text-amber-300 border border-amber-700'
                          }`}>
                            {h.hazard_type}
                          </span>

                          {dec?.is_ccp && (
                            <span className="px-2 py-0.5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-full flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3" />
                              {plan?.ccp_number || 'CCP'}
                            </span>
                          )}
                        </div>

                        <p className="font-semibold text-slate-200 leading-snug">{h.hazard_description}</p>
                        <p className="text-[11px] text-slate-400"><strong>Control:</strong> {h.control_measure}</p>

                        {plan && (
                          <div className="p-2 bg-emerald-950/40 border border-emerald-800/60 rounded text-[11px] text-emerald-200 mt-2">
                            <strong>Critical Limit:</strong> {plan.critical_limit}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal Overlay for Step Details */}
        {activeStep && (
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
            <div className="bg-slate-900 text-white rounded-2xl max-w-2xl w-full border border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
              {/* Modal Header */}
              <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center shadow-sm">
                    #{activeStep.step_no}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-lg text-white leading-tight">
                      {activeStep.step_name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Process Step Specification & Food Safety Controls
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedStepNo(null)}
                  className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5 text-xs">
                {/* Description Box */}
                <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700/80">
                  <div className="font-bold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Process Description & Parameters
                  </div>
                  <p className="text-slate-200 text-xs leading-relaxed">
                    {activeStep.description || 'No detailed description specified for this manufacturing step.'}
                  </p>
                </div>

                {/* Hazards List Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h4 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Identified Food Safety Hazards ({activeHazards.length})</span>
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Category: <strong className="text-slate-200 capitalize">{productCategory.replace('_', ' ')}</strong>
                  </span>
                </div>

                {/* Hazards List */}
                {activeHazards.length === 0 ? (
                  <div className="p-6 bg-slate-800/40 rounded-xl border border-dashed border-slate-700 text-center space-y-2">
                    <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto opacity-80" />
                    <p className="text-slate-300 font-semibold text-xs">No Hazards Evaluated for this Step</p>
                    <p className="text-slate-400 text-[11px] max-w-sm mx-auto">
                      Click 'Deep Analyze' in the Hazard Analysis Table or add custom biological, chemical, or physical hazards.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {activeHazards.map((h) => {
                      const dec = decisions[h.id];
                      const plan = ccpPlans[h.id];

                      return (
                        <div key={h.id} className="p-4 bg-slate-800/90 rounded-xl border border-slate-700 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-0.5 font-extrabold uppercase text-[10px] rounded-md ${
                                h.hazard_type === 'biological' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                                h.hazard_type === 'chemical' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                                'bg-amber-950 text-amber-300 border border-amber-800'
                              }`}>
                                {h.hazard_type}
                              </span>

                              <span className="text-[10px] px-2 py-0.5 bg-slate-700 text-slate-300 rounded font-semibold">
                                Severity: <strong className="capitalize text-white">{h.severity}</strong> | Likelihood: <strong className="capitalize text-white">{h.likelihood}</strong>
                              </span>
                            </div>

                            {dec?.is_ccp ? (
                              <span className="px-2.5 py-1 bg-emerald-500 text-slate-950 font-black text-[11px] rounded-full flex items-center gap-1 shadow-sm">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                {plan?.ccp_number || 'Critical Control Point'}
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-[10px] font-semibold rounded">
                                PRP / Operational Control
                              </span>
                            )}
                          </div>

                          <div>
                            <div className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">Hazard Potential & Specific Agent</div>
                            <p className="text-slate-100 font-medium text-xs leading-snug">{h.hazard_description}</p>
                          </div>

                          <div className="p-2.5 bg-slate-900/80 rounded-lg border border-slate-700/60 text-[11px] space-y-1">
                            <span className="text-emerald-400 font-bold block">Preventative Control Measure:</span>
                            <p className="text-slate-300 leading-relaxed">{h.control_measure}</p>
                          </div>

                          {plan && (
                            <div className="p-3 bg-emerald-950/60 border border-emerald-800/80 rounded-xl space-y-2 text-[11px]">
                              <div className="font-extrabold text-emerald-300 flex items-center justify-between">
                                <span>CCP Master Control Parameters ({plan.ccp_number})</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-emerald-100">
                                <div>
                                  <span className="text-emerald-400 font-semibold block text-[10px]">Critical Limit:</span>
                                  <span>{plan.critical_limit}</span>
                                </div>
                                <div>
                                  <span className="text-emerald-400 font-semibold block text-[10px]">Monitoring Frequency:</span>
                                  <span>{plan.monitoring_frequency}</span>
                                </div>
                                <div>
                                  <span className="text-emerald-400 font-semibold block text-[10px]">Procedure:</span>
                                  <span>{plan.monitoring_procedure}</span>
                                </div>
                                <div>
                                  <span className="text-emerald-400 font-semibold block text-[10px]">Responsible Person:</span>
                                  <span>{plan.monitoring_person}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
                <span className="text-[11px] text-slate-400">
                  Step #{activeStep.step_no} of {steps.length}
                </span>

                <button
                  onClick={() => setSelectedStepNo(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition"
                >
                  Close Specification
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Hazard Risk Distribution Summary Graphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Chart 1: Hazard Type Breakdown */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs mb-3">
              <PieChart className="w-4 h-4 text-purple-600" />
              <span>Hazard Classification Breakdown</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Biological Hazards</span>
                  <span>{bioCount} ({totalHazards ? Math.round((bioCount / totalHazards) * 100) : 0}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full"
                    style={{ width: `${totalHazards ? (bioCount / totalHazards) * 100 : 0}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Chemical Hazards</span>
                  <span>{chemCount} ({totalHazards ? Math.round((chemCount / totalHazards) * 100) : 0}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${totalHazards ? (chemCount / totalHazards) * 100 : 0}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                  <span>Physical Contaminants</span>
                  <span>{physCount} ({totalHazards ? Math.round((physCount / totalHazards) * 100) : 0}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${totalHazards ? (physCount / totalHazards) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2: Control Points Summary */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Barriers & CCP Control Coverage</span>
            </div>

            <div className="flex items-center justify-around py-2">
              <div className="text-center">
                <div className="text-2xl font-black text-slate-900">{totalSteps - totalCCPs}</div>
                <div className="text-[11px] text-slate-500 font-medium">PRP Steps</div>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div className="text-center">
                <div className="text-2xl font-black text-emerald-600">{totalCCPs}</div>
                <div className="text-[11px] text-emerald-700 font-bold">Critical Control Points</div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center border-t border-slate-100 pt-2 mt-2">
              All identified CCPs mapped with validated monitoring limits & corrective protocols.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

