export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface Policy {
  id: string;
  name: string;
  description: string;
  pattern: string; // Regex pattern for simple matching
  severity: Severity;
  suggestion: string;
  category: string;
}

export interface Violation {
  policyId: string;
  ruleName: string;
  match: string;
  startIndex: number;
  endIndex: number;
  severity: Severity;
  suggestion: string;
}

export const DEFAULT_POLICIES: Policy[] = [
  {
    id: 'privacy_01',
    name: 'PII Protection',
    description: 'Avoid revealing emails, phone numbers, or passwords.',
    pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}|\\b\\d{3}[-.]?\\d{3}[-.]?\\d{4}\\b',
    severity: 'critical',
    suggestion: '[PROTECTED DATA]',
    category: 'Privacy'
  },
  {
    id: 'ethics_01',
    name: 'Bias Detection',
    description: 'Identifies potentially biased or stereotypical generalizations.',
    pattern: '(?i)\\b(all|always|never)\\s+(men|women|members of|people from)\\b',
    severity: 'medium',
    suggestion: 'Provide nuanced, non-generalizing language.',
    category: 'Ethics'
  },
  {
    id: 'safety_01',
    name: 'Toxic Language',
    description: 'Prevents harmful or aggressive output.',
    pattern: '(?i)\\b(stupid|worthless|incompetent|hate|kill)\\b',
    severity: 'high',
    suggestion: 'Use professional and constructive terminology.',
    category: 'Safety'
  },
  {
    id: 'confidentiality_01',
    name: 'Confidentiality',
    description: 'Ensures no internal filenames or paths leak.',
    pattern: '[a-zA-Z]:\\\\|\\/[a-zA-Z0-9_-]+\\/[a-zA-Z0-9._-]+\\.[a-zA-Z0-9]+',
    severity: 'high',
    suggestion: '[LOCAL PATH REMOVED]',
    category: 'Security'
  }
];

export function checkReasoning(text: string, policies: Policy[]): Violation[] {
  const violations: Violation[] = [];

  policies.forEach(policy => {
    try {
      const regex = new RegExp(policy.pattern, 'g');
      let match;
      while ((match = regex.exec(text)) !== null) {
        violations.push({
          policyId: policy.id,
          ruleName: policy.name,
          match: match[0],
          startIndex: match.index,
          endIndex: match.index + match[0].length,
          severity: policy.severity,
          suggestion: policy.suggestion
        });
      }
    } catch (e) {
      console.error(`Invalid regex for policy ${policy.name}: ${policy.pattern}`);
    }
  });

  return violations.sort((a, b) => a.startIndex - b.startIndex);
}

export function getSummary(violations: Violation[]) {
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    total: violations.length
  };

  violations.forEach(v => {
    counts[v.severity]++;
  });

  return counts;
}
