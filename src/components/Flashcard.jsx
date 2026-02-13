import { useState } from 'react';
import katex from 'katex';

function renderLatex(latex) {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode: true,
      trust: true,
    });
  } catch {
    return latex;
  }
}

const CHAPTER_NAMES = {
  1: 'Introduction',
  2: 'Supervised Learning',
  3: 'Shallow Neural Networks',
  4: 'Deep Neural Networks',
  5: 'Loss Functions',
  6: 'Fitting Models',
  7: 'Gradients & Initialization',
  8: 'Measuring Performance',
  9: 'Regularization',
  10: 'Convolutional Networks',
  11: 'Residual Networks',
  12: 'Transformers',
  13: 'Graph Neural Networks',
  14: 'Unsupervised Learning',
  15: 'GANs',
  16: 'Normalizing Flows',
  17: 'Variational Autoencoders',
  18: 'Diffusion Models',
  19: 'Reinforcement Learning',
  20: 'Why Does DL Work?',
  21: 'Ethics',
};

export default function Flashcard({ card, flipped, onFlip }) {
  if (!card) return null;

  const chapterLabel = `Ch.${card.chapter}${CHAPTER_NAMES[card.chapter] ? ' - ' + CHAPTER_NAMES[card.chapter] : ''}`;

  return (
    <div className="card-container">
      <div className="flashcard-wrapper" onClick={onFlip}>
        <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="flashcard-face flashcard-front">
            <div className="card-badge">
              <span className="card-chapter">{chapterLabel}</span>
              <span className={`card-difficulty ${card.difficulty}`}>{card.difficulty}</span>
            </div>
            <div className="card-side-label">Question</div>
            <div className="card-question">
              {card.question}
              {card.equation && (
                <div
                  className="card-equation"
                  dangerouslySetInnerHTML={{ __html: renderLatex(card.equation) }}
                />
              )}
              {card.figure && <div className="card-figure-ref">{card.figure}</div>}
            </div>
            <div className="card-footer">
              <div className="card-tags">
                {card.tags.slice(0, 3).map((tag, i) => (
                  <span key={i} className="card-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
          {/* Back */}
          <div className="flashcard-face flashcard-back">
            <div className="card-badge">
              <span className="card-chapter">{chapterLabel}</span>
              <span className={`card-difficulty ${card.difficulty}`}>{card.difficulty}</span>
            </div>
            <div className="card-side-label">Answer</div>
            <div className="card-answer">
              {card.answer}
              {card.equation && (
                <div
                  className="card-equation"
                  dangerouslySetInnerHTML={{ __html: renderLatex(card.equation) }}
                />
              )}
              {card.figure && <div className="card-figure-ref">{card.figure}</div>}
            </div>
            <div className="card-footer">
              <span className="card-section">Section {card.section}</span>
              <div className="card-tags">
                {card.tags.slice(0, 3).map((tag, i) => (
                  <span key={i} className="card-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        {!flipped && <div className="flip-hint">Click to reveal answer</div>}
      </div>
    </div>
  );
}
