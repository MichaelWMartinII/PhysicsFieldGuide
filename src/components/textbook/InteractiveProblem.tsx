'use client';

import { useState, useRef, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { AutoMath } from './AutoMath';
import { askTutor, TUTOR_OFFLINE, type TutorMessage as Message } from '@/lib/tutor';


/** The words of a rendered passage, with each formula as its LaTeX source. */
function readText(element: HTMLElement | null) {
  if (!element) return '';
  const copy = element.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('.katex').forEach((formula) => {
    formula.replaceWith(formula.querySelector('annotation')?.textContent ?? formula.textContent ?? '');
  });
  return (copy.textContent ?? '').trim();
}

const DIFF_LABEL: Record<string, string> = {
  easy: 'Straightforward',
  medium: 'Intermediate',
  hard: 'Challenging',
  grad: 'Graduate level',
};

interface Props {
  n: number;
  difficulty?: 'easy' | 'medium' | 'hard' | 'grad';
  answer: number;
  tolerance?: number;
  unit: string;
  hints: string[];
  solution: React.ReactNode;
  children: React.ReactNode;
  problemText: string;
  /** What the answer box wants. Needed when the exercise has several parts. */
  ask?: string;
}

export function InteractiveProblem({
  n, difficulty = 'medium', answer, tolerance = 0.03,
  unit, hints, solution, children, problemText, ask,
}: Props) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong' | 'revealed'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [hintIdx, setHintIdx] = useState(-1);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const solutionRef = useRef<HTMLDivElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  /** null when the box holds no number. */
  function isRight() {
    const val = parseFloat(input);
    return isNaN(val) ? null : Math.abs((val - answer) / answer) <= tolerance;
  }

  function check() {
    const right = isRight();
    if (right === null) return;
    setAttempts((a) => a + 1);
    if (right) {
      setStatus('correct');
      setSolutionOpen(true);
    } else {
      setStatus('wrong');
      if (attempts >= 2 && hintIdx < hints.length - 1) {
        setHintIdx((i) => i + 1);
      }
    }
  }

  async function sendChat(msg?: string) {
    const text = (msg ?? chatInput).trim();
    if (!text || chatLoading) return;
    setChatInput('');
    const userMsg: Message = { role: 'user', content: text };
    setChatMessages((p) => [...p, userMsg]);
    setChatLoading(true);
    setChatMessages((p) => [...p, { role: 'assistant', content: '' }]);
    const show = (content: string) =>
      setChatMessages((p) => [...p.slice(0, -1), { role: 'assistant', content }]);

    try {
      await askTutor(
        {
          problem: ask ? `${problemText}\nThe answer box asks for: ${ask}` : problemText,
          attempt: input || null,
          unit,
          reference: {
            answer: `${answer} ${unit}`.trim(),
            correct: isRight(),
            hints,
            solution: readText(solutionRef.current),
            solutionShown: solutionOpen,
          },
          messages: [...chatMessages, userMsg],
        },
        show,
      );
    } catch {
      show(TUTOR_OFFLINE);
    } finally {
      setChatLoading(false);
    }
  }

  function toggleChat() {
    // The tutor reads the solution off the page, so it has to be there before the first message goes.
    flushSync(() => setChatOpen((open) => !open));
    if (!chatMessages.length) sendChat('I need help with this problem. Can you give me a starting point?');
  }

  return (
    <div className="tb-problem">
      {/* Problem text */}
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <span className="tb-problem-num">{n}.</span>
        <div style={{ flex: 1 }}>
          <AutoMath>{children}</AutoMath>
          {status === 'correct' && (
            <span style={{ marginLeft: '0.5rem', fontSize: '0.9rem', color: 'var(--ex-accent)', fontFamily: 'var(--sans)' }}>
              — correct ({attempts === 1 ? '1 attempt' : `${attempts} attempts`})
            </span>
          )}
        </div>
      </div>

      {ask && (
        <p style={{ margin: '0.65rem 0 0', fontSize: '0.99rem', fontFamily: 'var(--sans)', color: 'var(--text-strong)' }}>
          <strong>Enter:</strong> <AutoMath>{ask}</AutoMath>
        </p>
      )}

      {/* Answer row */}
      {status !== 'correct' && status !== 'revealed' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.65rem', fontFamily: 'var(--sans)' }}>
          <input
            type="number"
            step="any"
            aria-label={ask ? `Answer: ${ask}` : `Answer to exercise ${n}`}
            value={input}
            onChange={(e) => { setInput(e.target.value); setStatus('idle'); }}
            onKeyDown={(e) => e.key === 'Enter' && check()}
            placeholder={Math.abs(answer) >= 1e5 || Math.abs(answer) < 1e-2 ? 'like 3.0e8' : 'Answer'}
            style={{
              width: '8rem',
              fontSize: '0.98rem',
              padding: '0.3rem 0.6rem',
              background: 'var(--surface2)',
              border: `1px solid ${status === 'wrong' ? '#7a4040' : 'var(--border2)'}`,
              borderRadius: '4px',
              color: 'var(--text)',
              outline: 'none',
            }}
          />
          <span style={{ fontSize: '0.95rem', color: 'var(--muted)' }}>{unit}</span>
          <button
            onClick={check}
            disabled={!input}
            style={{
              fontSize: '0.87rem',
              fontWeight: 600,
              padding: '0.3rem 0.8rem',
              background: 'var(--surface3)',
              color: 'var(--text)',
              border: '1px solid var(--border2)',
              borderRadius: '4px',
              cursor: input ? 'pointer' : 'not-allowed',
              opacity: input ? 1 : 0.4,
            }}
          >
            Check
          </button>
        </div>
      )}

      {/* Feedback */}
      {status === 'wrong' && (
        <div style={{ marginTop: '0.4rem', fontSize: '0.92rem', color: '#a06060', fontFamily: 'var(--sans)', fontStyle: 'italic' }}>
          {parseFloat(input) > answer ? 'Too large — try a smaller value.' : 'Too small — try a larger value.'}
          {attempts > 1 && <span style={{ marginLeft: '0.4rem', color: 'var(--muted)' }}>({attempts} attempts)</span>}
        </div>
      )}

      {/* Hint */}
      {hintIdx >= 0 && (
        <div style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: 'var(--muted)', fontStyle: 'italic', paddingLeft: '0.75rem', borderLeft: '2px solid var(--border2)', fontFamily: 'var(--sans)' }}>
          <span style={{ fontStyle: 'normal', fontWeight: 600, color: 'var(--def-accent)', marginRight: '0.35rem' }}>Hint:</span>
          <AutoMath>{hints[hintIdx]}</AutoMath>
        </div>
      )}

      {/* Action links */}
      <div style={{ marginTop: '0.6rem', display: 'flex', gap: '1.25rem', fontFamily: 'var(--sans)', fontSize: '0.84rem' }}>
        {hintIdx < hints.length - 1 && status !== 'correct' && (
          <button
            onClick={() => setHintIdx((i) => Math.min(i + 1, hints.length - 1))}
            style={{ color: 'var(--def-accent)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline', textUnderlineOffset: '2px' }}
          >
            {hintIdx < 0 ? 'Get hint' : 'Next hint'}
          </button>
        )}
        <button
          onClick={toggleChat}
          style={{ color: chatOpen ? 'var(--ex-accent)' : 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline', textUnderlineOffset: '2px' }}
        >
          {chatOpen ? 'Close AI tutor' : 'Ask AI tutor'}
        </button>
        {!solutionOpen && (
          <button
            onClick={() => { setSolutionOpen(true); setStatus('revealed'); }}
            style={{ color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'underline', textUnderlineOffset: '2px' }}
          >
            Solution
          </button>
        )}
        <span style={{ color: 'var(--muted)' }}>{DIFF_LABEL[difficulty]}</span>
      </div>

      {/* Solution */}
      {(solutionOpen || chatOpen) && (
        <div ref={solutionRef} className="tb-solution" hidden={!solutionOpen}><AutoMath>{solution}</AutoMath></div>
      )}

      {/* AI chat */}
      {chatOpen && (
        <div style={{ marginTop: '0.75rem', border: '1px solid var(--border2)', borderRadius: '4px', overflow: 'hidden', fontFamily: 'var(--sans)' }}>
          <div style={{ padding: '0.4rem 0.75rem', background: 'var(--surface2)', borderBottom: '1px solid var(--border)', fontSize: '0.84rem', fontWeight: 700, color: 'var(--muted)' }}>
            AI Tutor — Exercise {n}
          </div>
          <div style={{ padding: '0.75rem', maxHeight: '200px', overflowY: 'auto', fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {chatMessages.map((m, i) => (
              <div key={i}>
                <span style={{ fontWeight: 600, display: 'block', marginBottom: '0.15rem', color: m.role === 'user' ? 'var(--def-accent)' : 'var(--ex-accent)' }}>
                  {m.role === 'user' ? 'You' : 'Tutor'}
                </span>
                <div style={{ color: 'var(--text)', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{m.content}</div>
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem', borderTop: '1px solid var(--border)' }}>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendChat()}
              placeholder="Ask a follow-up…"
              style={{ flex: 1, fontSize: '0.92rem', padding: '0.3rem 0.6rem', background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '3px', color: 'var(--text)', outline: 'none' }}
            />
            <button
              onClick={() => sendChat()}
              disabled={chatLoading || !chatInput.trim()}
              style={{ fontSize: '0.92rem', padding: '0.3rem 0.7rem', background: 'var(--surface3)', color: 'var(--text)', border: '1px solid var(--border2)', borderRadius: '3px', cursor: 'pointer', opacity: chatLoading || !chatInput.trim() ? 0.4 : 1 }}
            >
              {chatLoading ? '…' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
