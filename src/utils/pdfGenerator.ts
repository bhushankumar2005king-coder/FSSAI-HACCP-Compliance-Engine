import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { HACCPPlanState } from '../types/haccp';

function sanitizeText(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/°C/g, ' deg C')
    .replace(/°/g, ' deg ')
    .replace(/±/g, '+/-')
    .replace(/µ/g, 'u')
    .replace(/•/g, '-')
    .replace(/[–—]/g, '-')
    .replace(/[“”"]/g, '"')
    .replace(/[‘’']/g, "'")
    .replace(/…/g, '...')
    .replace(/™/g, '(TM)')
    .replace(/®/g, '(R)')
    .replace(/[^\x00-\x7F]/g, '');
}

export function generateHACCPPDF(state: HACCPPlanState): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const plant = state.plantDetails;
  const pageWidth = doc.internal.pageSize.getWidth();

  // Color Palette
  const navy = [15, 23, 42]; // #0f172a
  const blue: [number, number, number] = [30, 58, 138]; // #1e3a8a
  const orange: [number, number, number] = [194, 65, 12]; // #c2410c

  // --- HEADER BANNER ---
  doc.setFillColor(navy[0], navy[1], navy[2]);
  doc.rect(0, 0, pageWidth, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('SAFETYLOGIC FOOD COMPLIANCE ENGINE', 12, 12);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Doc Ref: HACCP/${sanitizeText(plant.fssai_license_no) || 'DRAFT'}/${sanitizeText(plant.date_created)}`, pageWidth - 12, 12, { align: 'right' });
  doc.text('Hazard Analysis Critical Control Point (HACCP) Compliance Plan', 12, 18);

  // --- PLANT INFORMATION BLOCK ---
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. FOOD BUSINESS OPERATOR (FBO) & PRODUCT DETAILS', 12, 32);

  const plantData = [
    [
      { content: 'FBO Name:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.fbo_name) || 'N/A',
      { content: 'FSSAI License No:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.fssai_license_no) || 'N/A'
    ],
    [
      { content: 'Unit Address:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.unit_address) || 'N/A',
      { content: 'Product Name:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.product_name) || 'N/A'
    ],
    [
      { content: 'Food Category:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.product_category).toUpperCase(),
      { content: 'Intended Use / Consumer:', styles: { fontStyle: 'bold' } }, sanitizeText(`${plant.intended_use} / ${plant.target_consumer}`)
    ],
    [
      { content: 'Storage & Shelf Life:', styles: { fontStyle: 'bold' } }, sanitizeText(`${plant.storage_packaging} (${plant.shelf_life})`),
      { content: 'HACCP Team Leader:', styles: { fontStyle: 'bold' } }, sanitizeText(plant.team_leader) || 'N/A'
    ]
  ];

  autoTable(doc, {
    startY: 35,
    margin: { left: 12, right: 12 },
    body: plantData as any,
    theme: 'plain',
    styles: { fontSize: 8, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 35, fontStyle: 'bold' },
      1: { cellWidth: 100 },
      2: { cellWidth: 40, fontStyle: 'bold' },
      3: { cellWidth: 93 }
    }
  });

  // --- DISCLAIMER BOX ---
  let currentY = (doc as any).lastAutoTable.finalY + 4;
  doc.setFillColor(254, 243, 199); // light amber
  doc.rect(12, currentY, pageWidth - 24, 10, 'F');
  doc.setDrawColor(245, 158, 11);
  doc.rect(12, currentY, pageWidth - 24, 10, 'S');

  doc.setFontSize(7.5);
  doc.setTextColor(146, 64, 14);
  doc.text(
    'LEGAL NOTICE: This HACCP plan is generated per Codex CXC 1-1969 & FSSAI Schedule 4 guidelines. It serves as an editable starting template and MUST be verified, validated, and signed off by a certified Food Safety Auditor prior to official regulatory submission.',
    14,
    currentY + 6,
    { maxWidth: pageWidth - 28 }
  );

  currentY += 16;

  // --- SECTION 2: HAZARD ANALYSIS TABLE ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('2. HAZARD ANALYSIS & CODEX DECISION MATRIX', 12, currentY);

  const hazardRows: any[] = [];
  state.steps.forEach((step) => {
    const stepHazards = state.hazards.filter((h) => h.step_no === step.step_no);
    if (stepHazards.length === 0) {
      hazardRows.push([
        step.step_no,
        sanitizeText(step.step_name),
        'None identified',
        'N/A',
        'N/A',
        'General Sanitation (PRP)',
        'Q1=Y, Q2=N -> Not CCP',
        'NO'
      ]);
    } else {
      stepHazards.forEach((h) => {
        const dec = state.decisions[h.id];
        hazardRows.push([
          step.step_no,
          sanitizeText(step.step_name),
          sanitizeText(`[${h.hazard_type.toUpperCase()}]\n${h.hazard_description}`),
          `${h.severity.toUpperCase()} / ${h.likelihood.toUpperCase()}`,
          sanitizeText(h.control_measure),
          dec ? `Q1:${dec.q1_control_measure_exists ? 'Y' : 'N'} Q2:${dec.q2_step_designed_to_control ? 'Y' : 'N'} Q3:${dec.q3_contamination_could_exceed_limit ? 'Y' : 'N'} Q4:${dec.q4_later_step_controls_it ? 'Y' : 'N'}` : 'N/A',
          dec ? (dec.is_ccp ? 'CCP DETERMINED' : 'Not CCP (PRP/CP)') : 'Pending',
          dec && dec.is_ccp ? 'YES (CCP)' : 'NO'
        ]);
      });
    }
  });

  autoTable(doc, {
    startY: currentY + 3,
    margin: { left: 12, right: 12 },
    head: [['Step #', 'Process Step Name', 'Identified Hazard', 'Sev/Like', 'Control Measure', 'Codex Q1-Q4 Path', 'Decision Reasoning', 'CCP?']],
    body: hazardRows,
    theme: 'grid',
    headStyles: { fillColor: blue, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 7, cellPadding: 2, overflow: 'linebreak', halign: 'left', valign: 'top' },
    columnStyles: {
      0: { cellWidth: 12 },
      1: { cellWidth: 34 },
      2: { cellWidth: 58 },
      3: { cellWidth: 20 },
      4: { cellWidth: 54 },
      5: { cellWidth: 30 },
      6: { cellWidth: 42 },
      7: { cellWidth: 18, fontStyle: 'bold' }
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 7) {
        if (data.cell.text[0].includes('YES')) {
          data.cell.styles.fillColor = [254, 226, 226]; // light red
          data.cell.styles.textColor = [153, 27, 27];
        } else {
          data.cell.styles.textColor = [22, 101, 52];
        }
      }
    }
  });

  // --- NEW PAGE FOR CCP MASTER PLAN ---
  doc.addPage('a4', 'landscape');
  currentY = 16;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('3. CRITICAL CONTROL POINT (CCP) MASTER CONTROL PLAN', 12, currentY);

  const ccpRows: any[] = [];
  const ccpHazards = state.hazards.filter((h) => state.decisions[h.id]?.is_ccp);

  if (ccpHazards.length === 0) {
    ccpRows.push(['No Critical Control Points (CCPs) identified. All hazards are managed under Prerequisite Programs (PRPs).', '', '', '', '', '', '']);
  } else {
    ccpHazards.forEach((h) => {
      const plan = state.ccpPlans[h.id];
      const step = state.steps.find((s) => s.step_no === h.step_no);
      if (plan) {
        ccpRows.push([
          sanitizeText(`${plan.ccp_number}\nStep ${h.step_no}: ${step?.step_name || ''}`),
          sanitizeText(h.hazard_description),
          sanitizeText(plan.critical_limit),
          sanitizeText(`What: ${plan.monitoring_procedure}\nFreq: ${plan.monitoring_frequency}\nWho: ${plan.monitoring_person}`),
          sanitizeText(plan.corrective_action),
          sanitizeText(plan.verification_procedure),
          sanitizeText(plan.record_reference)
        ]);
      }
    });
  }

  autoTable(doc, {
    startY: currentY + 4,
    margin: { left: 12, right: 12 },
    head: [['CCP # & Step', 'Controlled Hazard', 'Critical Limit(s)', 'Monitoring Procedure (What/Freq/Who)', 'Corrective Action(s)', 'Verification Procedure', 'Record Reference']],
    body: ccpRows,
    theme: 'grid',
    headStyles: { fillColor: orange, textColor: 255, fontSize: 8, fontStyle: 'bold' },
    styles: { fontSize: 7, cellPadding: 2, overflow: 'linebreak', halign: 'left', valign: 'top' },
    columnStyles: {
      0: { cellWidth: 32, fontStyle: 'bold' },
      1: { cellWidth: 40 },
      2: { cellWidth: 44 },
      3: { cellWidth: 50 },
      4: { cellWidth: 44 },
      5: { cellWidth: 32 },
      6: { cellWidth: 26 }
    }
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // --- SECTION 4: REGULATORY REFERENCES ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('4. FSSAI & REGULATORY REFERENCE MATRIX', 12, currentY);

  const regRows = state.regulatoryReferences.map((r) => [
    sanitizeText(r.parameter),
    sanitizeText(r.limit_or_requirement),
    sanitizeText(r.source),
    sanitizeText(r.last_verified_date)
  ]);

  autoTable(doc, {
    startY: currentY + 3,
    margin: { left: 12, right: 12 },
    head: [['Parameter / Quality Standard', 'FSSAI Limit / Regulatory Requirement', 'Source Gazette / Standard', 'Last Verification Date']],
    body: regRows,
    theme: 'grid',
    headStyles: { fillColor: [51, 65, 85], textColor: 255, fontSize: 8 },
    styles: { fontSize: 7, cellPadding: 2, overflow: 'linebreak', halign: 'left', valign: 'top' },
    columnStyles: {
      0: { cellWidth: 45, fontStyle: 'bold' },
      1: { cellWidth: 115 },
      2: { cellWidth: 78 },
      3: { cellWidth: 30 }
    }
  });

  // --- SIGNATURE BLOCK ---
  currentY = (doc as any).lastAutoTable.finalY + 12;
  if (currentY > 160) {
    doc.addPage('a4', 'landscape');
    currentY = 20;
  }

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('AUTHORIZATION & APPROVAL SIGN-OFF', 12, currentY);

  doc.setDrawColor(203, 213, 225);
  doc.rect(12, currentY + 3, 125, 25);
  doc.rect(148, currentY + 3, 125, 25);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('HACCP Team Leader Signature:', 16, currentY + 9);
  doc.text(`Name: ${sanitizeText(plant.team_leader) || '___________________'}`, 16, currentY + 16);
  doc.text('Date: ________________________', 16, currentY + 23);

  doc.text('Certified Food Safety Auditor / FSSAI Officer:', 152, currentY + 9);
  doc.text('Name & Reg No: _____________________________', 152, currentY + 16);
  doc.text('Date & Stamp: ______________________________', 152, currentY + 23);

  // Save PDF
  const filename = `HACCP_Plan_${sanitizeText(plant.fbo_name).replace(/\s+/g, '_') || 'Draft'}.pdf`;
  doc.save(filename);
}
