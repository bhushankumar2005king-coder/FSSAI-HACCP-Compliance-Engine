import React from 'react';
import { ClipboardList, Edit, AlertCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CCPPlan, Hazard, ProcessStep } from '../types/haccp';

interface HACCPPlanTableProps {
  steps: ProcessStep[];
  hazards: Hazard[];
  ccpPlans: Record<string, CCPPlan>;
  decisions: Record<string, { is_ccp: boolean }>;
  onUpdateCCPPlan: (hazardId: string, updatedPlan: CCPPlan) => void;
}

export const HACCPPlanTable: React.FC<HACCPPlanTableProps> = ({
  steps,
  hazards,
  ccpPlans,
  decisions,
  onUpdateCCPPlan
}) => {
  const [editingHazardId, setEditingHazardId] = React.useState<string | null>(null);
  const [editForm, setEditForm] = React.useState<CCPPlan | null>(null);

  const ccpHazards = hazards.filter((h) => decisions[h.id]?.is_ccp);

  const startEdit = (hazardId: string, currentPlan: CCPPlan) => {
    setEditingHazardId(hazardId);
    setEditForm({ ...currentPlan });
  };

  const saveEdit = () => {
    if (editingHazardId && editForm) {
      onUpdateCCPPlan(editingHazardId, editForm);
      setEditingHazardId(null);
      setEditForm(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Header */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-amber-600 text-white rounded-md">
            <ClipboardList className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Step 4: Critical Control Point (CCP) Master Control Plan Sheet
            </h2>
            <p className="text-xs text-slate-500">
              Monitoring, Critical Limits, Corrective Actions & Verification Procedures for {ccpHazards.length} identified CCPs
            </p>
          </div>
        </div>
      </div>

      {ccpHazards.length === 0 ? (
        <div className="p-8 text-center bg-slate-50 text-xs">
          <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
          <p className="font-bold text-slate-800 text-sm">No Critical Control Points (CCPs) Currently Identified</p>
          <p className="text-slate-500 mt-1 max-w-lg mx-auto">
            All process hazards are managed under standard Prerequisite Programs (PRP) or operational Good Manufacturing Practices (GMP). If a process step is engineered specifically for hazard elimination (e.g. thermal pasteurization), run the Decision Tree above to flag it as a CCP.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4 w-28">CCP No. & Step</th>
                <th className="py-3 px-4 w-44">Controlled Hazard</th>
                <th className="py-3 px-4 min-w-[200px]">Critical Limit(s)</th>
                <th className="py-3 px-4 min-w-[220px]">Monitoring System (What/Freq/Who)</th>
                <th className="py-3 px-4 min-w-[200px]">Corrective Action(s)</th>
                <th className="py-3 px-4 min-w-[160px]">Verification & Records</th>
                <th className="py-3 px-4 w-16 text-center">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ccpHazards.map((h) => {
                const step = steps.find((s) => s.step_no === h.step_no);
                const plan = ccpPlans[h.id];

                if (!plan) return null;

                const isEditing = editingHazardId === h.id;

                return (
                  <tr key={h.id} className="hover:bg-slate-50/80 transition">
                    {/* CCP No */}
                    <td className="py-3 px-4 font-bold text-amber-900 bg-amber-50/40">
                      <span className="px-2 py-0.5 bg-amber-600 text-white rounded text-[11px] font-extrabold inline-block mb-1">
                        {plan.ccp_number}
                      </span>
                      <p className="text-[11px] text-slate-700 font-semibold">
                        Step #{h.step_no}: {step?.step_name}
                      </p>
                    </td>

                    {/* Controlled Hazard */}
                    <td className="py-3 px-4 max-w-[200px] break-words whitespace-normal">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                        {h.hazard_type}
                      </span>
                      <p className="font-semibold text-slate-900 leading-snug break-words">{h.hazard_description}</p>
                    </td>

                    {/* Critical Limits */}
                    <td className="py-3 px-4 max-w-[240px] break-words whitespace-normal">
                      {isEditing ? (
                        <textarea
                          value={editForm?.critical_limit || ''}
                          onChange={(e) =>
                            setEditForm((prev) => (prev ? { ...prev, critical_limit: e.target.value } : null))
                          }
                          className="w-full p-2 border border-slate-300 rounded text-xs"
                          rows={3}
                        />
                      ) : (
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded text-slate-900 font-semibold leading-relaxed break-words whitespace-normal">
                          {plan.critical_limit}
                        </div>
                      )}
                    </td>

                    {/* Monitoring */}
                    <td className="py-3 px-4 max-w-[220px] break-words whitespace-normal">
                      {isEditing ? (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            placeholder="What (Procedure)"
                            value={editForm?.monitoring_procedure || ''}
                            onChange={(e) =>
                              setEditForm((prev) => (prev ? { ...prev, monitoring_procedure: e.target.value } : null))
                            }
                            className="w-full p-1.5 border rounded text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Frequency"
                            value={editForm?.monitoring_frequency || ''}
                            onChange={(e) =>
                              setEditForm((prev) => (prev ? { ...prev, monitoring_frequency: e.target.value } : null))
                            }
                            className="w-full p-1.5 border rounded text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Responsible Person (Who)"
                            value={editForm?.monitoring_person || ''}
                            onChange={(e) =>
                              setEditForm((prev) => (prev ? { ...prev, monitoring_person: e.target.value } : null))
                            }
                            className="w-full p-1.5 border rounded text-xs"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1 text-slate-700 break-words whitespace-normal">
                          <p className="break-words"><strong>Procedure:</strong> {plan.monitoring_procedure}</p>
                          <p className="break-words"><strong>Frequency:</strong> {plan.monitoring_frequency}</p>
                          <p className="break-words"><strong>Responsible:</strong> {plan.monitoring_person}</p>
                        </div>
                      )}
                    </td>

                    {/* Corrective Action */}
                    <td className="py-3 px-4 max-w-[220px] break-words whitespace-normal">
                      {isEditing ? (
                        <textarea
                          value={editForm?.corrective_action || ''}
                          onChange={(e) =>
                            setEditForm((prev) => (prev ? { ...prev, corrective_action: e.target.value } : null))
                          }
                          className="w-full p-2 border border-slate-300 rounded text-xs"
                          rows={3}
                        />
                      ) : (
                        <p className="text-slate-700 leading-relaxed break-words whitespace-normal">{plan.corrective_action}</p>
                      )}
                    </td>

                    {/* Verification & Records */}
                    <td className="py-3 px-4 max-w-[200px] break-words whitespace-normal">
                      {isEditing ? (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            placeholder="Verification"
                            value={editForm?.verification_procedure || ''}
                            onChange={(e) =>
                              setEditForm((prev) => (prev ? { ...prev, verification_procedure: e.target.value } : null))
                            }
                            className="w-full p-1.5 border rounded text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Record Ref"
                            value={editForm?.record_reference || ''}
                            onChange={(e) =>
                              setEditForm((prev) => (prev ? { ...prev, record_reference: e.target.value } : null))
                            }
                            className="w-full p-1.5 border rounded text-xs"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1 text-slate-700 break-words whitespace-normal">
                          <p className="break-words"><strong>Verification:</strong> {plan.verification_procedure}</p>
                          <p className="break-words"><strong>Record:</strong> <span className="font-mono text-[11px] text-slate-900 bg-slate-100 px-1 py-0.5 rounded break-all">{plan.record_reference}</span></p>
                        </div>
                      )}
                    </td>

                    {/* Edit Actions */}
                    <td className="py-3 px-4 text-center">
                      {isEditing ? (
                        <button
                          onClick={saveEdit}
                          className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded text-xs shadow"
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          onClick={() => startEdit(h.id, plan)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                          title="Edit CCP Plan"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
