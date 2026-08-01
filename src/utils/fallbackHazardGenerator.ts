import { Hazard, HazardType, RiskLevel, ProcessStep } from '../types/haccp';

export interface GeneratedHazard {
  step_no: number;
  hazard_type: HazardType;
  hazard_description: string;
  severity: RiskLevel;
  likelihood: RiskLevel;
  control_measure: string;
  source_citation: string;
}

export function generateDeepHazardsForStep(step: ProcessStep): GeneratedHazard[] {
  const name = step.step_name.toLowerCase();
  const desc = (step.description || '').toLowerCase();
  const category = (step.category || 'general').toLowerCase();

  const hazards: GeneratedHazard[] = [];

  // Biological hazard logic based on keywords
  if (name.includes('chill') || name.includes('storage') || name.includes('hold') || name.includes('refrigerat') || desc.includes('temp')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'biological',
      hazard_description: `Proliferation of psychrotrophic bacterial pathogens (Listeria monocytogenes, Pseudomonas spp.) during prolonged holding or temperature fluctuation above 5°C at ${step.step_name}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Continuous temperature logging (≤4.0°C), calibrated digital sensors with high-temp audio alarm, and strict limit on maximum holding duration.',
      source_citation: 'Food Safety Hygiene Standards for Temperature-Controlled Operations'
    });
  } else if (name.includes('wash') || name.includes('clean') || name.includes('sanitize') || name.includes('rinse')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'biological',
      hazard_description: `Bacterial re-contamination from recycled wash water or biofilm accumulation in wash spray nozzles during ${step.step_name}.`,
      severity: 'medium',
      likelihood: 'medium',
      control_measure: 'Use 100% potable water with 2-5 ppm residual chlorine / peracetic acid dosing, automated water replacement, and daily nozzle sanitation.',
      source_citation: 'Codex Code of Hygienic Practice - Water Quality Requirements'
    });
  } else if (name.includes('mix') || name.includes('blend') || name.includes('homogen') || name.includes('clarif')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'biological',
      hazard_description: `Cross-contamination and microbial buildup in mechanical agitation impellers, agitator seals, or clarifier bowls during ${step.step_name}.`,
      severity: 'medium',
      likelihood: 'medium',
      control_measure: 'Validated Clean-In-Place (CIP) thermal wash cycle (80°C caustic) before each production batch and sanitary mechanical seal inspections.',
      source_citation: 'Standard Food Equipment Hygiene Practices'
    });
  } else if (name.includes('pack') || name.includes('fill') || name.includes('seal') || name.includes('bag')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'biological',
      hazard_description: `Airborne microbial contamination (molds, wild yeast, micrococci) or leaky seals during packaging in ${step.step_name}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Maintain HEPA positive-pressure air filtration in filling zone; perform automated seal integrity testing on 100% of finished containers.',
      source_citation: 'Hygienic Packaging Regulations & ISO 22000 Criteria'
    });
  } else {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'biological',
      hazard_description: `Microbial cross-contamination from food-contact surfaces, operator hands, or ambient air during ${step.step_name}.`,
      severity: 'medium',
      likelihood: 'medium',
      control_measure: 'Strict personal hygiene protocol, mandatory glove changes, hand sanitization, and scheduled surface sanitation checks (GMP/PRP).',
      source_citation: 'General Food Hygiene Principles & Good Manufacturing Practices'
    });
  }

  // Chemical hazard logic based on keywords
  if (name.includes('clean') || name.includes('wash') || name.includes('cip') || name.includes('sanit')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'chemical',
      hazard_description: `Carryover of chemical sanitizer residues (caustic soda, nitric acid, quats) into product stream following ${step.step_name}.`,
      severity: 'high',
      likelihood: 'low',
      control_measure: 'Mandatory pH testing and electrical conductivity check of final potable water rinse before product contact.',
      source_citation: 'Sanitary Operating Procedures for Food Plants'
    });
  } else if (name.includes('mix') || name.includes('add') || name.includes('blend') || name.includes('dosing')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'chemical',
      hazard_description: `Accidental over-dosing of regulated chemical food additives (preservatives, colorants, acidity regulators) exceeding legal limits during ${step.step_name}.`,
      severity: 'high',
      likelihood: 'low',
      control_measure: 'Pre-weighed recipe batches with dual-operator check, calibrated digital weighing scales, and batch dosing log verification.',
      source_citation: 'Food Additives Standards & Permitted Usage Limits'
    });
  } else {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'chemical',
      hazard_description: 'Contamination from non-food grade lubricants or hydraulic oil leaks from mechanical equipment during processing.',
      severity: 'medium',
      likelihood: 'low',
      control_measure: 'Exclusive use of NSF H1 food-grade lubricants and daily preventive maintenance inspection for shaft seal leaks.',
      source_citation: 'Equipment Lubrication Safety Standards'
    });
  }

  // Physical hazard logic based on keywords
  if (name.includes('cut') || name.includes('slice') || name.includes('grind') || name.includes('milling') || name.includes('shred')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'physical',
      hazard_description: `Metallic wire, blade tip slivers, or mechanical wear debris generated during high-friction cutting or milling at ${step.step_name}.`,
      severity: 'high',
      likelihood: 'high',
      control_measure: 'Pre-shift and post-shift blade integrity visual inspection, followed by inline rare-earth magnetic separation and downstream metal detection.',
      source_citation: 'Equipment Maintenance Standards for Cutting Operations'
    });
  } else if (name.includes('sift') || name.includes('screen') || name.includes('sieve') || name.includes('filter')) {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'physical',
      hazard_description: `Fraying or breakage of wire mesh sifting screens allowing foreign metal/plastic particles to enter product during ${step.step_name}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Shift-wise screen integrity check, maximum pressure differential monitoring, and 10,000 Gauss magnetic trap installation.',
      source_citation: 'Bulk Solids Sifting & Screening Hygienic Guidelines'
    });
  } else {
    hazards.push({
      step_no: step.step_no,
      hazard_type: 'physical',
      hazard_description: `Extraneous physical debris (nuts, bolts, plastic tags, glass shards) falling into exposed product line during ${step.step_name}.`,
      severity: 'medium',
      likelihood: 'low',
      control_measure: 'Shatterproof light covers, strict no-glass policy in processing zones, and stainless steel sanitary covers over open conveyors.',
      source_citation: 'Foreign Material Control Program Standards'
    });
  }

  return hazards;
}
