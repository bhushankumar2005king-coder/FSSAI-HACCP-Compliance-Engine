import React from 'react';
import { Layers, Plus, ArrowUp, ArrowDown, Trash2, Edit2, Check, X } from 'lucide-react';
import { ProcessStep, FoodCategory } from '../types/haccp';

interface ProcessFlowBuilderProps {
  steps: ProcessStep[];
  category: FoodCategory;
  onAddStep: (stepName: string, description: string) => void;
  onMoveStep: (index: number, direction: 'up' | 'down') => void;
  onDeleteStep: (stepNo: number) => void;
  onUpdateStep: (stepNo: number, name: string, description: string) => void;
  onOpenAIWizardForStep?: (stepName: string, stepDescription: string) => void;
}

export const ProcessFlowBuilder: React.FC<ProcessFlowBuilderProps> = ({
  steps,
  category,
  onAddStep,
  onMoveStep,
  onDeleteStep,
  onUpdateStep,
  onOpenAIWizardForStep
}) => {
  const [isAdding, setIsAdding] = React.useState(false);
  const [newStepName, setNewStepName] = React.useState('');
  const [newStepDesc, setNewStepDesc] = React.useState('');

  const [editingStepNo, setEditingStepNo] = React.useState<number | null>(null);
  const [editName, setEditName] = React.useState('');
  const [editDesc, setEditDesc] = React.useState('');

  const handleCreateStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStepName.trim()) return;
    onAddStep(newStepName.trim(), newStepDesc.trim());
    setNewStepName('');
    setNewStepDesc('');
    setIsAdding(false);
  };

  const startEditing = (step: ProcessStep) => {
    setEditingStepNo(step.step_no);
    setEditName(step.step_name);
    setEditDesc(step.description);
  };

  const saveEditing = (stepNo: number) => {
    onUpdateStep(stepNo, editName, editDesc);
    setEditingStepNo(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      {/* Header */}
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-indigo-600 text-white rounded-md">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Step 2: Manufacturing Process Flow Builder
            </h2>
            <p className="text-xs text-slate-500">
              Sequential processing steps for {category.toUpperCase()} category ({steps.length} steps defined)
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Process Step</span>
        </button>
      </div>

      {/* Adding Form inline */}
      {isAdding && (
        <form onSubmit={handleCreateStep} className="p-4 bg-indigo-50/50 border-b border-indigo-100 text-xs">
          <div className="font-semibold text-indigo-950 mb-2 flex items-center justify-between">
            <span>Add New Custom Process Step</span>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
            <div className="md:col-span-1">
              <label className="block text-slate-700 font-medium mb-1">Step Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={newStepName}
                onChange={(e) => setNewStepName(e.target.value)}
                placeholder="e.g. Ultrasonic De-aeration or Steam Blanching"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-medium mb-1">Step Description / Operational Parameters</label>
              <input
                type="text"
                value={newStepDesc}
                onChange={(e) => setNewStepDesc(e.target.value)}
                placeholder="Describe equipment, temperatures, pressure, time, or handling instructions"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm"
            >
              Save Step
            </button>
          </div>
        </form>
      )}

      {/* Step List */}
      <div className="divide-y divide-slate-100">
        {steps.map((step, idx) => {
          const isEditing = editingStepNo === step.step_no;

          return (
            <div
              key={step.step_no}
              className="p-4 hover:bg-slate-50/80 transition flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
            >
              {/* Left Badge & Step Info */}
              <div className="flex items-start gap-3 flex-1">
                <div className="flex flex-col items-center justify-center min-w-[36px] h-[36px] bg-slate-900 text-white rounded-lg font-bold text-xs shadow-sm shrink-0 mt-0.5">
                  <span className="text-[10px] uppercase font-normal text-slate-400">Step</span>
                  <span>#{step.step_no}</span>
                </div>

                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-2 max-w-xl">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md font-bold text-slate-900"
                      />
                      <input
                        type="text"
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md text-slate-600 text-xs"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveEditing(step.step_no)}
                          className="flex items-center gap-1 px-2.5 py-1 bg-emerald-600 text-white rounded-md text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" /> Save
                        </button>
                        <button
                          onClick={() => setEditingStepNo(null)}
                          className="px-2.5 py-1 bg-slate-200 text-slate-700 rounded-md text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-slate-900 text-sm">{step.step_name}</h3>
                        {step.is_custom && (
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-semibold rounded border border-indigo-200">
                            Custom Step
                          </span>
                        )}
                      </div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{step.description}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {!isEditing && (
                <div className="flex items-center gap-1 shrink-0 self-end md:self-center border-t md:border-t-0 pt-2 md:pt-0">
                  {/* Move Up */}
                  <button
                    disabled={idx === 0}
                    onClick={() => onMoveStep(idx, 'up')}
                    className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 hover:bg-slate-200/60 rounded-md"
                    title="Move Step Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>

                  {/* Move Down */}
                  <button
                    disabled={idx === steps.length - 1}
                    onClick={() => onMoveStep(idx, 'down')}
                    className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 hover:bg-slate-200/60 rounded-md"
                    title="Move Step Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() => startEditing(step)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md"
                    title="Edit Step"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => onDeleteStep(step.step_no)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                    title="Delete Step"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
