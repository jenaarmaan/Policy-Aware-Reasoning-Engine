# Policy Aware Reasoning Engine

## 🛑 Pain Point: AI ignores structured policy constraints.
Policies like GDPR, safety guidelines, and company-specific "Internal No-No's" are often locked in documents, not encoded into the actual reasoning pipelines of LLMs.

## 🧠 Core Solution: Policy-Aware Validation
This engine acts as a real-time monitor for AI reasoning chains. It injects structured policies (privacy, ethics, safety) and detects violations before they leak into the final response or lead to bad decisions.

### ✨ Features:
- **Rule Injection**: Dynamic policy loading (PII, Ethics, Safety, Security).
- **Violation Detection**: High-performance regex-based scanning of reasoning chains.
- **Alternative Suggestion**: Context-aware suggestions for redacting or rephrasing policy violations.
- **Policy Summary Output**: A compliance dashboard score and suggested governance actions.

### 🚀 Tech Stack
- **Framework**: React + TypeScript + Vite
- **Styling**: Vanilla CSS (Glassmorphism / Dark UI)
- **Icons**: Lucide React
- **Animations**: Framer Motion

### 🛠️ Setup
1. `npm install`
2. `npm run dev`

### 🏗️ 2-Hour Outcome
- [x] Functional Policy Constraint Checker
- [x] Rule Injection Pipeline
- [x] Violation Detection Engine
- [x] High-End Compliance Visualization Dashboard
