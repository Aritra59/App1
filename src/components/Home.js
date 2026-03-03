import React, { useState } from "react";

const DEMO_QUESTIONS = [
  {
    id: 1,
    q: "Q1. 1/2 is between:",
    options: ["0 and 1", "1 and 2", "−1 and 0"],
    correct: 0,
    explanation: "1/2 = 0.5, which lies between 0 and 1 on the number line.",
  },
  {
    id: 2,
    q: "Q2. −3/4 lies between:",
    options: ["0 and 1", "−1 and 0", "1 and 2"],
    correct: 1,
    explanation: "−3/4 = −0.75, which lies between −1 and 0 on the number line.",
  },
  {
    id: 3,
    q: "Q3. Write 5/2 as a mixed number:",
    options: null,
    correctAnswers: ["2½", "2 1/2", "2.5", "2 ½"],
    explanation: "5 ÷ 2 = 2 remainder 1, so 5/2 = 2½ (or 2 1/2).",
  },
];

function Home() {
  const [selected, setSelected] = useState({ 1: null, 2: null, 3: "" });
  const [checked, setChecked] = useState({ 1: false, 2: false, 3: false });
  const [showExplanation, setShowExplanation] = useState({ 1: false, 2: false, 3: false });

  const handleSelectOption = (qId, value) => {
    setSelected((s) => ({ ...s, [qId]: value }));
    setShowExplanation((e) => ({ ...e, [qId]: false }));
  };

  const handleCheck = (q) => {
    setChecked((c) => ({ ...c, [q.id]: true }));
    setShowExplanation((e) => ({ ...e, [q.id]: true }));
  };

  const isQ3Correct = () => {
    const ans = (selected[3] || "").trim();
    const q3 = DEMO_QUESTIONS[2];
    return q3.correctAnswers.some((a) => {
      const an = ans.toLowerCase().replace(/\s/g, "");
      const cn = a.toLowerCase().replace(/\s/g, "");
      return an === cn || ans === a;
    });
  };

  const canCheck = (q) => {
    if (q.id === 3) return (selected[3] || "").trim().length > 0;
    return selected[q.id] !== null && selected[q.id] !== undefined;
  };

  const getResult = (q) => {
    if (q.id === 3) return isQ3Correct();
    return selected[q.id] === q.correct;
  };

  return (
    <div className="home">
      {/* 1. HERO */}
      <section className="hero">
        <span className="hero-badge">For Students & Parents</span>
        <h1 className="hero-title">Class 8 Maths – Chapter 1: Rational Numbers</h1>
        <p className="hero-subtitle">
          Master Rational Numbers in a simple way — step-by-step explanations, practice & parent report.
        </p>
      </section>

      {/* 2. TRUST + VALUE POINTS */}
      <section className="card card-trust">
        <ul className="trust-list">
          <li>Step-by-step explanations</li>
          <li>Practice + Tests included</li>
          <li>Parent performance report</li>
        </ul>
      </section>

      {/* 3. DEMO / PREVIEW */}
      <section className="card card-demo">
        <h2 className="section-heading">Free preview – first concept</h2>
        <p className="concept-label">
          <strong>Concept:</strong> Rational numbers on the number line
        </p>
        <p className="concept-desc">
          A rational number is any number that can be written in the form p/q, where p and q are integers and q ≠ 0. We can show rational numbers on a number line like points.
        </p>
        <div className="board-box">
          <div className="board-title">Board – Solved examples</div>
          <ol>
            <li>Plot 1/2 on the number line.</li>
            <li>Plot −3/4 on the number line.</li>
            <li>Plot 5/2 on the number line.</li>
          </ol>
        </div>
        <p className="try-label"><strong>Try 3 quick questions</strong></p>

        {DEMO_QUESTIONS.map((q) => (
          <div key={q.id} className="demo-question">
            <p className="demo-q">{q.q}</p>
            {q.options ? (
              <div className="demo-options">
                {q.options.map((opt, i) => (
                  <label
                    key={i}
                    className={`demo-option ${checked[q.id] ? (i === q.correct ? "correct" : selected[q.id] === i ? "wrong" : "") : ""}`}
                  >
                    <input
                      type="radio"
                      name={`q${q.id}`}
                      checked={selected[q.id] === i}
                      onChange={() => handleSelectOption(q.id, i)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div className="demo-input-row">
                <input
                  type="text"
                  className="input"
                  placeholder="Your answer (e.g. 2½)"
                  value={selected[3]}
                  onChange={(e) => setSelected((s) => ({ ...s, 3: e.target.value }))}
                />
              </div>
            )}
            <button
              type="button"
              className="btn btn-check"
              onClick={() => handleCheck(q)}
              disabled={!canCheck(q)}
            >
              Check Answer
            </button>
            {showExplanation[q.id] && (
              <div className={`explanation-box ${getResult(q) ? "correct" : "wrong"}`}>
                {getResult(q) ? "✓ Correct!" : "✗ Not quite."} {q.explanation}
              </div>
            )}
          </div>
        ))}
        <p className="preview-note">
          This is only a small preview. The full chapter covers all concepts of Rational Numbers with many more solved examples, practice ladders, tests and parent feedback.
        </p>
      </section>

      {/* 4. LOCK SECTION */}
      <section className="card card-lock">
        <p className="lock-text">🔒 Unlock full chapter to access all concepts, tests & parent report</p>
      </section>

      {/* 5. VALUE STACK */}
      <section className="card card-value">
        <h2 className="section-heading">You will get:</h2>
        <ul className="value-list">
          <li>9 concept-wise lessons</li>
          <li>Practice questions</li>
          <li>3 level tests</li>
          <li>Smart revision</li>
          <li>Parent report</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;
