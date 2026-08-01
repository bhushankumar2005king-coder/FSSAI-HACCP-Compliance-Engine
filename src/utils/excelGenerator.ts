import * as XLSX from 'xlsx';
import { HACCPPlanState } from '../types/haccp';

export function generateHACCPExcel(state: HACCPPlanState): void {
  const wb = XLSX.utils.book_new();
  const plant = state.plantDetails;

  // SHEET 1: Plant Details
  const plantSheetData = [
    ['SAFETYLOGIC FOOD COMPLIANCE ENGINE - PLANT INFORMATION'],
    ['Generated Date', plant.date_created],
    ['Food Business Operator (FBO)', plant.fbo_name],
    ['FSSAI License / App No.', plant.fssai_license_no],
    ['Unit Address', plant.unit_address],
    ['Contact Email', plant.contact_email],
    ['Contact Phone', plant.contact_phone],
    ['Product Name', plant.product_name],
    ['Product Category', plant.product_category],
    ['Intended Use', plant.intended_use],
    ['Target Consumer', plant.target_consumer],
    ['Storage & Packaging', plant.storage_packaging],
    ['Shelf Life', plant.shelf_life],
    ['HACCP Team Leader', plant.team_leader]
  ];
  const ws1 = XLSX.utils.aoa_to_sheet(plantSheetData);
  XLSX.utils.book_append_sheet(wb, ws1, 'Plant_Details');

  // SHEET 2: Process Steps & Hazard Analysis
  const hazardHeaders = [
    'Step #',
    'Process Step Name',
    'Step Description',
    'Hazard Type',
    'Hazard Description',
    'Severity',
    'Likelihood',
    'Control Measure',
    'Q1 (Control Exists?)',
    'Q2 (Designed to Control?)',
    'Q3 (Exceeds Limit?)',
    'Q4 (Subsequent Control?)',
    'Is CCP?',
    'Codex Decision Reasoning'
  ];

  const hazardRows: any[] = [hazardHeaders];

  state.steps.forEach((step) => {
    const stepHazards = state.hazards.filter((h) => h.step_no === step.step_no);
    if (stepHazards.length === 0) {
      hazardRows.push([
        step.step_no,
        step.step_name,
        step.description,
        'None',
        'No significant food safety hazard identified',
        'Low',
        'Low',
        'General Sanitation / PRP',
        'N/A',
        'N/A',
        'N/A',
        'N/A',
        'NO',
        'Managed under Prerequisite Programs (PRP)'
      ]);
    } else {
      stepHazards.forEach((h) => {
        const dec = state.decisions[h.id];
        hazardRows.push([
          step.step_no,
          step.step_name,
          step.description,
          h.hazard_type.toUpperCase(),
          h.hazard_description,
          h.severity.toUpperCase(),
          h.likelihood.toUpperCase(),
          h.control_measure,
          dec ? (dec.q1_control_measure_exists ? 'YES' : 'NO') : 'N/A',
          dec ? (dec.q2_step_designed_to_control ? 'YES' : 'NO') : 'N/A',
          dec ? (dec.q3_contamination_could_exceed_limit ? 'YES' : 'NO') : 'N/A',
          dec ? (dec.q4_later_step_controls_it ? 'YES' : 'NO') : 'N/A',
          dec ? (dec.is_ccp ? 'YES (CCP)' : 'NO') : 'N/A',
          dec ? dec.reasoning : ''
        ]);
      });
    }
  });
  const ws2 = XLSX.utils.aoa_to_sheet(hazardRows);
  XLSX.utils.book_append_sheet(wb, ws2, 'Hazard_Analysis');

  // SHEET 3: CCP Master Plan
  const ccpHeaders = [
    'CCP Number',
    'Step # & Name',
    'Controlled Hazard',
    'Critical Limits',
    'Monitoring Procedure (What)',
    'Monitoring Frequency',
    'Responsible Person (Who)',
    'Corrective Action',
    'Verification Procedure',
    'Record Reference'
  ];

  const ccpRows: any[] = [ccpHeaders];
  const ccpHazards = state.hazards.filter((h) => state.decisions[h.id]?.is_ccp);

  ccpHazards.forEach((h) => {
    const plan = state.ccpPlans[h.id];
    const step = state.steps.find((s) => s.step_no === h.step_no);
    if (plan) {
      ccpRows.push([
        plan.ccp_number,
        `Step ${h.step_no}: ${step?.step_name || ''}`,
        h.hazard_description,
        plan.critical_limit,
        plan.monitoring_procedure,
        plan.monitoring_frequency,
        plan.monitoring_person,
        plan.corrective_action,
        plan.verification_procedure,
        plan.record_reference
      ]);
    }
  });

  const ws3 = XLSX.utils.aoa_to_sheet(ccpRows);
  XLSX.utils.book_append_sheet(wb, ws3, 'CCP_Master_Plan');

  // SHEET 4: Regulatory References
  const regHeaders = ['Parameter / Standard', 'FSSAI Limit / Requirement', 'Source Gazette / Code', 'Last Verified Date'];
  const regRows: any[] = [regHeaders];

  state.regulatoryReferences.forEach((r) => {
    regRows.push([r.parameter, r.limit_or_requirement, r.source, r.last_verified_date]);
  });

  const ws4 = XLSX.utils.aoa_to_sheet(regRows);
  XLSX.utils.book_append_sheet(wb, ws4, 'Regulatory_References');

  // Write file
  const filename = `HACCP_Plan_${plant.fbo_name.replace(/\s+/g, '_') || 'Draft'}.xlsx`;
  XLSX.writeFile(wb, filename);
}
