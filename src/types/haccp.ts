export type FoodCategory =
  | 'dairy'
  | 'bakery'
  | 'meat_poultry'
  | 'beverages'
  | 'spices'
  | 'fruits_veg'
  | 'custom';

export interface ProcessStep {
  step_no: number;
  category: FoodCategory;
  step_name: string;
  description: string;
  is_custom?: boolean;
}

export type HazardType = 'biological' | 'chemical' | 'physical';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Hazard {
  id: string;
  step_no: number; // FK -> ProcessStep.step_no
  hazard_type: HazardType;
  hazard_description: string;
  severity: RiskLevel;
  likelihood: RiskLevel;
  control_measure: string;
  source_citation?: string;
  is_ai_suggested?: boolean;
}

export interface CCPDecision {
  hazard_id: string; // FK -> Hazard.id
  q1_control_measure_exists: boolean;
  q2_step_designed_to_control: boolean;
  q3_contamination_could_exceed_limit: boolean;
  q4_later_step_controls_it: boolean;
  is_ccp: boolean; // derived from Codex decision tree logic
  reasoning: string; // auto-generated transparent explanation
  override_comment?: string;
}

export interface CCPPlan {
  ccp_decision_id: string; // FK -> CCPDecision.hazard_id
  ccp_number: string; // e.g., "CCP-1B", "CCP-2P"
  critical_limit: string;
  monitoring_procedure: string; // What
  monitoring_frequency: string; // Frequency & How
  monitoring_person: string; // Who
  corrective_action: string;
  verification_procedure: string;
  record_reference: string;
}

export interface RegulatoryReference {
  id: string;
  parameter: string;
  limit_or_requirement: string;
  source: string;
  last_verified_date: string; // YYYY-MM-DD
}

export interface PlantDetails {
  fbo_name: string;
  fssai_license_no: string;
  unit_address: string;
  contact_email: string;
  contact_phone: string;
  product_name: string;
  product_category: FoodCategory;
  intended_use: string;
  target_consumer: string;
  storage_packaging: string;
  shelf_life: string;
  team_leader: string;
  date_created: string;
}

export interface HACCPPlanState {
  plantDetails: PlantDetails;
  steps: ProcessStep[];
  hazards: Hazard[];
  decisions: Record<string, CCPDecision>; // key: hazard_id
  ccpPlans: Record<string, CCPPlan>; // key: hazard_id
  regulatoryReferences: RegulatoryReference[];
}
