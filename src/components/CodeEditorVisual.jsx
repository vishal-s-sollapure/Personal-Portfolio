import React, { useState, useEffect } from 'react';
import { Play, Terminal, Check } from 'lucide-react';
import { editorSnippets } from '../data/portfolioData';

const TOKEN_COLORS = {
  kw: 'text-[#D97789]',
  fn: 'text-[#C88A73]',
  str: 'text-[#E3B5A4]',
  prop: 'text-[#F5F2F6]',
  var: 'text-[#D6C7DC]',
  type: 'text-[#C88A73]',
  num: 'text-[#D97789]',
  comment: 'text-[#938A9A] italic',
  op: 'text-[#A39BA8]',
};

export default function CodeEditorVisual() {
  const [activeId, setActiveId] = useState(editorSnippets[0].id);
  const [visibleLines, setVisibleLines] = useState(editorSnippets[0].lines.length);
  const [showOutput, setShowOutput] = useState(true);

  const activeSnippet = editorSnippets.find((s) => s.id === activeId) || editorSnippets[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleLines(activeSnippet.lines.length);
      return;
    }

    setVisibleLines(1);
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= activeSnippet.lines.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [activeId, activeSnippet.lines.length]);

  const handleReplay = () => {
    setShowOutput(true);
    setVisibleLines(1);
    let current = 1;
    const total = activeSnippet.lines.length;
    const timer = setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current >= total) clearInterval(timer);
    }, 55);
  };

  return (
    <div className="rounded-2xl bg-[#171419] border border-[#2B242E] shadow-2xl shadow-black/50 overflow-hidden">
      {/* Window Header + Tabs */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[#2B242E] bg-[#120F14]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B242E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B242E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D97789]/70" />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Code examples">
          {editorSnippets.map((snippet) => {
            const isActive = snippet.id === activeId;
            return (
              <button
                key={snippet.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(snippet.id)}
                className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#171419] text-[#F5F2F6] border border-[#2B242E]'
                    : 'text-[#A39BA8] hover:text-[#F5F2F6]'
                }`}
              >
                {snippet.filename}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono text-[#A39BA8] hover:text-[#F5F2F6] hover:bg-[#2B242E]/50 transition-colors shrink-0"
          title="Run snippet"
          aria-label="Run code snippet"
        >
          <Play className="w-3 h-3 text-[#D97789]" />
          <span className="hidden sm:inline">Run</span>
        </button>
      </div>

      {/* Code Viewport */}
      <div className="p-4 sm:p-5 font-mono text-xs leading-6 overflow-x-auto min-h-[210px]">
        <div className="space-y-0.5">
          {activeSnippet.lines.map((line, index) => {
            const isShown = index < visibleLines;
            const isLastVisible = index === visibleLines - 1 && visibleLines <= activeSnippet.lines.length;
            return (
              <div
                key={`${activeId}-${index}`}
                className={`flex items-start gap-4 transition-opacity duration-150 ${
                  isShown ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="select-none w-5 text-right text-[#938A9A] text-[11px] shrink-0">
                  {index + 1}
                </span>
                <pre className="whitespace-pre font-mono text-xs m-0">
                  {line.tokens.map((tok, tIdx) => (
                    <span key={tIdx} className={TOKEN_COLORS[tok.type] || 'text-[#F5F2F6]'}>
                      {tok.text}
                    </span>
                  ))}
                  {isLastVisible && (
                    <span
                      className="inline-block w-[7px] h-[14px] ml-1 align-middle bg-[#D97789] animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                </pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* Terminal Output Strip */}
      <div className="border-t border-[#2B242E] bg-[#120F14] px-4 py-3 font-mono text-[11px]">
        <div className="flex items-center justify-between gap-2 text-[#A39BA8]">
          <div className="flex items-center gap-2 truncate">
            <Terminal className="w-3.5 h-3.5 text-[#C88A73] shrink-0" />
            <span className="text-[#D97789]">$</span>
            <span className="truncate text-[#F5F2F6]">{activeSnippet.command}</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#A39BA8] shrink-0">
            {activeSnippet.language}
          </span>
        </div>
        {showOutput && (
          <div className="mt-1.5 flex items-start gap-1.5 text-[#A39BA8]">
            <Check className="w-3.5 h-3.5 text-[#D97789] shrink-0 mt-0.5" />
            <span className="leading-relaxed">{activeSnippet.output}</span>
          </div>
        )}
      </div>
    </div>
  );
}
