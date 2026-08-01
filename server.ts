import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

function generateFallbackServerHazards(stepName: string, stepDescription: string, category: string) {
  const name = (stepName || '').toLowerCase();
  const desc = (stepDescription || '').toLowerCase();

  const hazards = [];

  // Biological
  if (name.includes('heat') || name.includes('pasteur') || name.includes('cook') || name.includes('bake') || name.includes('roast') || name.includes('boil') || name.includes('sterili')) {
    hazards.push({
      hazard_type: 'biological',
      hazard_description: `Survival of vegetative pathogens (Salmonella spp., E. coli, Listeria monocytogenes) due to insufficient thermal processing time/temperature at ${stepName}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Mandatory thermal pasteurization/cooking temperature monitoring (>=72°C for 15s or equivalent) with calibrated core probes.',
      source_citation: 'Codex Alimentarius Code of Hygienic Practice & FSSAI Thermal Processing Rules'
    });
  } else if (name.includes('chill') || name.includes('cool') || name.includes('refrigerat') || name.includes('stor') || name.includes('freeze')) {
    hazards.push({
      hazard_type: 'biological',
      hazard_description: `Growth of psychrotrophic bacterial pathogens (Listeria monocytogenes, Clostridium botulinum type E) due to temperature abuse (>4°C) during ${stepName}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Continuous digital datalogger monitoring at <=4.0°C with automated audio/visual high-temperature alarm triggers.',
      source_citation: 'FSSAI Food Safety Hygiene Standards for Cold Chain & Storage'
    });
  } else {
    hazards.push({
      hazard_type: 'biological',
      hazard_description: `Microbial contamination or proliferation from contact surfaces, ambient air, or operator handling during ${stepName}.`,
      severity: 'medium',
      likelihood: 'medium',
      control_measure: 'Strict personal hygiene, mandatory hand sanitization, glove changes, and verified Clean-In-Place (CIP) sanitation protocols.',
      source_citation: 'Codex General Principles of Food Hygiene (CXC 1-1969)'
    });
  }

  // Chemical
  if (name.includes('clean') || name.includes('wash') || name.includes('sanit') || name.includes('cip')) {
    hazards.push({
      hazard_type: 'chemical',
      hazard_description: `Chemical sanitizer residue carryover (caustic soda, quaternary ammonium compounds, peracetic acid) into food product following ${stepName}.`,
      severity: 'high',
      likelihood: 'low',
      control_measure: 'Mandatory pH/conductivity verification testing of final potable water rinse before re-introducing food product.',
      source_citation: 'Sanitary Standard Operating Procedures (SSOP)'
    });
  } else {
    hazards.push({
      hazard_type: 'chemical',
      hazard_description: `Contamination from non-food-grade lubricants, hydraulic oil, or cleaning agent residues during ${stepName}.`,
      severity: 'medium',
      likelihood: 'low',
      control_measure: 'Exclusive use of NSF H1 food-grade lubricants and regular preventive equipment maintenance checks.',
      source_citation: 'Equipment Maintenance Standards & ISO 22000 Criteria'
    });
  }

  // Physical
  if (name.includes('cut') || name.includes('slice') || name.includes('grind') || name.includes('mill') || name.includes('mix')) {
    hazards.push({
      hazard_type: 'physical',
      hazard_description: `Metal fragments, blade slivers, or mechanical wear debris generated during high-friction operations at ${stepName}.`,
      severity: 'high',
      likelihood: 'medium',
      control_measure: 'Pre/post-shift blade inspection, inline magnetic separation (>=10,000 Gauss), and downstream metal detector with auto-reject.',
      source_citation: 'FSSAI Foreign Material Prevention Guidelines'
    });
  } else {
    hazards.push({
      hazard_type: 'physical',
      hazard_description: `Extraneous foreign material (glass, hard plastic, metal shavings, rust scale) entering the product stream during ${stepName}.`,
      severity: 'medium',
      likelihood: 'low',
      control_measure: 'Shatterproof lamp covers, no-glass policy in processing area, and protective sanitary covers over open processing lines.',
      source_citation: 'Good Manufacturing Practices (GMP) & Prerequisite Programs'
    });
  }

  return hazards;
}

function generateFallbackCCPExplanation(stepName: string, hazardDescription: string, isCCP: boolean, reasoning: string) {
  if (isCCP) {
    return `"${stepName}" has been designated as a CRITICAL CONTROL POINT (CCP) for controlling "${hazardDescription}". In simple terms, this processing step is a mandatory safety barrier specifically designed to kill, remove, or prevent dangerous food safety hazards from reaching the consumer. If this step fails or exceeds critical limits, there is no subsequent step in the plant that can fix or eliminate the danger.

Factory floor operators must treat this step with maximum priority. Ensure that continuous monitoring equipment (such as temperature probes, timers, or metal detectors) is calibrated daily. Maintain strict log records, and if any critical limit is breached, immediately isolate the affected batch, notify the Quality Assurance Team, and follow corrective action procedures before resuming production.`;
  } else {
    return `"${stepName}" has been classified as a CONTROL POINT / PREREQUISITE PROGRAM (NOT A CCP) for "${hazardDescription}". This means that while standard sanitation and operating practices must be followed, this specific step is either not explicitly designed as a safety kill-step, or a subsequent process step downstream will effectively eliminate or control the hazard.

Workers on the floor should continue executing Standard Operating Procedures (SOPs) and Good Manufacturing Practices (GMPs) for this step. Keep the work area clean, perform routine visual checks, and report any abnormal equipment behavior to line management to maintain overall plant hygiene.`;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'HACCP Food Safety Studio' });
  });

  // AI Hazard Suggestions for Custom Process Steps
  app.post('/api/ai/suggest-hazards', async (req, res) => {
    const { stepName, stepDescription, category } = req.body;
    if (!stepName) {
      return res.status(400).json({ error: 'stepName is required' });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is missing');
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const prompt = `You are a certified Food Safety & HACCP Consultant.
Analyze the following food process step in the "${category || 'general'}" category:
- Step Name: "${stepName}"
- Step Description: "${stepDescription || 'Standard processing step'}"

Identify 2 to 4 potential food safety hazards (biological, chemical, or physical) according to standard HACCP principles.
For each hazard, provide:
1. Hazard Type: "biological", "chemical", or "physical"
2. Hazard Description: Detailed technical description including pathogen names, chemical compounds, or physical contaminants.
3. Severity: "low", "medium", or "high"
4. Likelihood: "low", "medium", or "high"
5. Proposed Control Measure: Actionable Preventive Control Measure under food safety guidelines.
6. Standard Citation: Relevant Food Safety Regulation or Code citation.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                hazard_type: {
                  type: Type.STRING,
                  description: 'biological, chemical, or physical'
                },
                hazard_description: {
                  type: Type.STRING,
                  description: 'Detailed hazard explanation'
                },
                severity: {
                  type: Type.STRING,
                  description: 'low, medium, or high'
                },
                likelihood: {
                  type: Type.STRING,
                  description: 'low, medium, or high'
                },
                control_measure: {
                  type: Type.STRING,
                  description: 'Preventive control measure'
                },
                source_citation: {
                  type: Type.STRING,
                  description: 'FSSAI regulation or Codex citation'
                }
              },
              required: [
                'hazard_type',
                'hazard_description',
                'severity',
                'likelihood',
                'control_measure',
                'source_citation'
              ]
            }
          }
        }
      });

      const responseText = response.text || '[]';
      const hazards = JSON.parse(responseText);

      return res.json({ hazards, flag: 'AI-suggested, please verify' });
    } catch (err: any) {
      console.warn('AI API call failed (quota/rate limit or network error). Using expert fallback analysis:', err.message || err);
      const fallbackHazards = generateFallbackServerHazards(stepName, stepDescription, category);
      return res.json({ hazards: fallbackHazards, flag: 'Rule-based expert fallback analysis' });
    }
  });

  // AI Plain-Language CCP Explanation
  app.post('/api/ai/explain-ccp', async (req, res) => {
    const { stepName, hazardDescription, isCCP, reasoning } = req.body;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is missing');
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const prompt = `You are explaining a HACCP CCP determination to a food processing plant operator who has no formal food science background.
Step Name: ${stepName}
Hazard: ${hazardDescription}
Determination: ${isCCP ? 'CRITICAL CONTROL POINT (CCP)' : 'CONTROL POINT / PREREQUISITE PROGRAM (NOT A CCP)'}
Technical Reasoning: ${reasoning}

Provide a 2-paragraph plain-language explanation:
Paragraph 1: Why this is or isn't a CCP in simple, practical terms (use simple analogies or everyday terms like cooking, cooling, filtering).
Paragraph 2: Actionable operational guidance for workers on the factory floor to ensure compliance with quality & safety standards.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      return res.json({ explanation: response.text });
    } catch (err: any) {
      console.warn('AI explain-ccp call failed. Serving fallback guidance:', err.message || err);
      const explanation = generateFallbackCCPExplanation(stepName, hazardDescription, isCCP, reasoning);
      return res.json({ explanation });
    }
  });

  // Vite middleware for dev or static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
