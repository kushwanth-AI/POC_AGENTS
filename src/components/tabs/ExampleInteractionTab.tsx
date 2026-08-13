'use client';

import { useState, useEffect } from 'react';
import { ProjectData } from '@/data/projects';
import { User, Bot, CheckCircle2, Loader2, Play } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function ExampleInteractionTab({ project }: Props) {
  const [showChat, setShowChat] = useState(false);
  const [showExecution, setShowExecution] = useState(false);
  const [executionStep, setExecutionStep] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setShowChat(false);
    setShowExecution(false);
    setExecutionStep(-1);
    setIsAnimating(false);
  }, [project.key]);

  const runDemo = () => {
    setShowChat(false);
    setShowExecution(false);
    setExecutionStep(-1);
    setIsAnimating(true);
    setTimeout(() => setShowChat(true), 300);
    setTimeout(() => setShowExecution(true), 800);
  };

  useEffect(() => {
    if (!showExecution || !isAnimating) return;
    if (executionStep >= project.executionDemo.length - 1) {
      setIsAnimating(false);
      return;
    }
    const timer = setTimeout(() => {
      setExecutionStep((prev) => prev + 1);
    }, 600);
    return () => clearTimeout(timer);
  }, [showExecution, executionStep, isAnimating, project.executionDemo.length]);

  useEffect(() => {
    if (showExecution && executionStep === -1) {
      setExecutionStep(0);
    }
  }, [showExecution, executionStep]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">Interactive Demo</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">See how the agent processes a request end-to-end.</p>
        </div>
        <button
          onClick={runDemo}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-medium hover:bg-cyan-500/20 transition-colors self-start sm:self-auto"
        >
          <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Run Interaction
        </button>
      </div>

      {/* Chat Interface */}
      <div className="glass-card overflow-hidden">
        <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-[#2a3555] bg-[#111827]/50">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Agent Conversation</span>
            <span className="text-[10px] sm:text-xs text-slate-600 hidden sm:inline">— {project.name}</span>
          </div>
        </div>

        <div className="p-3 sm:p-4 min-h-[150px] sm:min-h-[200px] space-y-3 sm:space-y-4">
          {!showChat && (
            <div className="flex items-center justify-center h-24 sm:h-32 text-xs sm:text-sm text-slate-600">
              Click &ldquo;Run Interaction&rdquo; to start
            </div>
          )}

          {showChat && project.chatDemo.map((msg, i) => (
            <div key={i} className={`flex gap-2 sm:gap-3 ${i > 0 && executionStep < project.executionDemo.length - 1 ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}>
              <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-blue-500/20' : 'bg-cyan-500/20'
              }`}>
                {msg.role === 'user' ? (
                  <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400" />
                ) : (
                  <Bot className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400" />
                )}
              </div>
              <div className={`flex-1 p-2.5 sm:p-3 rounded-lg ${
                msg.role === 'user' ? 'bg-blue-500/5 border border-blue-500/20' : 'bg-cyan-500/5 border border-cyan-500/20'
              }`}>
                <div className="text-[10px] sm:text-xs text-slate-500 mb-0.5 sm:mb-1">{msg.role === 'user' ? 'You' : 'AI Agent'}</div>
                <div className="text-xs sm:text-sm text-slate-300 whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Trace */}
      {showExecution && (
        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-xs sm:text-sm font-medium text-white">Agent Execution Trace</h4>
          </div>
          <div className="space-y-1.5 sm:space-y-2">
            {project.executionDemo.map((step, i) => {
              const isComplete = i <= executionStep;
              const isCurrent = i === executionStep && isAnimating;

              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-all ${
                    isComplete ? 'opacity-100' : 'opacity-30'
                  } ${isCurrent ? 'bg-cyan-500/5' : ''}`}
                >
                  {isComplete ? (
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 shrink-0" />
                  ) : isCurrent ? (
                    <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 animate-spin shrink-0" />
                  ) : (
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-slate-600 shrink-0" />
                  )}
                  <span className={`text-xs sm:text-sm ${isComplete ? 'text-slate-300' : 'text-slate-600'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
