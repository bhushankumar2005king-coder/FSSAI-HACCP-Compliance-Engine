import React from 'react';
import { FoodCategory, HACCPPlanState, PlantDetails, ProcessStep, Hazard, CCPDecision, CCPPlan, RegulatoryReference } from './types/haccp';
import { KNOWLEDGE_BASE } from './data/knowledgeBase';
import { evaluateCodexDecisionTree } from './utils/codexDecisionTree';
import { generateDeepHazardsForStep } from './utils/fallbackHazardGenerator';

import { Header } from './components/Header';
import { PlantInfoForm } from './components/PlantInfoForm';
import { ProcessFlowBuilder } from './components/ProcessFlowBuilder';
import { ProcessFlowDiagram } from './components/ProcessFlowDiagram';
import { HazardAnalysisTable } from './components/HazardAnalysisTable';
import { CCPDecisionTreeModal } from './components/CCPDecisionTreeModal';
import { HACCPPlanTable } from './components/HACCPPlanTable';
import { RegulatoryReferenceTable } from './components/RegulatoryReferenceTable';
import { AIHazardModal } from './components/AIHazardModal';
import { ReportViewModal } from './components/ReportViewModal';

const INITIAL_CATEGORY: FoodCategory = 'dairy';

export default function App() {
  const [state, setState] = React.useState<HACCPPlanState>(() => {
    // Try restoring from localStorage first
    const saved = localStorage.getItem('fssai_haccp_plan_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved state:', e);
      }
    }

    // Default to Dairy template
    const tmpl = KNOWLEDGE_BASE[INITIAL_CATEGORY];
    return {
      plantDetails: {
        fbo_name: 'Swastik Dairy & Foods Pvt. Ltd.',
        fssai_license_no: '10021022000456',
        unit_address: 'Plot No. 42, GIDC Industrial Estate, Anand, Gujarat - 388001',
        contact_email: 'qa@swastikdairy.in',
        contact_phone: '+91 98765 43210',
        product_name: 'Pasteurized Toned Liquid Milk',
        product_category: 'dairy',
        intended_use: 'Direct human consumption and culinary preparation',
        target_consumer: 'General population including infants & elderly',
        storage_packaging: 'Refrigerated 2°C–4°C in multi-layer LDPE pouches',
        shelf_life: '2 days from date of pouch packing under refrigeration',
        team_leader: 'Dr. Rajesh Sharma (Lead QA Manager)',
        date_created: new Date().toISOString().split('T')[0]
      },
      steps: tmpl.steps,
      hazards: tmpl.hazards,
      decisions: tmpl.decisions,
      ccpPlans: tmpl.ccpPlans,
      regulatoryReferences: tmpl.regulatoryReferences
    };
  });

  // Modal states
  const [activeDecisionHazardId, setActiveDecisionHazardId] = React.useState<string | null>(null);
  const [isAIModalOpen, setIsAIModalOpen] = React.useState<boolean>(false);
  const [isAnalyzingUncovered, setIsAnalyzingUncovered] = React.useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = React.useState<boolean>(false);

  // Auto-save to localStorage
  React.useEffect(() => {
    localStorage.setItem('fssai_haccp_plan_v1', JSON.stringify(state));
  }, [state]);

  // Handle Category Switching
  const handleSelectCategory = (cat: FoodCategory) => {
    const tmpl = KNOWLEDGE_BASE[cat];
    setState({
      plantDetails: {
        ...state.plantDetails,
        product_category: cat,
        product_name: tmpl.name
      },
      steps: tmpl.steps,
      hazards: tmpl.hazards,
      decisions: tmpl.decisions,
      ccpPlans: tmpl.ccpPlans,
      regulatoryReferences: tmpl.regulatoryReferences
    });
  };

  // Reset to current category defaults
  const handleResetToCategoryDefault = () => {
    const cat = state.plantDetails.product_category;
    const tmpl = KNOWLEDGE_BASE[cat];
    setState({
      plantDetails: {
        ...state.plantDetails,
        product_name: tmpl.name
      },
      steps: tmpl.steps,
      hazards: tmpl.hazards,
      decisions: tmpl.decisions,
      ccpPlans: tmpl.ccpPlans,
      regulatoryReferences: tmpl.regulatoryReferences
    });
  };

  // Autofill Sample Data
  const handleAutofillSample = () => {
    const cat = state.plantDetails.product_category;
    if (cat === 'dairy') {
      setState((prev) => ({
        ...prev,
        plantDetails: {
          ...prev.plantDetails,
          fbo_name: 'Swastik Dairy & Foods Pvt. Ltd.',
          fssai_license_no: '10021022000456',
          unit_address: 'Plot No. 42, GIDC Industrial Estate, Anand, Gujarat - 388001',
          contact_email: 'qa@swastikdairy.in',
          contact_phone: '+91 98765 43210',
          product_name: 'Pasteurized Toned Milk (3.0% Fat / 8.5% SNF)',
          team_leader: 'Dr. Rajesh Sharma (QA Manager & Lead Auditor)'
        }
      }));
    } else if (cat === 'bakery') {
      setState((prev) => ({
        ...prev,
        plantDetails: {
          ...prev.plantDetails,
          fbo_name: 'BakeCraft Artisan SME Bakery',
          fssai_license_no: '10819001000889',
          unit_address: 'Sector 5, Industrial Area, Manesar, Haryana - 122050',
          contact_email: 'quality@bakecraft.in',
          contact_phone: '+91 98112 34567',
          product_name: 'Sliced Whole Wheat Bread Loaf (400g)',
          team_leader: 'Anil Kumar (Plant Operations Head)'
        }
      }));
    } else {
      setState((prev) => ({
        ...prev,
        plantDetails: {
          ...prev.plantDetails,
          fbo_name: 'Apex Food Processing India',
          fssai_license_no: '10020011000123',
          unit_address: 'Plot 12, Food Park, Phase II, Bengaluru, Karnataka',
          contact_email: 'compliance@apexfoods.co.in',
          contact_phone: '+91 99000 11223',
          product_name: 'Commercial Packaged Food Products',
          team_leader: 'Priya Nair (HACCP Lead)'
        }
      }));
    }
  };

  // Draft Save JSON
  const handleSaveDraft = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `HACCP_Draft_${state.plantDetails.fbo_name.replace(/\s+/g, '_') || 'Plan'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Draft Load JSON
  const handleLoadDraft = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const loaded = JSON.parse(event.target?.result as string);
        if (loaded.plantDetails && loaded.steps) {
          setState(loaded);
        }
      } catch (err) {
        alert('Invalid HACCP Plan JSON file format.');
      }
    };
    reader.readAsText(file);
  };

  // Process Step Management
  const handleAddStep = (stepName: string, description: string) => {
    const nextNo = state.steps.length > 0 ? Math.max(...state.steps.map((s) => s.step_no)) + 1 : 1;
    const newStep: ProcessStep = {
      step_no: nextNo,
      category: state.plantDetails.product_category,
      step_name: stepName,
      description,
      is_custom: true
    };
    setState((prev) => ({
      ...prev,
      steps: [...prev.steps, newStep]
    }));
  };

  const handleMoveStep = (idx: number, direction: 'up' | 'down') => {
    const newSteps = [...state.steps];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newSteps.length) return;

    const temp = newSteps[idx];
    newSteps[idx] = newSteps[targetIdx];
    newSteps[targetIdx] = temp;

    // Re-index step numbers sequentially
    const reindexed = newSteps.map((s, i) => ({ ...s, step_no: i + 1 }));

    setState((prev) => ({
      ...prev,
      steps: reindexed
    }));
  };

  const handleDeleteStep = (stepNo: number) => {
    const filteredSteps = state.steps.filter((s) => s.step_no !== stepNo);
    const reindexed = filteredSteps.map((s, i) => ({ ...s, step_no: i + 1 }));

    // Delete hazards belonging to deleted step
    const filteredHazards = state.hazards.filter((h) => h.step_no !== stepNo);

    setState((prev) => ({
      ...prev,
      steps: reindexed,
      hazards: filteredHazards
    }));
  };

  const handleUpdateStep = (stepNo: number, name: string, description: string) => {
    setState((prev) => ({
      ...prev,
      steps: prev.steps.map((s) => (s.step_no === stepNo ? { ...s, step_name: name, description } : s))
    }));
  };

  // Hazard Management
  const handleAddHazard = (h: Omit<Hazard, 'id'>) => {
    const id = `hz-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newHazard: Hazard = { ...h, id };

    // Default decision computation
    const defaultEval = evaluateCodexDecisionTree(true, false, true, false);

    const defaultCCPPlan: CCPPlan = {
      ccp_decision_id: id,
      ccp_number: `CCP-${state.hazards.length + 1}`,
      critical_limit: 'Conformity to FSSAI Schedule 4 Threshold Limit',
      monitoring_procedure: 'Regular temperature/parameter check',
      monitoring_frequency: 'Every batch or continuous',
      monitoring_person: 'Quality Supervisor',
      corrective_action: 'Isolate affected lot and re-verify parameter',
      verification_procedure: 'Weekly thermistor/equipment calibration',
      record_reference: 'Form QA-LOG-01'
    };

    setState((prev) => ({
      ...prev,
      hazards: [...prev.hazards, newHazard],
      decisions: {
        ...prev.decisions,
        [id]: {
          hazard_id: id,
          q1_control_measure_exists: true,
          q2_step_designed_to_control: false,
          q3_contamination_could_exceed_limit: true,
          q4_later_step_controls_it: false,
          is_ccp: defaultEval.isCCP,
          reasoning: defaultEval.reasoning
        }
      },
      ccpPlans: {
        ...prev.ccpPlans,
        [id]: defaultCCPPlan
      }
    }));
  };

  const handleAddMultipleHazards = (hazardsToAdd: Array<Omit<Hazard, 'id'>>) => {
    hazardsToAdd.forEach((h) => handleAddHazard(h));
  };

  const handleUpdateHazard = (updated: Hazard) => {
    setState((prev) => ({
      ...prev,
      hazards: prev.hazards.map((h) => (h.id === updated.id ? updated : h))
    }));
  };

  const handleDeleteHazard = (hazardId: string) => {
    const newHazards = state.hazards.filter((h) => h.id !== hazardId);
    const newDecisions = { ...state.decisions };
    delete newDecisions[hazardId];
    const newCCPPlans = { ...state.ccpPlans };
    delete newCCPPlans[hazardId];

    setState((prev) => ({
      ...prev,
      hazards: newHazards,
      decisions: newDecisions,
      ccpPlans: newCCPPlans
    }));
  };

  // Decision Tree Save
  const handleSaveDecision = (dec: CCPDecision) => {
    setState((prev) => {
      const existingPlan = prev.ccpPlans[dec.hazard_id];
      const targetHazard = prev.hazards.find((h) => h.id === dec.hazard_id);

      let ccpPlan = existingPlan;
      if (dec.is_ccp && !existingPlan) {
        ccpPlan = {
          ccp_decision_id: dec.hazard_id,
          ccp_number: `CCP-${Object.keys(prev.ccpPlans).length + 1}`,
          critical_limit: 'Specify exact FSSAI Critical Limit parameter',
          monitoring_procedure: 'Continuous monitoring / batch measurement',
          monitoring_frequency: 'Every 1 hour',
          monitoring_person: 'Quality Inspector',
          corrective_action: 'Halt line, isolate non-conforming batch, and re-process',
          verification_procedure: 'Weekly sensor calibration & lab culture testing',
          record_reference: 'Form QA-MON-01'
        };
      }

      return {
        ...prev,
        decisions: {
          ...prev.decisions,
          [dec.hazard_id]: dec
        },
        ccpPlans: ccpPlan
          ? {
              ...prev.ccpPlans,
              [dec.hazard_id]: ccpPlan
            }
          : prev.ccpPlans
      };
    });
  };

  // CCP Plan Table update
  const handleUpdateCCPPlan = (hazardId: string, updatedPlan: CCPPlan) => {
    setState((prev) => ({
      ...prev,
      ccpPlans: {
        ...prev.ccpPlans,
        [hazardId]: updatedPlan
      }
    }));
  };

  // Regulatory Table Handlers
  const handleAddRegulatoryRef = (r: Omit<RegulatoryReference, 'id'>) => {
    const id = `reg-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      regulatoryReferences: [...prev.regulatoryReferences, { ...r, id }]
    }));
  };

  const handleDeleteRegulatoryRef = (id: string) => {
    setState((prev) => ({
      ...prev,
      regulatoryReferences: prev.regulatoryReferences.filter((r) => r.id !== id)
    }));
  };

  const handleUpdateVerificationDate = (id: string, newDate: string) => {
    setState((prev) => ({
      ...prev,
      regulatoryReferences: prev.regulatoryReferences.map((r) =>
        r.id === id ? { ...r, last_verified_date: newDate } : r
      )
    }));
  };

  // Deep Hazard Analysis for Steps with No Hazards
  const handleDeepAnalyzeStep = async (stepNo: number) => {
    const targetStep = state.steps.find((s) => s.step_no === stepNo);
    if (!targetStep) return;

    setIsAnalyzingUncovered(true);

    try {
      let generated: Array<Omit<Hazard, 'id'>> = [];

      try {
        const res = await fetch('/api/ai/suggest-hazards', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            stepName: targetStep.step_name,
            stepDescription: targetStep.description,
            category: state.plantDetails.product_category
          })
        });

        if (res.ok) {
          const data = await res.json();
          if (data.hazards && Array.isArray(data.hazards) && data.hazards.length > 0) {
            generated = data.hazards.map((h: any) => ({
              step_no: stepNo,
              hazard_type: h.hazard_type || 'biological',
              hazard_description: h.hazard_description || 'Potential food safety hazard',
              severity: (h.severity || 'medium').toLowerCase(),
              likelihood: (h.likelihood || 'medium').toLowerCase(),
              control_measure: h.control_measure || 'Standard Operating Procedure (PRP)',
              source_citation: h.source_citation || 'Food Safety Standard Citation',
              is_ai_suggested: true
            }));
          }
        }
      } catch (e) {
        console.warn('AI hazard API endpoint unavailable, using local fallback analyzer:', e);
      }

      if (generated.length === 0) {
        const fallbackList = generateDeepHazardsForStep(targetStep);
        generated = fallbackList.map((f) => ({
          step_no: f.step_no,
          hazard_type: f.hazard_type,
          hazard_description: f.hazard_description,
          severity: f.severity,
          likelihood: f.likelihood,
          control_measure: f.control_measure,
          source_citation: f.source_citation,
          is_ai_suggested: true
        }));
      }

      generated.forEach((h) => handleAddHazard(h));
    } finally {
      setIsAnalyzingUncovered(false);
    }
  };

  const handleDeepAnalyzeUncoveredSteps = async () => {
    const uncoveredSteps = state.steps.filter(
      (s) => !state.hazards.some((h) => h.step_no === s.step_no)
    );

    if (uncoveredSteps.length === 0) {
      alert('All process steps already have identified hazards!');
      return;
    }

    setIsAnalyzingUncovered(true);

    try {
      for (const step of uncoveredSteps) {
        await handleDeepAnalyzeStep(step.step_no);
      }
    } finally {
      setIsAnalyzingUncovered(false);
    }
  };

  // Current Hazard & Step for active Decision Modal
  const activeHazard = state.hazards.find((h) => h.id === activeDecisionHazardId);
  const activeStep = activeHazard ? state.steps.find((s) => s.step_no === activeHazard.step_no) : undefined;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-16">
      {/* Top Header & Bar */}
      <Header
        state={state}
        onSelectCategory={handleSelectCategory}
        onResetToCategoryDefault={handleResetToCategoryDefault}
        onSaveDraft={handleSaveDraft}
        onLoadDraft={handleLoadDraft}
        onOpenReportView={() => setIsReportModalOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Step 1: Plant & FBO Info */}
        <PlantInfoForm
          plantDetails={state.plantDetails}
          onChange={(pd) => setState((prev) => ({ ...prev, plantDetails: pd }))}
          onAutofillSample={handleAutofillSample}
        />

        {/* Step 2: Process Flow Builder */}
        <ProcessFlowBuilder
          steps={state.steps}
          category={state.plantDetails.product_category}
          onAddStep={handleAddStep}
          onMoveStep={handleMoveStep}
          onDeleteStep={handleDeleteStep}
          onUpdateStep={handleUpdateStep}
          onOpenAIWizardForStep={() => setIsAIModalOpen(true)}
        />

        {/* Visual Process Flow & CCP Map Diagram */}
        <ProcessFlowDiagram
          steps={state.steps}
          hazards={state.hazards}
          decisions={state.decisions}
          ccpPlans={state.ccpPlans}
          productCategory={state.plantDetails.product_category}
        />

        {/* Step 3: Hazard Analysis Table */}
        <HazardAnalysisTable
          steps={state.steps}
          hazards={state.hazards}
          decisions={state.decisions}
          onAddHazard={handleAddHazard}
          onUpdateHazard={handleUpdateHazard}
          onDeleteHazard={handleDeleteHazard}
          onOpenDecisionTreeModal={(hId) => setActiveDecisionHazardId(hId)}
          onOpenAIHazardModal={() => setIsAIModalOpen(true)}
          onDeepAnalyzeUncoveredSteps={handleDeepAnalyzeUncoveredSteps}
          onDeepAnalyzeStep={handleDeepAnalyzeStep}
          isAnalyzingUncovered={isAnalyzingUncovered}
        />

        {/* Step 4: CCP Master Control Plan Sheet */}
        <HACCPPlanTable
          steps={state.steps}
          hazards={state.hazards}
          ccpPlans={state.ccpPlans}
          decisions={state.decisions}
          onUpdateCCPPlan={handleUpdateCCPPlan}
        />

        {/* Step 5: FSSAI Regulatory Reference Matrix */}
        <RegulatoryReferenceTable
          references={state.regulatoryReferences}
          onAddReference={handleAddRegulatoryRef}
          onDeleteReference={handleDeleteRegulatoryRef}
          onUpdateVerificationDate={handleUpdateVerificationDate}
        />
      </main>

      {/* Decision Tree Modal */}
      {activeHazard && activeStep && (
        <CCPDecisionTreeModal
          hazard={activeHazard}
          step={activeStep}
          decision={state.decisions[activeHazard.id]}
          onSaveDecision={handleSaveDecision}
          onClose={() => setActiveDecisionHazardId(null)}
        />
      )}

      {/* AI Hazard Identification Modal */}
      {isAIModalOpen && (
        <AIHazardModal
          steps={state.steps}
          category={state.plantDetails.product_category}
          onAddHazards={handleAddMultipleHazards}
          onClose={() => setIsAIModalOpen(false)}
        />
      )}

      {/* Full Compliance Executive Report View Modal */}
      {isReportModalOpen && (
        <ReportViewModal
          state={state}
          onClose={() => setIsReportModalOpen(false)}
        />
      )}
    </div>
  );
}
