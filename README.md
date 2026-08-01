# 🛡️ SafetyLogic Food Compliance Engine
> **Enterprise HACCP & FSMS Compliance System for FSSAI & Codex Alimentarius Standards**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![Gemini API](https://img.shields.io/badge/Gemini_AI-8E75B2?style=flat-square&logo=google-gemini&logoColor=white)](https://ai.google.dev/)
[![jsPDF](https://img.shields.io/badge/jsPDF-Red?style=flat-square&logo=adobe-acrobat-reader&logoColor=white)](https://github.com/parallax/jsPDF)

---

## 📋 Overview

**SafetyLogic Food Compliance Engine** is a web-based, interactive Food Safety Management System (FSMS) builder. Designed for Food Business Operators (FBOs), Quality Assurance (QA) Managers, and Food Safety Auditors, it streamlines the preparation of **Codex CXC 1-1969** and **FSSAI Schedule 4** compliant Hazard Analysis Critical Control Point (HACCP) plans.

The platform combines pre-loaded industry knowledge bases, AI-powered hazard identification, Codex 4-Question Decision Tree logic, and instant landscape PDF export for regulatory submission.

---

## 🗺️ Visual System Workflow

```
               ┌─────────────────────────────────────────┐
               │    1. Select Food Category / Product    │
               │  (Dairy, Bakery, Meat, Spices, Fruits)  │
               └────────────────────┬────────────────────┘
                                    │
                                    ▼
               ┌─────────────────────────────────────────┐
               │ 2. Visual Process Flowchart & Steps Map │
               │   Add, re-order, or customize steps     │
               └────────────────────┬────────────────────┘
                                    │
                                    ▼
               ┌─────────────────────────────────────────┐
               │   3. Hazard Analysis (Bio / Chem / Phy) │
               │   AI-assisted or offline rule generator │
               └────────────────────┬────────────────────┘
                                    │
                                    ▼
               ┌─────────────────────────────────────────┐
               │ 4. Codex Decision Tree Matrix (Q1 - Q4) │
               │ Determines CCP vs Control Point (PRP)   │
               └────────────────────┬────────────────────┘
                                    │
                                    ▼
               ┌─────────────────────────────────────────┐
               │   5. CCP Master Control Plan Builder    │
               │ Critical Limits, Monitoring, Actions    │
               └────────────────────┬────────────────────┘
                                    │
                                    ▼
               ┌─────────────────────────────────────────┐
               │  6. Regulatory Matrix & PDF Export      │
               │   Audit-ready PDF with Signature Blocks │
               └─────────────────────────────────────────┘
```

---

## ⚙️ How the Application Works

### 1. Pre-configured Sector Knowledge Bases
- Select from specialized food categories including **Dairy Processing**, **Industrial Bakery**, **Meat & Poultry**, **Spices & Milling**, **Fruits & Vegetables**, and **Beverages**.
- Pre-loads standard industry process flows (e.g., Raw Milk Receiving → Pasteurization → Chilling → Packaging) along with verified baseline hazards, severity/likelihood ratings, and regulatory citations.

### 2. Interactive Process Flow & CCP Mapping
- Visually inspect the end-to-end processing sequence.
- Dynamically add custom process steps, adjust sequence order, or remove steps.
- Real-time **CCP Badging** highlights critical control points directly on the process map.

### 3. Hazard Identification Engine
- For each step, evaluate **Biological** (e.g., *Listeria monocytogenes*, *Salmonella*), **Chemical** (e.g., sanitizer carryover, mycotoxins), and **Physical** (e.g., metal shavings, glass fragments) hazards.
- **Hybrid AI Engine**: Integrates Google Gemini API (`gemini-2.5-flash`) for intelligent hazard suggestions and plain-language CCP explanations, backed by an **offline fallback generator** to ensure zero downtime during API quota limits.

### 4. Codex CXC 1-1969 Decision Tree
Includes interactive decision logic according to the 4 Codex questions:
- **Q1**: Do preventive control measures exist for this hazard?
- **Q2**: Is the step specifically designed to eliminate or reduce the hazard to an acceptable level?
- **Q3**: Could contamination occur or increase to unacceptable levels?
- **Q4**: Will a subsequent step eliminate or reduce the hazard to an acceptable level?

Automatically classifies the item as either a **Critical Control Point (CCP)** or a **Prerequisite Program (PRP / Control Point)**.

### 5. Master Control Plan Configuration
For each identified CCP, configure required operational controls:
- **Critical Limits** (e.g., Pasteurization: ≥72°C for 15 seconds)
- **Monitoring Procedures** (*What*, *Frequency*, and *Responsible Personnel*)
- **Corrective Actions** (e.g., Auto-divert valve trigger, product quarantine)
- **Verification Procedures** (e.g., Daily probe calibration, weekly QA review)
- **Record References** (e.g., Pasteurizer Log Form QA-DY-04)

### 6. Regulatory Reference & Audit PDF Generator
- Tracks regulatory parameter limits against **FSSAI Food Safety Standards** and **Codex Guidelines**.
- Generates a formatted, multi-page landscape **HACCP Audit PDF Report** with sanitized character encoding, complete table formatting, and official signature blocks for auditor sign-off.

---

## 🎯 Primary Use Cases

| Target User | Application Use Case |
| :--- | :--- |
| **Food Business Operators (FBOs)** | Draft, update, and maintain audit-ready HACCP plans required for FSSAI licensing and regulatory renewal. |
| **Plant Quality Assurance (QA) Managers** | Establish standardized monitoring logs, critical limits, and floor-level corrective action SOPs for operators. |
| **Food Safety Auditors & Consultants** | Rapidly generate HACCP framework templates during facility compliance audits and GAP analysis. |
| **New Product Development (NPD) Teams** | Perform pre-launch hazard risk assessments when introducing new process lines or food formulations. |
| **Food Science Educators & Students** | Interactive learning tool for mastering Codex decision trees and HACCP plan creation. |

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend / API**: Node.js, Express, Google GenAI SDK (`@google/genai`)
- **Document Rendering**: jsPDF, jspdf-autotable
- **Build System**: Vite (client), esbuild (server)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/safetylogic-haccp-engine.git
   cd safetylogic-haccp-engine
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 📁 Project Structure

```
.
├── server.ts                    # Express backend with Gemini API proxy & offline fallback
├── src/
│   ├── components/              # UI components
│   │   ├── Header.tsx           # Main application header & category selector
│   │   ├── PlantDetailsCard.tsx # FBO facility & plant metadata editor
│   │   ├── ProcessFlowDiagram.tsx # Interactive process flow diagram & map
│   │   ├── HazardAnalysisTable.tsx # Hazard identification & risk assessment
│   │   ├── CCPMasterPlan.tsx    # CCP control plan builder
│   │   ├── CCPDecisionTreeModal.tsx # Codex Q1-Q4 decision tree interface
│   │   ├── AIHazardModal.tsx    # AI hazard suggestion wizard
│   │   ├── RegulatoryMatrix.tsx # FSSAI regulatory compliance table
│   │   └── ReportViewModal.tsx  # In-app visual report viewer
│   ├── data/
│   │   └── knowledgeBase.ts     # Default HACCP templates per food category
│   ├── types/
│   │   └── haccp.ts             # TypeScript interfaces for HACCP schema
│   └── utils/
│       ├── pdfGenerator.ts      # jsPDF audit report generator
│       └── fallbackHazardGenerator.ts # Rule-based fallback engine
├── metadata.json                # Applet configuration metadata
└── package.json                 # Project dependencies & build scripts
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
