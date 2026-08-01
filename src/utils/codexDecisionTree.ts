import { CCPDecision } from '../types/haccp';

export interface DecisionTreeResult {
  isCCP: boolean;
  reasoning: string;
  questionPath: Array<{
    qNumber: number;
    question: string;
    answer: boolean;
    explanation: string;
  }>;
}

/**
 * Computes CCP determination according to the Codex Alimentarius Decision Tree logic (CXC 1-1969).
 * 
 * Rules:
 * - Q1: Do control preventive measure(s) exist?
 *   - No -> Not a CCP (Modify step, process, or product if control is necessary for safety)
 *   - Yes -> Go to Q2
 * - Q2: Is the step specifically designed to eliminate or reduce the likely occurrence of a hazard to an acceptable level?
 *   - Yes -> CCP
 *   - No -> Go to Q3
 * - Q3: Could contamination with identified hazard(s) occur in excess of acceptable level(s) or increase to unacceptable levels?
 *   - No -> Not a CCP (Stop)
 *   - Yes -> Go to Q4
 * - Q4: Will a subsequent step eliminate identified hazard(s) or reduce likely occurrence to acceptable level(s)?
 *   - No -> CCP
 *   - Yes -> Not a CCP
 */
export function evaluateCodexDecisionTree(
  q1: boolean,
  q2: boolean,
  q3: boolean,
  q4: boolean
): DecisionTreeResult {
  const path: DecisionTreeResult['questionPath'] = [];

  // Q1 Check
  const q1Obj = {
    qNumber: 1,
    question: 'Do control preventive measure(s) exist for the identified hazard?',
    answer: q1,
    explanation: q1
      ? 'Control measures exist at this step or earlier in the process.'
      : 'No control measure exists at this step. The step or process must be modified if control is necessary.'
  };
  path.push(q1Obj);

  if (!q1) {
    return {
      isCCP: false,
      reasoning: 'Decision Path: Q1=No → NOT A CCP. Control measure does not exist. Process or step must be modified to introduce control.',
      questionPath: path
    };
  }

  // Q2 Check
  const q2Obj = {
    qNumber: 2,
    question: 'Is the step specifically designed to eliminate or reduce the likely occurrence of the hazard to an acceptable level?',
    answer: q2,
    explanation: q2
      ? 'The step is explicitly engineered as a hazard reduction/elimination point (e.g., thermal kill, pasteurization, metal detection).'
      : 'The step is a general processing operation not specifically engineered for hazard elimination.'
  };
  path.push(q2Obj);

  if (q2) {
    return {
      isCCP: true,
      reasoning: 'Decision Path: Q1=Yes, Q2=Yes → CRITICAL CONTROL POINT (CCP). The step is specifically designed to eliminate or control the hazard.',
      questionPath: path
    };
  }

  // Q3 Check
  const q3Obj = {
    qNumber: 3,
    question: 'Could contamination with identified hazard(s) occur in excess of acceptable level(s) or increase to unacceptable levels?',
    answer: q3,
    explanation: q3
      ? 'Contamination could exceed safe regulatory limits if uncontrolled.'
      : 'Hazard is unlikely to exceed acceptable levels at this stage.'
  };
  path.push(q3Obj);

  if (!q3) {
    return {
      isCCP: false,
      reasoning: 'Decision Path: Q1=Yes, Q2=No, Q3=No → NOT A CCP. Contamination is unlikely to exceed acceptable/safe threshold levels.',
      questionPath: path
    };
  }

  // Q4 Check
  const q4Obj = {
    qNumber: 4,
    question: 'Will a subsequent step eliminate identified hazard(s) or reduce likely occurrence to acceptable level(s)?',
    answer: q4,
    explanation: q4
      ? 'A downstream process step (e.g., final cooking, baking, pasteurization, metal detector) will eliminate or control this hazard.'
      : 'No downstream step exists to control this hazard; therefore, control MUST be applied at this step.'
  };
  path.push(q4Obj);

  if (!q4) {
    return {
      isCCP: true,
      reasoning: 'Decision Path: Q1=Yes, Q2=No, Q3=Yes, Q4=No → CRITICAL CONTROL POINT (CCP). Hazard could exceed limits and NO downstream step controls it.',
      questionPath: path
    };
  } else {
    return {
      isCCP: false,
      reasoning: 'Decision Path: Q1=Yes, Q2=No, Q3=Yes, Q4=Yes → NOT A CCP AT THIS STEP. Hazard will be controlled or eliminated by a subsequent process step.',
      questionPath: path
    };
  }
}

/**
 * Calculates risk priority based on Severity and Likelihood matrix
 */
export function calculateRiskLevel(severity: 'low' | 'medium' | 'high', likelihood: 'low' | 'medium' | 'high'): {
  score: number;
  label: 'Low' | 'Medium' | 'High' | 'Critical';
  color: string;
} {
  const map = { low: 1, medium: 2, high: 3 };
  const score = map[severity] * map[likelihood];

  if (score >= 6) {
    return { score, label: 'Critical', color: 'bg-red-100 text-red-800 border-red-300' };
  } else if (score >= 4) {
    return { score, label: 'High', color: 'bg-amber-100 text-amber-800 border-amber-300' };
  } else if (score >= 2) {
    return { score, label: 'Medium', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' };
  } else {
    return { score, label: 'Low', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
  }
}
