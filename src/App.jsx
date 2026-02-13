import { useState, useEffect, useCallback, useMemo } from 'react';
import Flashcard from './components/Flashcard';
import { allQuestions } from './data/index';
import './App.css';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const [chapterFilter, setChapterFilter] = useState(null);
  const [difficultyFilter, setDifficultyFilter] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mode, setMode] = useState('sequential'); // sequential | random | review
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, skipped: 0 });
  const [ratings, setRatings] = useState({}); // id -> 'correct' | 'wrong'
  const [shuffledOrder, setShuffledOrder] = useState(null);

  const filtered = useMemo(() => {
    let q = allQuestions;
    if (chapterFilter !== null) {
      q = q.filter(c => c.chapter === chapterFilter);
    }
    if (difficultyFilter) {
      q = q.filter(c => c.difficulty === difficultyFilter);
    }
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      q = q.filter(c =>
        c.question.toLowerCase().includes(term) ||
        c.answer.toLowerCase().includes(term) ||
        c.tags.some(t => t.toLowerCase().includes(term))
      );
    }
    if (mode === 'review') {
      q = q.filter(c => ratings[c.id] === 'wrong');
    }
    return q;
  }, [chapterFilter, difficultyFilter, searchTerm, mode, ratings]);

  const cards = useMemo(() => {
    if (mode === 'random' && shuffledOrder) {
      return shuffledOrder.filter(c => filtered.includes(c));
    }
    return filtered;
  }, [filtered, mode, shuffledOrder]);

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
  }, [chapterFilter, difficultyFilter, searchTerm, mode]);

  useEffect(() => {
    if (mode === 'random') {
      setShuffledOrder(shuffle(allQuestions));
    }
  }, [mode]);

  const currentCard = cards[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(i => i + 1);
      setFlipped(false);
    }
  }, [currentIndex, cards.length]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setFlipped(false);
    }
  }, [currentIndex]);

  const toggleFlip = useCallback(() => {
    setFlipped(f => !f);
  }, []);

  const rateCard = useCallback((rating) => {
    if (!currentCard) return;
    const prevRating = ratings[currentCard.id];
    setRatings(r => ({ ...r, [currentCard.id]: rating }));
    setStats(s => {
      const newStats = { ...s };
      // Remove previous rating count
      if (prevRating === 'correct') newStats.correct--;
      else if (prevRating === 'wrong') newStats.wrong--;
      // Add new rating count
      if (rating === 'correct') newStats.correct++;
      else if (rating === 'wrong') newStats.wrong++;
      return newStats;
    });
    goNext();
  }, [currentCard, ratings, goNext]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT') return;
      switch (e.key) {
        case ' ':
        case 'Enter':
          e.preventDefault();
          toggleFlip();
          break;
        case 'ArrowRight':
        case 'l':
          goNext();
          break;
        case 'ArrowLeft':
        case 'h':
          goPrev();
          break;
        case '1':
          rateCard('correct');
          break;
        case '2':
          rateCard('wrong');
          break;
        case '3':
          goNext();
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleFlip, goNext, goPrev, rateCard]);

  const chapters = [...new Set(allQuestions.map(q => q.chapter))].sort((a, b) => a - b);
  const progress = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0;
  const reviewed = stats.correct + stats.wrong;

  return (
    <div>
      <header className="app-header">
        <h1>Understanding Deep Learning</h1>
        <p>Flashcard Study System &mdash; {allQuestions.length} Questions</p>
      </header>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value total">{cards.length}</span> cards
        </div>
        <div className="stat-item">
          Correct: <span className="stat-value correct">{stats.correct}</span>
        </div>
        <div className="stat-item">
          Wrong: <span className="stat-value wrong">{stats.wrong}</span>
        </div>
        <div className="stat-item">
          Score: <span className="stat-value">{reviewed > 0 ? Math.round((stats.correct / reviewed) * 100) : 0}%</span>
        </div>
      </div>

      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Search questions, answers, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="mode-toggle">
        <button className={`mode-btn ${mode === 'sequential' ? 'active' : ''}`} onClick={() => setMode('sequential')}>
          Sequential
        </button>
        <button className={`mode-btn ${mode === 'random' ? 'active' : ''}`} onClick={() => setMode('random')}>
          Random
        </button>
        <button className={`mode-btn ${mode === 'review' ? 'active' : ''}`} onClick={() => setMode('review')}>
          Review Wrong ({Object.values(ratings).filter(r => r === 'wrong').length})
        </button>
      </div>

      <div className="controls">
        <div className="filter-group">
          <span className="filter-label">Chapter:</span>
          <button
            className={`filter-btn ${chapterFilter === null ? 'active' : ''}`}
            onClick={() => setChapterFilter(null)}
          >
            All
          </button>
          {chapters.map(ch => (
            <button
              key={ch}
              className={`filter-btn ${chapterFilter === ch ? 'active' : ''}`}
              onClick={() => setChapterFilter(ch)}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>

      <div className="controls">
        <div className="filter-group">
          <span className="filter-label">Difficulty:</span>
          <button
            className={`filter-btn ${!difficultyFilter ? 'active' : ''}`}
            onClick={() => setDifficultyFilter(null)}
          >
            All
          </button>
          {['easy', 'medium', 'hard'].map(d => (
            <button
              key={d}
              className={`filter-btn ${difficultyFilter === d ? 'active' : ''}`}
              onClick={() => setDifficultyFilter(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {currentCard ? (
        <Flashcard card={currentCard} flipped={flipped} onFlip={toggleFlip} />
      ) : (
        <div className="card-container">
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
            {mode === 'review'
              ? 'No wrong answers to review. Great job!'
              : 'No cards match your filters.'}
          </div>
        </div>
      )}

      {currentCard && flipped && (
        <div className="rating-buttons">
          <button className="rate-btn correct" onClick={() => rateCard('correct')}>
            Got It
          </button>
          <button className="rate-btn wrong" onClick={() => rateCard('wrong')}>
            Missed It
          </button>
          <button className="rate-btn skip" onClick={goNext}>
            Skip
          </button>
        </div>
      )}

      <div className="navigation">
        <button className="nav-btn" onClick={goPrev} disabled={currentIndex === 0}>
          Previous
        </button>
        <span className="nav-counter">
          {cards.length > 0 ? `${currentIndex + 1} / ${cards.length}` : '0 / 0'}
        </span>
        <button className="nav-btn" onClick={goNext} disabled={currentIndex >= cards.length - 1}>
          Next
        </button>
      </div>

      <div className="keyboard-hints">
        <span className="key-hint"><kbd>Space</kbd> Flip</span>
        <span className="key-hint"><kbd>&larr;</kbd> Prev</span>
        <span className="key-hint"><kbd>&rarr;</kbd> Next</span>
        <span className="key-hint"><kbd>1</kbd> Correct</span>
        <span className="key-hint"><kbd>2</kbd> Wrong</span>
        <span className="key-hint"><kbd>3</kbd> Skip</span>
      </div>
    </div>
  );
}

export default App;
