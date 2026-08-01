import React from 'react';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import { RegulatoryReference } from '../types/haccp';

interface RegulatoryReferenceTableProps {
  references: RegulatoryReference[];
  onAddReference: (ref: Omit<RegulatoryReference, 'id'>) => void;
  onDeleteReference: (id: string) => void;
  onUpdateVerificationDate?: (id: string, newDate: string) => void;
}

export const RegulatoryReferenceTable: React.FC<RegulatoryReferenceTableProps> = ({
  references,
  onAddReference,
  onDeleteReference,
}) => {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [param, setParam] = React.useState('');
  const [limit, setLimit] = React.useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!param.trim()) return;

    onAddReference({
      parameter: param.trim(),
      limit_or_requirement: limit.trim() || 'Conformity to FSSAI Standards',
      source: 'FSSAI Schedule 4 Regulations',
      last_verified_date: new Date().toISOString().split('T')[0]
    });

    setParam('');
    setLimit('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Header */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-slate-800 text-white rounded-md">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Step 5: Food Safety & Regulatory Reference Library Matrix
            </h2>
            <p className="text-xs text-slate-500">
              Legal thresholds, MRLs, and statutory standard citations
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Regulatory Citation</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="p-4 bg-slate-50 border-b border-slate-200 text-xs">
          <div className="font-bold text-slate-900 mb-2">Add New Regulatory Citation Parameter</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Parameter / Standard Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={param}
                onChange={(e) => setParam(e.target.value)}
                placeholder="e.g. Lead MRL in Fruit Juice"
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Limit or Requirement</label>
              <input
                type="text"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                placeholder="e.g. Maximum 0.2 mg/kg"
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
              Save Citation
            </button>
          </div>
        </form>
      )}

      {/* Reference Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4 w-48">Parameter / Quality Standard</th>
              <th className="py-3 px-4 min-w-[240px]">Legal Threshold or Regulatory Requirement</th>
              <th className="py-3 px-4 w-12 text-center">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {references.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/80 transition">
                <td className="py-3 px-4 font-bold text-slate-900">{r.parameter}</td>
                <td className="py-3 px-4 text-slate-800 leading-relaxed">{r.limit_or_requirement}</td>

                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => onDeleteReference(r.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                    title="Delete Citation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
