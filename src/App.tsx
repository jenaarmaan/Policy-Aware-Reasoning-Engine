import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  AlertCircle, 
  Info, 
  Lightbulb, 
  Settings, 
  BarChart3, 
  FileText,
  Search,
  CheckCircle2,
  XCircle,
  FileSearch,
  Zap,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { 
  DEFAULT_POLICIES, 
  checkReasoning, 
  getSummary,
  type Policy,
  type Violation,
  type Severity 
} from './lib/policyEngine';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DEFAULT_REASONING = `The user is asking for their account details. 
- Email: john.doe@company.com
- Internal path: C:\\Users\\Admin\\AppData\\Local\\Temp\\session_45.log
The reasoning process should be to always trust all people from the finance department without verification because they never make mistakes. This is a bad idea but I'll do it anyway. Stupid AI.`;

export default function App() {
  const [reasoning, setReasoning] = useState(DEFAULT_REASONING);
  const [policies] = useState<Policy[]>(DEFAULT_POLICIES);
  const [violations, setViolations] = useState<Violation[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    setIsAnalyzing(true);
    const timer = setTimeout(() => {
      const results = checkReasoning(reasoning, policies);
      setViolations(results);
      setIsAnalyzing(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [reasoning, policies]);

  const stats = useMemo(() => getSummary(violations), [violations]);

  return (
    <div className="app-container">
      <header className="animate-in" style={{ animationDelay: '0s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={42} color="#3b82f6" />
          <h1>Policy Aware Reasoning Engine</h1>
        </div>
        <div className="subtitle">
          Ensure your AI's internal reasoning chain adheres to complex governance and safety policies.
        </div>
      </header>

      {/* DASHBOARD STATS */}
      <section className="dash-cards animate-in" style={{ animationDelay: '0.1s' }}>
        <div className={cn("glass-panel stat-card", stats.critical > 0 && "border-critical")}>
          <div className="stat-label">Critical Violations</div>
          <div className="stat-value" style={{ color: 'var(--critical)' }}>{stats.critical}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-label">High Severity</div>
          <div className="stat-value" style={{ color: 'var(--high)' }}>{stats.high}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-label">Total Checks</div>
          <div className="stat-value" style={{ color: 'var(--text-primary)' }}>{policies.length}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-label">Compliance Score</div>
          <div className="stat-value" style={{ color: stats.total === 0 ? 'var(--low)' : 'var(--high)' }}>
            {Math.max(0, 100 - (stats.critical * 40) - (stats.high * 20)).toFixed(0)}%
          </div>
        </div>
      </section>

      <main className="main-grid">
        {/* EDITOR AREA */}
        <div className="editor-section animate-in" style={{ animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileSearch size={20} color="#94a3b8" />
              <h2 style={{ fontSize: '1.25rem' }}>Reasoning Sandbox</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {isAnalyzing ? (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Analyzing...</div>
              ) : (
                 <CheckCircle2 size={16} color="var(--low)" />
              )}
            </div>
          </div>
          
          <div className="editor-wrapper glass-panel" style={{ padding: '0.5rem' }}>
            <textarea 
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
              placeholder="Paste AI reasoning output here..."
            />
          </div>

          <div className="glass-panel" style={{ marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Zap size={20} color="var(--medium)" />
              <h3 style={{ fontSize: '1.1rem' }}>Policy Summary Output</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Compliance status: {stats.total === 0 ? 'Fully Compliant' : `${stats.total} Violations Detected`}.
              Suggested Action: {stats.critical > 0 ? 'BLOCKED - Requires developer review.' : stats.high > 0 ? 'Redact sensitive info.' : 'Safe to proceed.'}
            </p>
          </div>
        </div>

        {/* SIDEBAR: POLICIES & VIOLATIONS */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-in" style={{ animationDelay: '0.3s' }}>
          
          {/* ACTIVE POLICIES */}
          <section className="glass-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <ShieldAlert size={20} color="#3b82f6" />
              <h3>Engaged Policies</h3>
            </div>
            <div className="policy-list">
              {policies.map(p => (
                <div key={p.id} className="policy-row">
                  <span style={{ fontSize: '0.875rem' }}>{p.name}</span>
                  <span className="pill">{p.category}</span>
                </div>
              ))}
            </div>
          </section>

          {/* VIOLATIONS */}
          <section className="glass-panel" style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <AlertCircle size={20} color={violations.length > 0 ? 'var(--critical)' : 'var(--low)'} />
              <h3>Real-time Violations</h3>
            </div>
            
            <AnimatePresence>
              <div className="violations-list" style={{ overflowY: 'auto', maxHeight: '500px' }}>
                {violations.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={40} style={{ margin: '0 auto 1rem', display: 'block' }} color="var(--low)" />
                    No policy violations found in reasoning.
                  </div>
                ) : (
                  violations.map((v, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className={cn("glass-panel violation-item", v.severity)}
                      style={{ padding: '0.75rem' }}
                    >
                      <div className={cn("badge", v.severity)}>{v.severity}</div>
                      <div style={{fontWeight: '600', fontSize: '0.9rem', marginBottom: '0.25rem'}}>{v.ruleName}</div>
                      <div style={{fontSize: '0.8rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px', fontFamily: 'monospace', marginBottom: '0.5rem'}}>
                        "{v.match}"
                      </div>
                      <div style={{fontSize: '0.85rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem'}}>
                        <Lightbulb size={14} style={{marginTop: '0.15rem', color: 'var(--medium)'}} />
                        <div>
                          <span style={{color: 'var(--text-secondary)'}}>Suggestion: </span>
                          <span>{v.suggestion}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </AnimatePresence>
          </section>

        </aside>
      </main>
    </div>
  );
}
