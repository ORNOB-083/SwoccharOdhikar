'use client';

import { useState } from 'react';
import { pick } from '@/data/pages';

export default function Quiz({ data, locale }) {
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const questions = data.questions;
  const score = submitted
    ? questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0)
    : 0;

  const choose = (qi, oi) => {
    if (submitted) return;
    setAnswers((a) => {
      const next = [...a];
      next[qi] = oi;
      return next;
    });
  };

  const allAnswered = answers.length === questions.length && answers.every((a) => a !== undefined);

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6" aria-labelledby="quiz-title">
      <h2 id="quiz-title" className="text-xl font-bold">{pick(data.title, locale)}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{pick(data.subtitle, locale)}</p>

      <div className="mt-6 space-y-6">
        {questions.map((q, qi) => (
          <fieldset key={qi} className="rounded-xl border border-border p-4">
            <legend className="px-1 text-sm font-semibold">{pick(q.q, locale)}</legend>
            <div className="mt-3 space-y-2">
              {pick(q.options, locale).map((opt, oi) => {
                const selected = answers[qi] === oi;
                const isCorrect = submitted && q.answer === oi;
                const isWrongPick = submitted && selected && q.answer !== oi;
                return (
                  <label
                    key={oi}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-all duration-200 ${
                      isCorrect
                        ? 'border-primary bg-primary/10 font-medium'
                        : isWrongPick
                          ? 'border-danger bg-danger/10'
                          : selected
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${qi}`}
                      checked={selected}
                      onChange={() => choose(qi, oi)}
                      className="accent-primary"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
            {submitted && answers[qi] !== q.answer && (
              <p className="mt-2 text-xs font-medium text-danger">{pick(data.wrong, locale)}</p>
            )}
            {submitted && answers[qi] === q.answer && (
              <p className="mt-2 text-xs font-medium text-primary">{pick(data.correct, locale)}</p>
            )}
          </fieldset>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {/* role="status" stays mounted so the result is announced */}
        <p role="status" className={submitted ? 'text-lg font-bold' : 'sr-only'}>
          {submitted
            ? `${pick(data.score, locale)}: ${score} ${pick(data.outOf, locale)} ${questions.length}`
            : ''}
        </p>
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => setSubmitted(true)}
            className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-primary via-[#8b6df0] to-accent px-6 text-sm font-semibold text-primary-foreground shadow-md transition-all duration-300 hover:scale-[1.04] hover:shadow-lg active:scale-95 disabled:pointer-events-none disabled:opacity-50"
          >
            {pick(data.submit, locale)}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setAnswers([]);
                setSubmitted(false);
              }}
              className="inline-flex h-10 items-center justify-center rounded-full border-2 border-primary px-5 text-sm font-semibold text-primary transition-all duration-300 hover:scale-[1.04] hover:bg-primary/10 active:scale-95"
            >
              {pick(data.retry, locale)}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
