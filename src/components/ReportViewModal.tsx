import React from 'react';
import { 
  HACCPPlanState, 
  ProcessStep, 
  Hazard, 
  CCPDecision, 
  CCPPlan, 
  RegulatoryReference 
} from '../types/haccp';
import { 
  Printer, 
  X, 
  ShieldCheck, 
  Building2, 
  FileText, 
  BookOpen, 
  Award, 
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Thermometer,
  Flame,
  Box,
  Clock,
  User,
  Activity,
  FileCheck,
  Mail,
  Package,
  ShieldAlert,
  Scale,
  Workflow,
  Check,
  CheckCircle
} from 'lucide-react';

interface ReportViewModalProps {
  state: HACCPPlanState;
  onClose: () => void;
}

export const ReportViewModal: React.FC<ReportViewModalProps> = ({ state, onClose }) => {
  const { plantDetails, steps, hazards, decisions, ccpPlans, regulatoryReferences } = state;

  const totalSteps = steps.length;
  const totalHazards = hazards.length;
  const totalCCPs = Object.values(decisions).filter((d: CCPDecision) => d.is_ccp).length;

  const bioCount = hazards.filter((h) => h.hazard_type === 'biological').length;
  const chemCount = hazards.filter((h) => h.hazard_type === 'chemical').length;
  const physCount = hazards.filter((h) => h.hazard_type === 'physical').length;

  const handlePrint = () => {
    window.print();
  };

  const getStepIcon = (stepName: string) => {
    const name = stepName.toLowerCase();
    if (name.includes('heat') || name.includes('pasteur') || name.includes('cook') || name.includes('bake') || name.includes('retort') || name.includes('sterili')) {
      return <Flame className="w-4 h-4 text-amber-600" />;
    }
    if (name.includes('cool') || name.includes('chillar') || name.includes('freeze') || name.includes('refrigerat') || name.includes('cold')) {
      return <Thermometer className="w-4 h-4 text-blue-600" />;
    }
    if (name.includes('pack') || name.includes('fill') || name.includes('seal') || name.includes('box') || name.includes('label')) {
      return <Box className="w-4 h-4 text-purple-600" />;
    }
    if (name.includes('receiv') || name.includes('stor') || name.includes('wareh') || name.includes('intake')) {
      return <Package className="w-4 h-4 text-emerald-600" />;
    }
    return <Layers className="w-4 h-4 text-slate-600" />;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-center overflow-y-auto p-2 sm:p-4 md:p-6 print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[95vh] print:max-h-none print:shadow-none print:rounded-none">
        {/* Modal Navigation Top Bar (Hidden during print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 print:hidden shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                SafetyLogic Food Compliance Engine — Executive HACCP Master Plan
              </h2>
              <p className="text-xs text-slate-400">
                Official Codex Alimentarius Audit & Verification Documentation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF Report</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Executive Report Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-8 print:p-0 print:overflow-visible text-slate-900">
          
          {/* Document Header Banner */}
          <div className="border-b-2 border-slate-900 pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 bg-slate-900 text-white text-[10px] font-extrabold uppercase rounded tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    Official HACCP Compliance Plan
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    Doc ID: SL-HACCP-{plantDetails.fssai_license_no || '2026-REG'}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  {plantDetails.fbo_name || 'Food Manufacturing Establishment'}
                </h1>
                <p className="text-sm font-semibold text-slate-600 mt-0.5">
                  Hazard Analysis Critical Control Point (HACCP) Safety Plan & Process Flow
                </p>
              </div>

              <div className="text-right border-l-2 border-slate-200 pl-4 space-y-1 text-xs text-slate-600">
                <p><strong>Compliance System:</strong> SafetyLogic Engine v2.4</p>
                <p><strong>Generated Date:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="flex items-center justify-end gap-1">
                  <strong>Status:</strong> 
                  <span className="text-emerald-700 font-extrabold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> AUDIT READY
                  </span>
                </p>
              </div>
            </div>

            {/* Executive KPI Summary Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-lg">
                  <Workflow className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Total Process Steps</span>
                  <strong className="text-lg font-black text-slate-900">{totalSteps} Steps</strong>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 bg-amber-100 text-amber-700 rounded-lg">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Evaluated Hazards</span>
                  <strong className="text-lg font-black text-slate-900">{totalHazards} Total</strong>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Critical Control Points</span>
                  <strong className="text-lg font-black text-emerald-700">{totalCCPs} CCP(s)</strong>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 bg-purple-100 text-purple-700 rounded-lg">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Hazard Breakdown</span>
                  <div className="text-[10px] font-bold text-slate-700 flex gap-1.5 mt-0.5">
                    <span className="text-rose-600">Bio: {bioCount}</span>
                    <span className="text-purple-600">Chem: {chemCount}</span>
                    <span className="text-amber-600">Phys: {physCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 1: Facility Profile & FBO Details */}
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>Section 1: Facility & FBO Profile</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 p-4 bg-slate-50/80 rounded-xl border border-slate-200 text-xs">
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Business Operator Name</span>
                <strong className="text-slate-900 text-sm block truncate mt-0.5">{plantDetails.fbo_name}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">License / Reg No.</span>
                <strong className="text-slate-900 text-sm block font-mono mt-0.5">{plantDetails.fssai_license_no || 'N/A'}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Product Sector</span>
                <strong className="text-slate-900 text-sm block capitalize mt-0.5">{plantDetails.product_category.replace('_', ' ')}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Product Line / Item</span>
                <strong className="text-slate-900 text-sm block truncate mt-0.5">{plantDetails.product_name}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-400" /> HACCP Team Leader
                </span>
                <strong className="text-slate-900 text-sm block mt-0.5">{plantDetails.team_leader || 'Quality Assurance Lead'}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" /> Contact Email
                </span>
                <strong className="text-slate-900 text-sm block truncate mt-0.5">{plantDetails.contact_email}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Target Consumer</span>
                <strong className="text-slate-900 text-sm block mt-0.5">{plantDetails.target_consumer}</strong>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200/80">
                <span className="text-slate-400 font-bold block text-[10px] uppercase">Storage Conditions</span>
                <strong className="text-slate-900 text-sm block mt-0.5">{plantDetails.storage_packaging}</strong>
              </div>
            </div>
          </div>

          {/* Section 2: Visual Process Flowchart Diagram */}
          <div>
            <div className="flex items-center justify-between text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Workflow className="w-4 h-4 text-emerald-600" />
                <span>Section 2: Process Flow Diagram & Control Mapping</span>
              </div>
              <span className="text-[10px] text-slate-500 font-normal normal-case">
                Sequential flowchart mapping process steps to food safety controls
              </span>
            </div>

            {/* CSS & SVG Flowchart Canvas */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 border-b border-slate-200 pb-2">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Process Flow Architecture ({steps.length} Steps)
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span> CCP Step
                  </span>
                  <span className="flex items-center gap-1 text-slate-600 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block"></span> PRP Step
                  </span>
                </div>
              </div>

              {/* Sequential Step Nodes Grid / Path */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {steps.map((step, idx) => {
                  const stepHazards = hazards.filter((h) => h.step_no === step.step_no);
                  const stepCCPs = stepHazards
                    .map((h) => decisions[h.id])
                    .filter((d) => d && d.is_ccp);
                  const isCCPStep = stepCCPs.length > 0;

                  return (
                    <div key={step.step_no} className="relative flex flex-col">
                      <div className={`p-3.5 rounded-xl border flex flex-col justify-between h-full bg-white transition ${
                        isCCPStep 
                          ? 'border-emerald-500 ring-2 ring-emerald-500/10 shadow-xs' 
                          : 'border-slate-200 shadow-2xs'
                      }`}>
                        {/* Node Header */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-md bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center">
                              #{step.step_no}
                            </span>
                            <div className="p-1.5 bg-slate-100 rounded-md">
                              {getStepIcon(step.step_name)}
                            </div>
                          </div>

                          {isCCPStep ? (
                            <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-black rounded-full flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3" />
                              CCP
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded-md">
                              PRP
                            </span>
                          )}
                        </div>

                        {/* Step Title & Description */}
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs leading-snug line-clamp-2 mb-1">
                            {step.step_name}
                          </h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-tight">
                            {step.description}
                          </p>
                        </div>

                        {/* Hazards Badge row */}
                        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                          <span className="text-slate-400 font-medium">Hazards:</span>
                          <div className="flex items-center gap-1 font-bold">
                            {stepHazards.length === 0 ? (
                              <span className="text-slate-400 italic">None logged</span>
                            ) : (
                              <span className="px-1.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded font-bold">
                                {stepHazards.length} Evaluated
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Directional Connector Arrow between steps */}
                      {idx < steps.length - 1 && (
                        <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                          <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold shadow-2xs border border-white">
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Comprehensive Hazard Analysis Matrix */}
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200">
              <AlertOctagon className="w-4 h-4 text-amber-600" />
              <span>Section 3: Comprehensive Hazard Analysis Table</span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px]">
                    <th className="py-2.5 px-3 w-12 text-center">Step</th>
                    <th className="py-2.5 px-3 w-36">Step Name</th>
                    <th className="py-2.5 px-3 max-w-[220px]">Identified Hazard</th>
                    <th className="py-2.5 px-3 w-20">Type</th>
                    <th className="py-2.5 px-3 max-w-[220px]">Control / Preventive Measure</th>
                    <th className="py-2.5 px-3 w-20 text-center">CCP?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {hazards.map((h) => {
                    const step = steps.find((s) => s.step_no === h.step_no);
                    const dec = decisions[h.id];

                    return (
                      <tr key={h.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-center">#{h.step_no}</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{step?.step_name || 'N/A'}</td>
                        <td className="py-2.5 px-3 max-w-[220px] break-words whitespace-normal leading-snug font-medium text-slate-900">
                          {h.hazard_description}
                        </td>
                        <td className="py-2.5 px-3 uppercase text-[10px] font-bold">
                          <span className={`px-1.5 py-0.5 rounded ${
                            h.hazard_type === 'biological' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                            h.hazard_type === 'chemical' ? 'bg-purple-100 text-purple-800 border border-purple-200' : 
                            'bg-amber-100 text-amber-800 border border-amber-200'
                          }`}>
                            {h.hazard_type}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 max-w-[220px] break-words whitespace-normal leading-snug text-slate-700">
                          {h.control_measure}
                        </td>
                        <td className="py-2.5 px-3 text-center font-black">
                          {dec?.is_ccp ? (
                            <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] rounded-full inline-flex items-center gap-0.5 shadow-2xs">
                              <ShieldCheck className="w-3 h-3" /> YES
                            </span>
                          ) : (
                            <span className="text-slate-400 font-medium">No (PRP)</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: Master CCP Control Plan Sheet */}
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Section 4: CCP Master Control Plan Sheet</span>
            </div>

            {totalCCPs === 0 ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>No Critical Control Points (CCPs) defined yet. All hazards currently controlled via Prerequisites / Good Manufacturing Practices (PRPs).</span>
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px]">
                      <th className="py-2.5 px-3 w-28">CCP No.</th>
                      <th className="py-2.5 px-3 max-w-[200px]">Critical Limit(s)</th>
                      <th className="py-2.5 px-3 max-w-[220px]">Monitoring System</th>
                      <th className="py-2.5 px-3 max-w-[200px]">Corrective Action</th>
                      <th className="py-2.5 px-3 max-w-[160px]">Record Ref</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {Object.values(ccpPlans).map((plan: CCPPlan) => {
                      const hazard = hazards.find((h) => h.id === plan.ccp_decision_id);

                      return (
                        <tr key={plan.ccp_decision_id} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-extrabold text-emerald-700">
                            <span className="px-2 py-0.5 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded font-black inline-block mb-1">
                              {plan.ccp_number}
                            </span>
                            <span className="block text-[10px] text-slate-500 font-normal">
                              Step #{hazard?.step_no}
                            </span>
                          </td>
                          <td className="py-3 px-3 max-w-[200px] break-words whitespace-normal">
                            <div className="p-2 bg-amber-50 border border-amber-200 rounded text-slate-900 font-semibold leading-relaxed text-[11px]">
                              {plan.critical_limit}
                            </div>
                          </td>
                          <td className="py-3 px-3 max-w-[220px] break-words whitespace-normal text-slate-700 space-y-1">
                            <p className="flex items-start gap-1">
                              <span className="font-bold text-slate-900 shrink-0">Proc:</span> {plan.monitoring_procedure}
                            </p>
                            <p className="flex items-start gap-1">
                              <span className="font-bold text-slate-900 shrink-0">Freq:</span> {plan.monitoring_frequency}
                            </p>
                            <p className="flex items-start gap-1">
                              <span className="font-bold text-slate-900 shrink-0">Who:</span> {plan.monitoring_person}
                            </p>
                          </td>
                          <td className="py-3 px-3 max-w-[200px] break-words whitespace-normal text-slate-700 leading-snug">
                            {plan.corrective_action}
                          </td>
                          <td className="py-3 px-3 max-w-[160px] break-words whitespace-normal">
                            <span className="font-mono text-[10px] bg-slate-100 p-1 rounded block text-slate-900 font-bold border border-slate-200">
                              {plan.record_reference}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Section 5: Regulatory Reference Library */}
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200">
              <BookOpen className="w-4 h-4 text-purple-600" />
              <span>Section 5: Food Safety Regulatory Reference Citations</span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px]">
                    <th className="py-2.5 px-3 w-48">Parameter</th>
                    <th className="py-2.5 px-3 max-w-[280px]">Legal Threshold / Standard Limit</th>
                    <th className="py-2.5 px-3">Statutory Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {regulatoryReferences.map((ref) => (
                    <tr key={ref.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-slate-900">{ref.parameter}</td>
                      <td className="py-2.5 px-3 max-w-[280px] break-words whitespace-normal leading-snug text-slate-800">
                        {ref.limit_or_requirement}
                      </td>
                      <td className="py-2.5 px-3 italic text-slate-500">{ref.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verification Sign-Off Footer */}
          <div className="border-t-2 border-slate-900 pt-6 mt-8 grid grid-cols-2 gap-8 text-xs text-slate-700">
            <div>
              <p className="font-bold text-slate-900 mb-6">Prepared by HACCP Team Leader:</p>
              <div className="border-b border-slate-400 w-48 mb-1"></div>
              <p className="font-semibold">{plantDetails.team_leader || 'Team Leader Signature'}</p>
              <p className="text-[10px] text-slate-400">Date: ________________________</p>
            </div>

            <div>
              <p className="font-bold text-slate-900 mb-6">Approved by Quality Assurance Manager:</p>
              <div className="border-b border-slate-400 w-48 mb-1"></div>
              <p className="font-semibold">Quality Assurance Manager</p>
              <p className="text-[10px] text-slate-400">Date: ________________________</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


