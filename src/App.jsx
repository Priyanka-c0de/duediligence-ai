import React, { useState, useRef, useEffect } from 'react';
import { executeAgentReasoning } from './agent';
import { ShieldAlert, Terminal, Play, CheckCircle2, Clock, Mail, Calendar, Sparkles } from 'lucide-react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [systemLogs, setSystemLogs] = useState([]);
  const logContainerRef = useRef(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [systemLogs]);

  const addLogEntry = (type, message, metadata = null) => {
    const timestamp = new Date().toLocaleTimeString();
    setSystemLogs(prev => [...prev, { timestamp, type, message, metadata }]);
  };

  const handleAgentInvocation = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;

    const currentQuery = prompt;
    setPrompt('');
    setIsProcessing(true);

    addLogEntry('input', `Ingested context payload: "${currentQuery}"`);
    addLogEntry('sys', 'Initializing operational parameters...');

    try {
      const evaluation = await executeAgentReasoning(currentQuery);

      if (evaluation.hasAction) {
        evaluation.actions.forEach(action => {
          addLogEntry(action.name === 'modifyCalendarSchedule' ? 'action_cal' : 'action_comm', `Model route confirmed: [${action.name}] invoked.`, action.arguments);
        });
      } else {
        addLogEntry('response', evaluation.text || 'Context analyzed completely. No systemic tasks generated.');
      }
    } catch (fault) {
      addLogEntry('err', `Critical Exception Encountered: ${fault.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <header className="border-b border-slate-800 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/10 rounded-xl border border-indigo-500/30 text-indigo-400 shadow-inner">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">DueDiligence AI</h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full">Active Agent</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Autonomous Proactive Deadline Mitigation System</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-slate-stretch">
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-5">
            <h2 className="text-sm font-semibold tracking-wide text-slate-200 uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" /> Command Center
            </h2>
            <form onSubmit={handleAgentInvocation} className="flex flex-col gap-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Paste current crisis metrics (e.g., 'I have a project milestone due tomorrow at 9 AM. I am only 10% complete, and my calendar is full of meetings...')"
                className="w-full h-40 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none shadow-inner leading-relaxed"
                disabled={isProcessing}
              />
              <button
                type="submit"
                disabled={isProcessing || !prompt.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-medium text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-indigo-600/10"
              >
                {isProcessing ? <span>Processing Invariant Parameters...</span> : <span>Deploy Evaluation Sequence</span>}
              </button>
            </form>
          </div>

          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl p-6">
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">System Capabilities Matrix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-start gap-3">
                <Calendar className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">Autonomous Restructuring</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Calculates focus matrices and proposes structural timeline updates.</p>
                </div>
              </div>
              <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">Mitigation Communication</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Drafts structural alignment messaging to protect delivery metrics.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 flex flex-col">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl flex flex-col h-[520px] lg:h-full overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-300">SYSTEM_LOG_SHELL</span>
              </div>
            </div>

            <div ref={logContainerRef} className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-4 bg-slate-950/90 leading-relaxed">
              {systemLogs.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-40">
                  <Clock className="w-8 h-8 text-slate-500 mb-2 stroke-[1.5]" />
                  <p className="text-slate-400 text-xs">Awaiting task initialization string...</p>
                </div>
              )}

              {systemLogs.map((log, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-[10px] text-slate-600 select-none mt-0.5">[{log.timestamp}]</span>
                    <span className="text-slate-400 font-semibold flex-shrink-0">&gt;</span>
                    <p className="flex-1 text-slate-300">{log.message}</p>
                  </div>

                  {log.metadata && log.type === 'action_cal' && (
                    <div className="ml-6 bg-indigo-950/30 border border-indigo-900/40 rounded-xl p-3 text-slate-300 space-y-1">
                      <div className="text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Proposed Focus Block</div>
                      <div className="text-[11px] font-medium text-slate-200 mt-1">{log.metadata.eventTitle}</div>
                      <div className="text-[10px] text-slate-400 italic">"Reason: {log.metadata.urgencyReasoning}"</div>
                    </div>
                  )}

                  {log.metadata && log.type === 'action_comm' && (
                    <div className="ml-6 bg-amber-950/20 border border-amber-900/40 rounded-xl p-3 text-slate-300 space-y-1">
                      <div className="text-[11px] font-semibold text-amber-300 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Mitigation Draft</div>
                      <div className="text-[10px] text-slate-400"><span className="text-amber-200/70">To:</span> {log.metadata.recipient}</div>
                      <div className="text-[10px] bg-slate-950 border border-slate-900 p-2 rounded mt-2 whitespace-pre-line leading-relaxed font-sans">{log.metadata.proposedResolution}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}