import { FoodCategory, ProcessStep, Hazard, CCPDecision, CCPPlan, RegulatoryReference } from '../types/haccp';
import { evaluateCodexDecisionTree } from '../utils/codexDecisionTree';

export interface CategoryTemplate {
  name: string;
  description: string;
  fssaiCategoryCode: string;
  steps: ProcessStep[];
  hazards: Hazard[];
  decisions: Record<string, CCPDecision>;
  ccpPlans: Record<string, CCPPlan>;
  regulatoryReferences: RegulatoryReference[];
}

export const KNOWLEDGE_BASE: Record<FoodCategory, CategoryTemplate> = {
  dairy: {
    name: 'Dairy Processing (Liquid Milk & Products)',
    description: 'Milk collection, pasteurization, chilling, homogenization, and hygienic packaging conforming to FSSAI Dairy Standards.',
    fssaiCategoryCode: 'FSSAI Sub-category 01.0 (Dairy Products and Analogues)',
    steps: [
      {
        step_no: 1,
        category: 'dairy',
        step_name: 'Raw Milk Receiving & Platform Tests',
        description: 'Raw milk reception from farm collection centers; temperature check (<6°C), MBRT, alcohol test, organoleptic & adulteration screening.'
      },
      {
        step_no: 2,
        category: 'dairy',
        step_name: 'Chilling & Raw Storage',
        description: 'Rapid chilling in Plate Heat Exchanger (PHE) to 4°C ± 1°C and transfer to insulated silos prior to processing.'
      },
      {
        step_no: 3,
        category: 'dairy',
        step_name: 'Clarithermization / Separation & Homogenization',
        description: 'Removal of somatic cells and sediment fine particles via centrifugal clarifier, followed by standardizing fat/SNF and homogenization at 2000-2500 psi.'
      },
      {
        step_no: 4,
        category: 'dairy',
        step_name: 'HTST Pasteurization (CCP)',
        description: 'High Temperature Short Time thermal treatment in continuous PHE pasteurizer at minimum 72°C for 15 seconds (or 63°C for 30 min).'
      },
      {
        step_no: 5,
        category: 'dairy',
        step_name: 'Pasteurized Chilling & Surge Storage',
        description: 'Immediate inline cooling of pasteurized milk to <4°C and holding in sanitary storage tanks prior to filling.'
      },
      {
        step_no: 6,
        category: 'dairy',
        step_name: 'Automated Pouch Filling & Sealing',
        description: 'Filling into food-grade LDPE pouches under positive pressure filtered air clean room conditions.'
      },
      {
        step_no: 7,
        category: 'dairy',
        step_name: 'Cold Chain Dispatch Storage',
        description: 'Cold room storage maintained strictly at 2°C to 4°C until refrigerated transport dispatch.'
      }
    ],
    hazards: [
      {
        id: 'dairy-h1',
        step_no: 1,
        hazard_type: 'biological',
        hazard_description: 'Pathogenic bacteria growth (Mycobacterium tuberculosis, Brucella, Salmonella spp., Listeria monocytogenes, E. coli) due to infected animals or raw milk temperature abuse during transit.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Mandatory supplier audit, temperature verification (<6°C) upon arrival, alcohol test, organoleptic checks, and subsequent heat treatment.',
        source_citation: 'FSSAI Manual of Methods of Analysis of Foods - Milk & Milk Products (2021)'
      },
      {
        id: 'dairy-h2',
        step_no: 1,
        hazard_type: 'chemical',
        hazard_description: 'Adulterants (urea, detergent, starch, neutralizers, maltodextrin, formalin) or antibiotic / veterinary drug residues & aflatoxin M1 exceeding FSSAI limits.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Platform screening tests (adulteration test kit, rapid antibiotic dipsticks, MBRT test) before silo unloading.',
        source_citation: 'FSSAI Schedule 4 Part II & FSSR Section 2.1 Dairy Standards'
      },
      {
        id: 'dairy-h3',
        step_no: 2,
        hazard_type: 'biological',
        hazard_description: 'Psychrotrophic bacteria proliferation (Pseudomonas spp.) secreting heat-stable lipases & proteases during prolonged raw storage above 6°C.',
        severity: 'medium',
        likelihood: 'high',
        control_measure: 'Chill raw milk to ≤4°C within 2 hours of arrival; limit raw milk holding time in silos to max 24 hours.',
        source_citation: 'Codex Code of Hygienic Practice for Milk and Milk Products (CXC 57-2004)'
      },
      {
        id: 'dairy-h4',
        step_no: 4,
        hazard_type: 'biological',
        hazard_description: 'Survival of vegetative pathogens (Coxiella burnetii, Listeria monocytogenes, Salmonella, E. coli O157:H7) due to pasteurization temperature/time sub-standard deviation or Flow Diversion Valve (FDV) failure.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Continuous HTST Pasteurization at ≥72°C for ≥15 seconds with automated Flow Diversion Valve (FDV) set to divert unpasteurized milk below 71.7°C.',
        source_citation: 'FSSAI Schedule 4 (General Hygienic and Sanitary Practices) & Codex CXC 57-2004'
      },
      {
        id: 'dairy-h5',
        step_no: 4,
        hazard_type: 'chemical',
        hazard_description: 'Carryover of CIP (Clean-In-Place) caustic/acid chemical residues in PHE pasteurizer plates prior to start of milk run.',
        severity: 'high',
        likelihood: 'low',
        control_measure: 'Rinse water pH & conductivity monitoring before starting milk flow; mandatory CIP line clearance protocol.',
        source_citation: 'FSSAI Schedule 4 Part II Sanitary Requirements'
      },
      {
        id: 'dairy-h6',
        step_no: 6,
        hazard_type: 'physical',
        hazard_description: 'Extraneous plastic film slivers, dust, or metal fragments from packaging machine parts entering milk pouch.',
        severity: 'medium',
        likelihood: 'low',
        control_measure: 'In-line pouch film sanitization (UV lamp), mechanical seal inspection, and online weight/leak detector.',
        source_citation: 'FSSAI Packaging Regulations (2018)'
      },
      {
        id: 'dairy-h7',
        step_no: 7,
        hazard_type: 'biological',
        hazard_description: 'Post-pasteurization growth of psychrotrophic pathogens if cold room temperature rises above 6°C during storage.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Automated temperature datalogger in cold room set to maintain 2°C–4°C with high temperature audible alarms.',
        source_citation: 'FSSAI Cold Chain Handling Protocol for Milk'
      },
      {
        id: 'dairy-h8',
        step_no: 3,
        hazard_type: 'physical',
        hazard_description: 'Foreign rubber gasket debris or metal wear particles from high-speed centrifugal clarifier disc stacks.',
        severity: 'medium',
        likelihood: 'low',
        control_measure: 'Scheduled disc stack maintenance, vibration monitoring, and downstream 100-mesh inline strainer.',
        source_citation: 'Dairy Processing Sanitary Equipment Guidelines'
      },
      {
        id: 'dairy-h9',
        step_no: 5,
        hazard_type: 'biological',
        hazard_description: 'Post-pasteurization contamination from chilled water pinhole leaks in PHE cooling section or unsterilized surge tank vents.',
        severity: 'high',
        likelihood: 'low',
        control_measure: 'Positive pressure on pasteurized milk side (PHE differential pressure transmitter >0.5 bar above cooling water) and sterile air vent filters on pasteurized storage tanks.',
        source_citation: '3-A Sanitary Standards for Dairy Equipment'
      }
    ],
    decisions: {
      'dairy-h1': {
        hazard_id: 'dairy-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: true,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=Yes. Raw milk pathogens exist, but subsequent HTST Pasteurization (Step 4) will completely eliminate vegetative pathogens.'
      },
      'dairy-h2': {
        hazard_id: 'dairy-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Platform testing & chemical/antibiotic screening at raw reception is specifically designed to reject adulterated or drug-contaminated milk (CCP-1 Chemical).'
      },
      'dairy-h3': {
        hazard_id: 'dairy-h3',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: true,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=Yes. Temperature control during storage prevents excessive bacterial counts prior to heat treatment downstream.'
      },
      'dairy-h4': {
        hazard_id: 'dairy-h4',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. HTST Pasteurization is specifically designed as the primary thermal kill step to eliminate vegetative pathogens in liquid milk (CCP-2 Biological).'
      },
      'dairy-h5': {
        hazard_id: 'dairy-h5',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: false,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=No. CIP rinse verification prerrun checks prevent chemical contamination under standard operating prerequisite programs (PRP).'
      },
      'dairy-h6': {
        hazard_id: 'dairy-h6',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: false,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=No. Physical hazard controlled by routine machine maintenance and visual inspection (PRP).'
      },
      'dairy-h7': {
        hazard_id: 'dairy-h7',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Cold chain storage is the final step before distribution; if temperature fails, no subsequent step exists to prevent microbial spoilage or pathogen proliferation (CCP-3 Biological).'
      }
    },
    ccpPlans: {
      'dairy-h2': {
        ccp_decision_id: 'dairy-h2',
        ccp_number: 'CCP 1 (Chemical)',
        critical_limit: 'Aflatoxin M1 ≤0.5 µg/kg; Antibiotic Residues: Negative / Below MRL (FSSR 2011); Zero Neutralizers/Urea/Detergent.',
        monitoring_procedure: 'Perform rapid strip tests for antibiotics & aflatoxins, alcohol 68% test, and neutralizer kit on every incoming milk tanker batch.',
        monitoring_frequency: '100% of incoming raw milk tankers prior to unloading.',
        monitoring_person: 'Quality Assurance Lab Chemist / Reception Officer',
        corrective_action: 'Immediately reject tanker batch if any adulterant or antibiotic residue exceeds MRL; log supplier non-conformance report.',
        verification_procedure: 'Weekly calibration of platform testing equipment; monthly 3rd-party accredited NABL lab confirmatory testing.',
        record_reference: 'Raw Milk Receiving & Quality Testing Log (Form QA-DM-01)'
      },
      'dairy-h4': {
        ccp_decision_id: 'dairy-h4',
        ccp_number: 'CCP 2 (Biological)',
        critical_limit: 'Pasteurization Temperature: Minimum 72.0°C (161.6°F) held for minimum 15.0 seconds. Negative Phosphatase Test result.',
        monitoring_procedure: 'Continuous electronic temperature recorder chart at holding tube outlet and automated Flow Diversion Valve (FDV) position sensor.',
        monitoring_frequency: 'Continuous automated recording; manual physical verification every 1 hour.',
        monitoring_person: 'Pasteurizer Plant Operator / QA Executive',
        corrective_action: 'If temperature drops below 71.7°C, FDV automatically diverts milk back to raw balance tank. Re-pasteurize diverted volume completely.',
        verification_procedure: 'Daily phosphatase enzyme test on pasteurized milk; monthly thermometer calibration check with certified master thermistor.',
        record_reference: 'HTST Pasteurization Thermograph Chart & FDV Log (Form QA-DM-04)'
      },
      'dairy-h7': {
        ccp_decision_id: 'dairy-h7',
        ccp_number: 'CCP 3 (Biological)',
        critical_limit: 'Cold Room Air Temperature: 2.0°C to 4.0°C (Maximum limit 5.0°C). Product Core Temp ≤4.0°C.',
        monitoring_procedure: 'Continuous digital datalogger with visual display and hourly manual temperature recording.',
        monitoring_frequency: 'Continuous automated sensing; manual logging every 2 hours.',
        monitoring_person: 'Cold Storage Supervisor / Shift Quality Inspector',
        corrective_action: 'If temp exceeds 5.0°C for >30 mins, transfer product to standby cold room, audit refrigeration system, and evaluate product shelf-life via MBRT/bacterial count before dispatch.',
        verification_procedure: 'Weekly sensor calibration against calibrated reference thermometer; weekly review of temperature charts by QA Manager.',
        record_reference: 'Cold Room Temperature Monitoring Sheet (Form QA-DM-07)'
      }
    },
    regulatoryReferences: [
      {
        id: 'dairy-reg-1',
        parameter: 'Liquid Milk Pasteurization Standard',
        limit_or_requirement: 'Heating every particle of milk to at least 72°C for 15 seconds or 63°C for 30 minutes, followed by immediate cooling to ≤4°C. Negative Alkaline Phosphatase activity.',
        source: 'FSSAI Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011 - Regulation 2.1.1',
        last_verified_date: '2025-11-10'
      },
      {
        id: 'dairy-reg-2',
        parameter: 'Aflatoxin M1 Limit in Milk',
        limit_or_requirement: 'Maximum Permissible Limit: 0.5 µg/kg (ppb) in raw and processed milk.',
        source: 'FSSAI Contaminants, Toxins and Residues Regulations, 2011 - Regulation 2.2.1',
        last_verified_date: '2025-10-01'
      },
      {
        id: 'dairy-reg-3',
        parameter: 'Microbiological Criteria for Pasteurized Milk',
        limit_or_requirement: 'Total Plate Count ≤30,000 CFU/ml; Coliform Count <10 CFU/ml; E. coli Absent/ml; Salmonella & Listeria Absent in 25 ml.',
        source: 'FSSAI Food Safety Regulations Manual - Appendix B Table 1 (Dairy)',
        last_verified_date: '2025-08-15'
      },
      {
        id: 'dairy-reg-4',
        parameter: 'Heavy Metal & Pesticide MRLs',
        limit_or_requirement: 'Lead ≤0.02 mg/kg; Antibiotic residues (e.g., Tetracycline ≤0.1 mg/kg, Beta-lactams ≤0.01 mg/kg).',
        source: 'FSSAI Residue Regulations gazette notification (Schedule 1)',
        last_verified_date: '2024-04-12' // > 12 months warning example
      }
    ]
  },

  bakery: {
    name: 'Bakery Products (Bread, Biscuits & Cakes)',
    description: 'Dry ingredient sifting, dough mixing, proofing, high-temperature baking, cooling, slicing, and moisture-controlled packaging.',
    fssaiCategoryCode: 'FSSAI Sub-category 07.0 (Bakery Products)',
    steps: [
      {
        step_no: 1,
        category: 'bakery',
        step_name: 'Raw Flour & Ingredient Receiving & Storage',
        description: 'Receiving wheat flour (Maida/Atta), sugar, fats/shortening, yeast, and additives; checking moisture (<13%), pest infestation, and packaging integrity.'
      },
      {
        step_no: 2,
        category: 'bakery',
        step_name: 'Flour Sifting & Magnetic Separation (CCP)',
        description: 'Sifting raw flour through a mechanical sifter (30-mesh / 600 micron screen) equipped with high-intensity rare-earth magnets.'
      },
      {
        step_no: 3,
        category: 'bakery',
        step_name: 'High-Speed Dough Mixing',
        description: 'Mixing flour, water, yeast, salt, and shortening in spiral dough mixer; monitoring dough temperature (26°C - 28°C).'
      },
      {
        step_no: 4,
        category: 'bakery',
        step_name: 'Dough Fermentation & Proofing',
        description: 'Holding dough in proof chamber at 35°C–38°C and 80–85% Relative Humidity for controlled yeast activity.'
      },
      {
        step_no: 5,
        category: 'bakery',
        step_name: 'Tunnel / Deck Oven Baking (CCP)',
        description: 'Thermal baking process in continuous tunnel oven at 200°C–240°C for 20–30 minutes until core crumb temperature reaches ≥96°C.'
      },
      {
        step_no: 6,
        category: 'bakery',
        step_name: 'Controlled Ambient Cooling',
        description: 'Cooling baked loaves on hygienic tiers under HEPA-filtered air to core temperature <32°C prior to slicing.'
      },
      {
        step_no: 7,
        category: 'bakery',
        step_name: 'Slicing & Inline Metal Detection (CCP)',
        description: 'Passing cooled loaves through reciprocating high-grade steel slicing blades and inline multi-frequency metal detector.'
      },
      {
        step_no: 8,
        category: 'bakery',
        step_name: 'Polypropylene Packaging & Sealing',
        description: 'Bagging baked goods in moisture-barrier OPP/CPP bags and heat-sealing with twist tie or thermal band.'
      }
    ],
    hazards: [
      {
        id: 'bak-h1',
        step_no: 1,
        hazard_type: 'chemical',
        hazard_description: 'Presence of Mycotoxins (Aflatoxin B1, Deoxynivalenol/DON) or heavy pesticide residues in incoming raw wheat flour exceeding FSSAI limits.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Mandatory supplier Certificate of Analysis (COA) for every flour lot; moisture testing (<13%) upon intake.',
        source_citation: 'FSSAI Contaminants, Toxins and Residues Regulations'
      },
      {
        id: 'bak-h2',
        step_no: 2,
        hazard_type: 'physical',
        hazard_description: 'Foreign physical contaminants such as flour mill wire mesh fragments, jute string, stones, insects, or iron filings entering dough.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Pass 100% of flour through 30-mesh sifter screen and inline 10,000 Gauss rare-earth magnetic trap.',
        source_citation: 'FSSAI Schedule 4 Bakery Manufacturing Practice'
      },
      {
        id: 'bak-h3',
        step_no: 5,
        hazard_type: 'biological',
        hazard_description: 'Survival of vegetative pathogens (Salmonella spp., E. coli, Bacillus cereus spores) or mold spores due to insufficient baking oven temperature or time.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Maintain oven baking zone temperatures (Z1: 210°C, Z2: 230°C, Z3: 200°C) ensuring core product temperature reaches ≥96°C for minimum 10 mins.',
        source_citation: 'Codex Code of Hygienic Practice for Low-Moisture Foods (CXC 75-2015)'
      },
      {
        id: 'bak-h4',
        step_no: 5,
        hazard_type: 'chemical',
        hazard_description: 'Formation of Acrylamide chemical contaminant due to excessive thermal reaction between reducing sugars and L-asparagine at high oven temps >240°C.',
        severity: 'medium',
        likelihood: 'medium',
        control_measure: 'Optimize baking profile; avoid over-browning crust; control reducing sugar formula.',
        source_citation: 'FSSAI Guidance Note on Acrylamide in Food'
      },
      {
        id: 'bak-h5',
        step_no: 6,
        hazard_type: 'biological',
        hazard_description: 'Post-baking surface contamination by airborne mold spores (Aspergillus, Penicillium) or rope-forming Bacillus subtilis during slow cooling in unhygienic air.',
        severity: 'medium',
        likelihood: 'high',
        control_measure: 'HEPA air filtration in cooling gallery, strict positive air pressure, and rapid cooling to core temp <32°C.',
        source_citation: 'FSSAI Hygiene Standards for Bakery Units'
      },
      {
        id: 'bak-h6',
        step_no: 7,
        hazard_type: 'physical',
        hazard_description: 'Metal blade fragments from broken slicer blades or loose machinery screws inside wrapped bread loaf.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Inline Metal Detector operating after slicer (Fe 1.5mm, Non-Fe 2.0mm, SS 2.5mm sensitivity) with automatic reject mechanism.',
        source_citation: 'FSSAI Schedule 4 Equipment Standards'
      },
      {
        id: 'bak-h7',
        step_no: 3,
        hazard_type: 'chemical',
        hazard_description: 'Accidental over-dosing of regulated baking additives (potassium bromate, iodate, or excess metabisulfite) exceeding statutory limits.',
        severity: 'high',
        likelihood: 'low',
        control_measure: 'Mandatory pre-weighed micro-ingredient batching with dual sign-off; strictly ban prohibited dough conditioners.',
        source_citation: 'FSSAI Food Additives Standards in Bakery'
      },
      {
        id: 'bak-h8',
        step_no: 4,
        hazard_type: 'biological',
        hazard_description: 'Excessive growth of wild yeasts, mold, or Bacillus species if proof room temperature and humidity deviate (>40°C or >90% RH).',
        severity: 'medium',
        likelihood: 'low',
        control_measure: 'Automated proof chamber temperature (36°C±2°C) and RH (82%±3%) sensors with digital recording and daily chamber sanitation.',
        source_citation: 'Good Manufacturing Practices for Fermented Bakery Products'
      },
      {
        id: 'bak-h9',
        step_no: 8,
        hazard_type: 'biological',
        hazard_description: 'Trapped moisture condensation inside pouch due to warm packaging (<38°C requirement breached) promoting mold growth during shelf life.',
        severity: 'medium',
        likelihood: 'medium',
        control_measure: 'Mandatory loaf core temperature check (<32°C) before bagging; automated heat-sealing bar temp check.',
        source_citation: 'FSSAI Packaging & Shelf-life Compliance Standards'
      }
    ],
    decisions: {
      'bak-h1': {
        hazard_id: 'bak-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Controlled via Approved Vendor Program & COA verification under prerequisite raw material QA programs (PRP).'
      },
      'bak-h2': {
        hazard_id: 'bak-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Mechanical sifting & magnetic separation is specifically designed to eliminate foreign physical objects and metal particles from raw flour (CCP-1 Physical).'
      },
      'bak-h3': {
        hazard_id: 'bak-h3',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Tunnel oven baking is the primary biological kill step specifically designed to eliminate Salmonella and vegetative microbes in dough (CCP-2 Biological).'
      },
      'bak-h4': {
        hazard_id: 'bak-h4',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: false,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=No. Acrylamide levels maintained within safe limits by standard recipe formulation and baking temperature controls (PRP).'
      },
      'bak-h5': {
        hazard_id: 'bak-h5',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Mold prevention handled via sanitation SOP, room positive pressure, and anti-mycotic preservatives like calcium propionate (PRP).'
      },
      'bak-h6': {
        hazard_id: 'bak-h6',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Inline Metal Detector after slicing is specifically designed to detect and reject any metallic fragments prior to consumer distribution (CCP-3 Physical).'
      }
    },
    ccpPlans: {
      'bak-h2': {
        ccp_decision_id: 'bak-h2',
        ccp_number: 'CCP 1 (Physical)',
        critical_limit: 'Sifter Mesh: Intact 30-mesh (600 µm) screen with zero tears/holes. Magnetic Field: Minimum 10,000 Gauss flux density.',
        monitoring_procedure: 'Visual physical inspection of sifter mesh integrity and cleaning magnetic sleeve of iron accumulation.',
        monitoring_frequency: 'Inspect sifter screen before every shift start; clean magnet after every 500 kg batch.',
        monitoring_person: 'Sifting Operator / Production Supervisor',
        corrective_action: 'If screen torn, stop sifting line, isolate & re-sift all flour processed since last good check, and replace mesh screen.',
        verification_procedure: 'Monthly magnetic strength audit using calibrated Gauss meter; weekly QA Manager inspection.',
        record_reference: 'Flour Sifting & Magnet Inspection Log (Form QA-BK-02)'
      },
      'bak-h3': {
        ccp_decision_id: 'bak-h3',
        ccp_number: 'CCP 2 (Biological)',
        critical_limit: 'Baking Oven Temp: Zone 1 ≥200°C, Zone 2 ≥220°C, Zone 3 ≥200°C. Minimum core crumb temperature: ≥96.0°C maintained for ≥10 minutes.',
        monitoring_procedure: 'Continuous digital thermocouple readout on oven control panel and core temperature measurement using probe thermometer.',
        monitoring_frequency: 'Continuous oven sensors; core probe test every 2 hours on 3 loaves.',
        monitoring_person: 'Oven Line Operator / Quality Control Inspector',
        corrective_action: 'If baking temp drops below limit, slow down conveyor belt speed or divert under-baked batch to waste disposal.',
        verification_procedure: 'Weekly thermal profiling of oven across all zones using data logger traveler; monthly thermometer calibration.',
        record_reference: 'Oven Baking Temperature Log Sheet (Form QA-BK-05)'
      },
      'bak-h6': {
        ccp_decision_id: 'bak-h6',
        ccp_number: 'CCP 3 (Physical)',
        critical_limit: 'Metal Detector Detection Sensitivity: Ferrous (Fe) ≤1.5 mm, Non-Ferrous ≤2.0 mm, Stainless Steel (SS 316) ≤2.5 mm. 100% automatic reject function.',
        monitoring_procedure: 'Pass standard test wands (Fe, Non-Fe, SS) through metal detector aperture to confirm detection & pusher arm rejection.',
        monitoring_frequency: 'At start of shift, every 2 hours, and after every blade change or machine restart.',
        monitoring_person: 'Packaging Line Leader / QA Inspector',
        corrective_action: 'If test wand fails to trigger reject, stop line immediately, re-test unit, and isolate/re-pass all product packed since last successful check.',
        verification_procedure: 'Daily audit of reject bin counts; monthly calibration & validation by equipment vendor engineer.',
        record_reference: 'Metal Detector Test & Rejection Log (Form QA-BK-07)'
      }
    },
    regulatoryReferences: [
      {
        id: 'bak-reg-1',
        parameter: 'Flour Moisture & Quality Limits',
        limit_or_requirement: 'Maida/Wheat Flour Moisture ≤13.0% w/w; Total Ash ≤1.0%; Gluten ≥7.5%; Insect fragments max 20 per 100g.',
        source: 'FSSAI Food Safety Regulations - Section 2.4.2 (Maida Standard)',
        last_verified_date: '2025-12-01'
      },
      {
        id: 'bak-reg-2',
        parameter: 'Preservatives in Bread (Calcium/Sodium Propionate)',
        limit_or_requirement: 'Propionic acid and its salts maximum 5000 ppm (0.5% max by weight of flour). Sorbic acid max 1000 ppm.',
        source: 'FSSAI Food Additives Regulations - Appendix A Table 7',
        last_verified_date: '2025-09-20'
      },
      {
        id: 'bak-reg-3',
        parameter: 'Acrylamide Mitigation Guidelines',
        limit_or_requirement: 'Benchmark level in baked goods: ≤300 µg/kg. Recommend asparaginase enzyme or temperature control.',
        source: 'FSSAI Food Safety Guidance Document for Bakery Sector (2020)',
        last_verified_date: '2025-06-18'
      }
    ]
  },

  meat_poultry: {
    name: 'Meat & Poultry Processing',
    description: 'Ante-mortem inspection, hygienic dressing, carcass washing, chilling, cut-up, metal detection, and vacuum packaging.',
    fssaiCategoryCode: 'FSSAI Sub-category 08.0 (Meat and Meat Products)',
    steps: [
      {
        step_no: 1,
        category: 'meat_poultry',
        step_name: 'Ante-Mortem Inspection & Receiving',
        description: 'Veterinary health check of live poultry/livestock; checking for systemic disease, fever, and veterinary drug withdrawal periods.'
      },
      {
        step_no: 2,
        category: 'meat_poultry',
        step_name: 'Slaughter, De-feathering/Skinning & Evisceration',
        description: 'Hygienic bleeding, de-feathering/scalding, and careful gut evisceration avoiding internal organ puncture.'
      },
      {
        step_no: 3,
        category: 'meat_poultry',
        step_name: 'Antimicrobial Carcass Wash (CCP)',
        description: 'High-pressure organic acid carcass spray wash (2–3% Lactic Acid or Peracetic Acid at 50°C) to eliminate surface pathogens.'
      },
      {
        step_no: 4,
        category: 'meat_poultry',
        step_name: 'Rapid Blast Chilling (CCP)',
        description: 'Chilling carcass internal core temperature down to ≤4.0°C within 4 hours post-slaughter to halt microbial growth.'
      },
      {
        step_no: 5,
        category: 'meat_poultry',
        step_name: 'Deboning & Cut-Up',
        description: 'Deboning meat cuts in temperature-controlled room maintained at ≤12°C.'
      },
      {
        step_no: 6,
        category: 'meat_poultry',
        step_name: 'Metal Detection & Vacuum Packaging (CCP)',
        description: 'Passing meat cuts through inline metal detector and sealing in barrier vacuum pouches.'
      }
    ],
    hazards: [
      {
        id: 'mp-h1',
        step_no: 2,
        hazard_type: 'biological',
        hazard_description: 'Cross-contamination of carcass with Salmonella spp., Campylobacter jejuni, and E. coli O157:H7 from intestinal rupture during evisceration.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Hygienic evisceration SOP, knife sanitization at 82°C between carcasses, and organic acid intervention wash.',
        source_citation: 'FSSAI Meat & Poultry Hygiene Regulations (Schedule 4 Part IV)'
      },
      {
        id: 'mp-h2',
        step_no: 3,
        hazard_type: 'biological',
        hazard_description: 'Survival of enteric bacterial pathogens on carcass surface prior to chilling.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Mandatory 2% Lactic Acid spray wash at 50°C achieving minimum 2-log reduction in total bacterial load.',
        source_citation: 'Codex Code of Hygienic Practice for Meat (CXC 58-2005)'
      },
      {
        id: 'mp-h3',
        step_no: 4,
        hazard_type: 'biological',
        hazard_description: 'Rapid multiplication of Salmonella, Clostridium perfringens, and Staphylococcus aureus if carcass core cooling exceeds 4°C for >4 hours.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Rapid blast chilling maintaining room temp at -2°C to 0°C until carcass deep muscle temp reaches ≤4.0°C within 4 hours.',
        source_citation: 'FSSAI Chilling Standards for Fresh Meat'
      },
      {
        id: 'mp-h4',
        step_no: 6,
        hazard_type: 'physical',
        hazard_description: 'Presence of metal shot, broken deboning knife tips, or hook wire fragments inside packaged meat.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Inline multi-frequency metal detector (Fe 1.5mm, SS 2.0mm) before outer carton packing.',
        source_citation: 'FSSAI Slaughterhouse & Processing Plant Standards'
      }
    ],
    decisions: {
      'mp-h1': {
        hazard_id: 'mp-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: true,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=Yes. Intestinal cross-contamination risk will be eliminated downstream by the Antimicrobial Carcass Wash (Step 3).'
      },
      'mp-h2': {
        hazard_id: 'mp-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Organic acid spray wash is specifically engineered as a pathogen decontamination intervention (CCP-1 Biological).'
      },
      'mp-h3': {
        hazard_id: 'mp-h3',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Carcass blast chilling is specifically designed to stop bacterial proliferation before meat processing (CCP-2 Biological).'
      },
      'mp-h4': {
        hazard_id: 'mp-h4',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Metal detection is specifically designed to eliminate metallic physical hazards prior to final packaging (CCP-3 Physical).'
      }
    },
    ccpPlans: {
      'mp-h2': {
        ccp_decision_id: 'mp-h2',
        ccp_number: 'CCP 1 (Biological)',
        critical_limit: 'Acid Concentration: 2.0% to 2.5% Lactic Acid solution at 48°C–52°C. No visible faecal or gut contamination on carcass prior to wash.',
        monitoring_procedure: 'Titration or pH measurement of spray solution; visual inspection of carcass wash booth pressure & coverage.',
        monitoring_frequency: 'Titrate wash solution every 2 hours; 100% visual check of carcasses entering spray cabinet.',
        monitoring_person: 'Sanitation Officer / QA Meat Hygienist',
        corrective_action: 'If acid concentration <2.0%, adjust dosing pump immediately and re-spray affected carcasses.',
        verification_procedure: 'Daily swab test of carcass surface before & after wash for Salmonella & Enterobacteriaceae counts.',
        record_reference: 'Carcass Wash Chemical Titration & Spray Log (Form QA-MP-03)'
      },
      'mp-h3': {
        ccp_decision_id: 'mp-h3',
        ccp_number: 'CCP 2 (Biological)',
        critical_limit: 'Carcass Deep Muscle Core Temp: ≤4.0°C achieved within 4.0 hours post-evisceration.',
        monitoring_procedure: 'Insert calibrated probe thermometer into deep leg muscle of designated sample carcasses.',
        monitoring_frequency: 'Every 1 hour in chill room; 100% verification before transferring to cutting room.',
        monitoring_person: 'Chill Room Supervisor / QA Officer',
        corrective_action: 'If core temp >4.0°C at 4 hours, extend blast chill time; if temp >7.0°C, evaluate microbial load before release.',
        verification_procedure: 'Weekly calibration of temperature probes; weekly review of continuous temperature thermograph.',
        record_reference: 'Carcass Chilling Temperature Log (Form QA-MP-04)'
      },
      'mp-h4': {
        ccp_decision_id: 'mp-h4',
        ccp_number: 'CCP 3 (Physical)',
        critical_limit: 'Detection Limit: Fe ≤1.5mm, Non-Fe ≤2.0mm, Stainless Steel ≤2.5mm. Zero metal fragments in packed meat.',
        monitoring_procedure: 'Pass Fe, Non-Fe, SS test pieces through detector and observe automatic air-pusher rejection.',
        monitoring_frequency: 'Every 2 hours during packaging operations.',
        monitoring_person: 'Packaging Line Technician',
        corrective_action: 'In case of failure, re-pass all meat cuts processed since last pass; repair/calibrate unit before resuming.',
        verification_procedure: 'Monthly test calibration by vendor certified engineer.',
        record_reference: 'Meat Metal Detection Log (Form QA-MP-06)'
      }
    },
    regulatoryReferences: [
      {
        id: 'mp-reg-1',
        parameter: 'Microbiological Criteria for Fresh Meat',
        limit_or_requirement: 'Salmonella: Absent in 25g; E. coli: ≤100 CFU/g; Staphylococcus aureus: ≤100 CFU/g.',
        source: 'FSSAI Food Safety Standards Regulations - Appendix B Table 4 (Meat)',
        last_verified_date: '2025-10-15'
      },
      {
        id: 'mp-reg-2',
        parameter: 'Veterinary Drug & Antibiotic MRLs',
        limit_or_requirement: 'Chloramphenicol, Nitrofurans: ZERO tolerance (Prohibited); Tetracyclines ≤0.1 mg/kg.',
        source: 'FSSAI Gazette Notification on Antibiotic Residues in Meat (2020)',
        last_verified_date: '2025-07-01'
      }
    ]
  },

  beverages: {
    name: 'Beverages & Juices (Packaged Water, Carbonated & Fruit Juices)',
    description: 'RO water purification, juice blending/acidification, flash pasteurization, aseptic thermal filling, and bottle integrity testing.',
    fssaiCategoryCode: 'FSSAI Sub-category 14.0 (Beverages, non-alcoholic)',
    steps: [
      {
        step_no: 1,
        category: 'beverages',
        step_name: 'Raw Water Purification (RO & UV Sanitization)',
        description: 'Multi-grade sand filter, activated carbon, Reverse Osmosis (RO) membrane filtration, and high-dose UV disinfection.'
      },
      {
        step_no: 2,
        category: 'beverages',
        step_name: 'Fruit Pulp / Concentrate Receiving & Storage',
        description: 'Checking Brix, pH (<4.0), organoleptic parameters, and absence of Patulin mycotoxin in fruit concentrates.'
      },
      {
        step_no: 3,
        category: 'beverages',
        step_name: 'Syrup Preparation & Acidification',
        description: 'Blending sugar syrup, juice pulp, citric acid, and preservatives in stainless steel jacketed mixing tanks.'
      },
      {
        step_no: 4,
        category: 'beverages',
        step_name: 'Flash Pasteurization (CCP)',
        description: 'Rapid Plate Heat Exchanger thermal treatment at 85°C–95°C for 30 seconds to destroy spoilage yeasts, molds, and Alicyclobacillus.'
      },
      {
        step_no: 5,
        category: 'beverages',
        step_name: 'Hot Fill / Aseptic PET Filling & Capping (CCP)',
        description: 'Filling beverage at ≥85°C into sanitized PET bottles, capping, and inverted tilting to sterilize bottle cap neck.'
      },
      {
        step_no: 6,
        category: 'beverages',
        step_name: 'Cooling Tunnel & Optical Glass/Foreign Body Inspection',
        description: 'Cooling bottles to ambient temp and passing through automated high-resolution bottle inspector.'
      }
    ],
    hazards: [
      {
        id: 'bev-h1',
        step_no: 2,
        hazard_type: 'chemical',
        hazard_description: 'Presence of Patulin mycotoxin in apple/pulp concentrates exceeding FSSAI limit of 50 µg/kg.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Supplier COA verification for Patulin and heavy metals (lead, arsenic) for every juice pulp consignment.',
        source_citation: 'FSSAI Regulations on Mycotoxins in Fruit Juices'
      },
      {
        id: 'bev-h2',
        step_no: 4,
        hazard_type: 'biological',
        hazard_description: 'Survival of acid-tolerant pathogens (E. coli O157:H7, Salmonella) or spoilage yeasts/molds due to pasteurization temperature drop.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Continuous flash pasteurization at ≥88°C for 30s with automated diversion valve returning juice if temp <85°C.',
        source_citation: 'FSSAI Manual for Fruit & Vegetable Products'
      },
      {
        id: 'bev-h3',
        step_no: 5,
        hazard_type: 'biological',
        hazard_description: 'Microbial re-contamination in bottle neck/cap during filling if fill temp drops below 82°C.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Maintain hot fill temp ≥85°C; 15-second bottle inversion rail to sterilize cap surface.',
        source_citation: 'Codex Hygienic Practice for Packaged Juices'
      }
    ],
    decisions: {
      'bev-h1': {
        hazard_id: 'bev-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Patulin is heat-stable; managed via Raw Material Testing & Vendor COA Approval (PRP).'
      },
      'bev-h2': {
        hazard_id: 'bev-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Flash pasteurization is specifically designed as the thermal kill step to destroy acid-tolerant pathogens and yeast (CCP-1 Biological).'
      },
      'bev-h3': {
        hazard_id: 'bev-h3',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Hot fill & bottle inversion rail is specifically engineered to ensure cap sterilization and prevent container contamination (CCP-2 Biological).'
      }
    },
    ccpPlans: {
      'bev-h2': {
        ccp_decision_id: 'bev-h2',
        ccp_number: 'CCP 1 (Biological)',
        critical_limit: 'Pasteurization Temp: Minimum 88.0°C held for minimum 30 seconds. Zero yeast/mold activity.',
        monitoring_procedure: 'Continuous digital temp recorder chart and automated flow diversion valve at pasteurizer outlet.',
        monitoring_frequency: 'Continuous automated recording; manual verification every 1 hour.',
        monitoring_person: 'Pasteurizer Line Operator',
        corrective_action: 'If temp drops below 85°C, FDV automatically diverts juice back to holding tank. Re-pasteurize diverted volume.',
        verification_procedure: 'Daily microbiological culture test for yeast/mold and coliforms; weekly thermometer calibration.',
        record_reference: 'Juice Pasteurization Thermal Log (Form QA-BV-02)'
      },
      'bev-h3': {
        ccp_decision_id: 'bev-h3',
        ccp_number: 'CCP 2 (Biological)',
        critical_limit: 'Filling Temperature: Minimum 85.0°C at filler nozzle; bottle inversion time minimum 15 seconds.',
        monitoring_procedure: 'Inline IR temp sensor at filling station and manual temperature probe check on filled bottle.',
        monitoring_frequency: 'Continuous IR sensor; manual check every 30 minutes.',
        monitoring_person: 'Filler Operator / QC Inspector',
        corrective_action: 'If fill temp <82°C, stop filling valve, reject under-temp bottles, and adjust heater boiler.',
        verification_procedure: 'Weekly calibration of IR thermal sensors; incubation of filled bottles for 7 days at 37°C.',
        record_reference: 'Hot Fill Temperature Monitoring Log (Form QA-BV-04)'
      }
    },
    regulatoryReferences: [
      {
        id: 'bev-reg-1',
        parameter: 'Packaged Fruit Juice Standards',
        limit_or_requirement: 'Minimum Total Soluble Solids (TSS) / Brix: 10% for Orange, 11% for Apple; Patulin ≤50 µg/kg.',
        source: 'FSSAI Food Safety and Standards (Food Products Standards) Regulations, 2011 - Regulation 2.3.6',
        last_verified_date: '2025-11-20'
      },
      {
        id: 'bev-reg-2',
        parameter: 'Microbiological Criteria for Non-Carbonated Beverages',
        limit_or_requirement: 'Total Plate Count ≤50 CFU/ml; Yeast & Mold ≤10 CFU/ml; Coliforms & E. coli Absent/100 ml.',
        source: 'FSSAI Appendix B Table 5 (Beverages)',
        last_verified_date: '2025-08-10'
      }
    ]
  },

  spices: {
    name: 'Spices & Ground Powders (Turmeric, Chilli, Cumin, Pepper)',
    description: 'Destoning, steam decontamination/sterilization, fine grinding, magnetic iron separation, sieving, and moisture-proof packing.',
    fssaiCategoryCode: 'FSSAI Sub-category 12.0 (Spices, Soups, Sauces, Salads)',
    steps: [
      {
        step_no: 1,
        category: 'spices',
        step_name: 'Raw Whole Spice Intake & Destoning',
        description: 'Receiving raw whole spices; passing through air-classifier destoner and vibratory screen to remove soil, stones, and glass.'
      },
      {
        step_no: 2,
        category: 'spices',
        step_name: 'Continuous Steam Sterilization (CCP)',
        description: 'Continuous superheated steam treatment at 108°C–120°C under 1.5–2.0 bar pressure for 30–60 seconds to decontaminate bacterial spores & Salmonella.'
      },
      {
        step_no: 3,
        category: 'spices',
        step_name: 'Fluidized Bed Drying',
        description: 'Drying steam-sterilized spices back to safe moisture content (<10% w/w) to prevent mycotoxin formation.'
      },
      {
        step_no: 4,
        category: 'spices',
        step_name: 'Grinding & Pulverizing',
        description: 'Milling whole spices into fine powder using high-speed pin mill or hammer mill.'
      },
      {
        step_no: 5,
        category: 'spices',
        step_name: 'Sieving & High-Intensity Magnetic Separation (CCP)',
        description: 'Passing ground powder through 60-mesh sieve and 12,000 Gauss rare-earth magnetic grate separator to trap iron filings from grinder attrition.'
      },
      {
        step_no: 6,
        category: 'spices',
        step_name: 'Laminated Pouch Packaging & Metal Detection (CCP)',
        description: 'Packing ground spice powder into aluminum foil barrier pouches and passing through final product metal detector.'
      }
    ],
    hazards: [
      {
        id: 'sp-h1',
        step_no: 1,
        hazard_type: 'chemical',
        hazard_description: 'Extravagant Aflatoxin B1 / Ochratoxin A contamination or illegal synthetic dyes (Sudan Red in chilli, Metanil Yellow in turmeric) in raw spices.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Mandatory dye testing (chromatography), Aflatoxin test kit, and heavy metals (lead, chromate) check per raw batch.',
        source_citation: 'FSSAI Spice Quality Regulations & Gazette Dyes Prohibition Order'
      },
      {
        id: 'sp-h2',
        step_no: 2,
        hazard_type: 'biological',
        hazard_description: 'High microbial load of Salmonella spp., Bacillus cereus, and Clostridium perfringens spores in raw agricultural spices.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Continuous Superheated Steam Sterilization at ≥110°C for ≥45 seconds to achieve minimum 5-log microbial reduction.',
        source_citation: 'Codex Code of Hygienic Practice for Low-Moisture Spices (CXC 75-2015)'
      },
      {
        id: 'sp-h3',
        step_no: 5,
        hazard_type: 'physical',
        hazard_description: 'Microscopic iron filings and metallic particles generated during high-friction pin mill grinding.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'Pass 100% ground powder over 12,000 Gauss rare-earth neodymium magnetic grid separator.',
        source_citation: 'FSSAI Schedule 4 Spice Plant Equipment Rules'
      },
      {
        id: 'sp-h4',
        step_no: 6,
        hazard_type: 'physical',
        hazard_description: 'Non-magnetic metallic fragments (stainless steel, brass) in finished packed spice pouches.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Inline multi-frequency metal detector (Fe 1.0mm, Non-Fe 1.5mm, SS 2.0mm) with automatic air blast ejector.',
        source_citation: 'FSSAI Packaging and Labelling Regulations'
      }
    ],
    decisions: {
      'sp-h1': {
        hazard_id: 'sp-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Chemical dye/aflatoxin risk controlled via Raw Material Testing and Approved Supplier Audits (PRP).'
      },
      'sp-h2': {
        hazard_id: 'sp-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Steam sterilization is specifically designed as the primary thermal kill step for Salmonella and bacterial spore decontamination in spices (CCP-1 Biological).'
      },
      'sp-h3': {
        hazard_id: 'sp-h3',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. 12,000 Gauss magnetic separation is specifically designed to eliminate iron fragments caused by milling machine wear (CCP-2 Physical).'
      },
      'sp-h4': {
        hazard_id: 'sp-h4',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Final metal detector is specifically designed to reject non-magnetic and stainless steel contaminants before retail dispatch (CCP-3 Physical).'
      }
    },
    ccpPlans: {
      'sp-h2': {
        ccp_decision_id: 'sp-h2',
        ccp_number: 'CCP 1 (Biological)',
        critical_limit: 'Steam Temperature: Minimum 110°C; Chamber Steam Pressure ≥1.5 bar; Residence time ≥45 seconds. Salmonella ABSENT in 25g.',
        monitoring_procedure: 'Continuous digital steam pressure gauge and temperature logger at sterilization tube outlet.',
        monitoring_frequency: 'Continuous automated sensing; manual log every 1 hour.',
        monitoring_person: 'Sterilization Operator / QA Chemist',
        corrective_action: 'If temp drops <108°C, hold automated feeder, re-route spice batch for re-sterilization.',
        verification_procedure: 'Daily Salmonella & TPC lab analysis per batch; monthly pressure transmitter calibration.',
        record_reference: 'Spice Steam Sterilization Log (Form QA-SP-02)'
      },
      'sp-h3': {
        ccp_decision_id: 'sp-h3',
        ccp_number: 'CCP 2 (Physical)',
        critical_limit: 'Magnetic Strength: Minimum 12,000 Gauss. Magnetic grid surface must be 100% clean of accumulated iron powder before each run.',
        monitoring_procedure: 'Visual check and manual cleaning of magnetic rods; Gauss meter measurement.',
        monitoring_frequency: 'Clean magnetic rods every 2 hours; measure Gauss strength weekly.',
        monitoring_person: 'Milling Line Operator',
        corrective_action: 'If Gauss strength drops below 10,000 Gauss, replace magnetic grid immediately and re-pass powder.',
        verification_procedure: 'Weekly Gauss calibration audit using calibrated Gauss meter.',
        record_reference: 'Magnetic Separator Cleaning & Gauss Log (Form QA-SP-04)'
      },
      'sp-h4': {
        ccp_decision_id: 'sp-h4',
        ccp_number: 'CCP 3 (Physical)',
        critical_limit: 'Detector Sensitivity: Fe ≤1.0mm, Non-Fe ≤1.5mm, SS ≤2.0mm. 100% automatic pouch ejection.',
        monitoring_procedure: 'Pass test cards through detector aperture and observe automatic air pusher rejection.',
        monitoring_frequency: 'At start of shift and every 2 hours during packing.',
        monitoring_person: 'Packaging Technician',
        corrective_action: 'If test card fails, halt line, re-inspect unit, and re-test all pouches packed since last good check.',
        verification_procedure: 'Monthly vendor calibration certificate.',
        record_reference: 'Spice Packaging Metal Detector Log (Form QA-SP-06)'
      }
    },
    regulatoryReferences: [
      {
        id: 'sp-reg-1',
        parameter: 'Aflatoxin Limits in Spices',
        limit_or_requirement: 'Total Aflatoxin (B1+B2+G1+G2) ≤10.0 µg/kg (ppb); Aflatoxin B1 ≤5.0 µg/kg in chilli, nutmeg, pepper, turmeric.',
        source: 'FSSAI Contaminants, Toxins and Residues Regulations - Regulation 2.2.1',
        last_verified_date: '2025-11-15'
      },
      {
        id: 'sp-reg-2',
        parameter: 'Sudan Dye & Synthetic Color Prohibition',
        limit_or_requirement: 'Sudan I, II, III, IV, Metanil Yellow: STRICTLY ZERO / ABSENT (Prohibited adulterant).',
        source: 'FSSAI Prohibition and Restrictions on Sales Regulations - Section 2.1',
        last_verified_date: '2025-09-01'
      }
    ]
  },

  fruits_veg: {
    name: 'Fruits & Vegetables Processing (Canned, Frozen & Ready-to-Eat)',
    description: 'Sorting, sanitizing flume wash, blanching, freezing/canning, metal detection, and cold storage.',
    fssaiCategoryCode: 'FSSAI Sub-category 04.0 (Fruits and Vegetables)',
    steps: [
      {
        step_no: 1,
        category: 'fruits_veg',
        step_name: 'Raw Produce Receiving & Inspection',
        description: 'Inspecting raw fruits/vegetables for pesticide residues, rot, mold, and physical defects.'
      },
      {
        step_no: 2,
        category: 'fruits_veg',
        step_name: 'Sanitizing Flume Wash',
        description: 'Washing produce in recirculating flume with 100–150 ppm free available chlorine or peracetic acid.'
      },
      {
        step_no: 3,
        category: 'fruits_veg',
        step_name: 'Steam Blanching (CCP)',
        description: 'Exposing produce to hot water/steam at 85°C–98°C for 2–5 minutes to inactivate enzymes and surface pathogens.'
      },
      {
        step_no: 4,
        category: 'fruits_veg',
        step_name: 'IQF Freezing or Canning Thermal Retorting (CCP)',
        description: 'Individually Quick Frozen (IQF) to core temp -18°C or hermetic sealing & thermal retorting (F0 ≥ 3.0).'
      },
      {
        step_no: 5,
        category: 'fruits_veg',
        step_name: 'Metal Detection & Packaging (CCP)',
        description: 'Passing frozen or packed produce through inline metal detector before final cartoning.'
      }
    ],
    hazards: [
      {
        id: 'fv-h1',
        step_no: 1,
        hazard_type: 'chemical',
        hazard_description: 'Pesticide residues exceeding MRLs or heavy metal soil contamination.',
        severity: 'high',
        likelihood: 'high',
        control_measure: 'GAP farm audits, supplier COAs, and routine pesticide screening tests.',
        source_citation: 'FSSAI Pesticide Residue Regulations'
      },
      {
        id: 'fv-h2',
        step_no: 3,
        hazard_type: 'biological',
        hazard_description: 'Survival of Listeria monocytogenes, E. coli, or Salmonella on produce surface.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Steam blanching at ≥88°C for ≥3 minutes ensuring peroxidase enzyme inactivation.',
        source_citation: 'Codex Code of Hygienic Practice for Fresh Fruit and Vegetables'
      }
    ],
    decisions: {
      'fv-h1': {
        hazard_id: 'fv-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: false,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: false,
        reasoning: 'Q1=Yes, Q2=No, Q3=Yes, Q4=No. Pesticide residues managed via Good Agricultural Practices (GAP) & Vendor QA (PRP).'
      },
      'fv-h2': {
        hazard_id: 'fv-h2',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Steam blanching is specifically designed to destroy surface pathogens and inactivate enzymes (CCP-1 Biological).'
      }
    },
    ccpPlans: {
      'fv-h2': {
        ccp_decision_id: 'fv-h2',
        ccp_number: 'CCP 1 (Biological)',
        critical_limit: 'Blanching Water/Steam Temp: ≥88.0°C; Holding time ≥3.0 minutes. Negative peroxidase enzyme test.',
        monitoring_procedure: 'Continuous digital temp sensor on blancher and peroxidase strip test on produce.',
        monitoring_frequency: 'Continuous temp sensing; peroxidase test every 2 hours.',
        monitoring_person: 'Blancher Operator',
        corrective_action: 'If blancher temp <85°C, re-route produce for re-blanching and adjust steam valve.',
        verification_procedure: 'Weekly lab testing for Listeria monocytogenes & coliforms.',
        record_reference: 'Blanching Process Log (Form QA-FV-02)'
      }
    },
    regulatoryReferences: [
      {
        id: 'fv-reg-1',
        parameter: 'Processed Fruits & Vegetables Standards',
        limit_or_requirement: 'Heavy metals: Lead ≤1.0 mg/kg, Arsenic ≤1.0 mg/kg. Coliforms Absent/g.',
        source: 'FSSAI Regulations 2.3.1 (Canned & Frozen Fruits/Veg)',
        last_verified_date: '2025-10-10'
      }
    ]
  },

  custom: {
    name: 'Custom Food Processing Line',
    description: 'Customizable HACCP workflow for specialized food manufacturing processes.',
    fssaiCategoryCode: 'FSSAI General Schedule 4 Standards',
    steps: [
      {
        step_no: 1,
        category: 'custom',
        step_name: 'Raw Material Receiving',
        description: 'Inspection and verification of incoming raw ingredients, COA, and packaging integrity.'
      },
      {
        step_no: 2,
        category: 'custom',
        step_name: 'Preparation & Processing',
        description: 'Primary sorting, cutting, or mixing steps.'
      },
      {
        step_no: 3,
        category: 'custom',
        step_name: 'Thermal Treatment / Kill Step',
        description: 'Heating, pasteurization, cooking, or baking process.'
      },
      {
        step_no: 4,
        category: 'custom',
        step_name: 'Packaging & Metal Detection',
        description: 'Final product filling, sealing, and metal detection.'
      }
    ],
    hazards: [
      {
        id: 'cust-h1',
        step_no: 3,
        hazard_type: 'biological',
        hazard_description: 'Survival of vegetative bacterial pathogens due to insufficient thermal processing time/temperature.',
        severity: 'high',
        likelihood: 'medium',
        control_measure: 'Maintain validated target core temperature and holding time.',
        source_citation: 'FSSAI Schedule 4 General Requirements'
      }
    ],
    decisions: {
      'cust-h1': {
        hazard_id: 'cust-h1',
        q1_control_measure_exists: true,
        q2_step_designed_to_control: true,
        q3_contamination_could_exceed_limit: true,
        q4_later_step_controls_it: false,
        is_ccp: true,
        reasoning: 'Q1=Yes, Q2=Yes. Thermal treatment step is specifically designed as a pathogen reduction point (CCP-1 Biological).'
      }
    },
    ccpPlans: {
      'cust-h1': {
        ccp_decision_id: 'cust-h1',
        ccp_number: 'CCP 1 (Biological)',
        critical_limit: 'Target thermal process limit (e.g. Core temp ≥72°C for ≥15s or F0 ≥3.0).',
        monitoring_procedure: 'Monitor process temperature and hold time with calibrated sensor.',
        monitoring_frequency: 'Continuous or per batch.',
        monitoring_person: 'Quality Supervisor',
        corrective_action: 'Isolate affected batch, re-process if safe, or destroy.',
        verification_procedure: 'Periodic thermistor calibration & microbial product testing.',
        record_reference: 'Thermal Processing Log (Form QA-GEN-01)'
      }
    },
    regulatoryReferences: [
      {
        id: 'cust-reg-1',
        parameter: 'FSSAI General Sanitary and Hygienic Requirements',
        limit_or_requirement: 'Conformity to Schedule 4 Part II / Part IV requirements for food processing establishments.',
        source: 'FSSAI Food Safety & Standards Licensing Regulations (2011)',
        last_verified_date: '2025-10-01'
      }
    ]
  }
};
