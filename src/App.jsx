import { useState, useEffect, useCallback } from 'react';
import './App.css';

const initialCards = [
  { id: 1,  pairId: 1, src: '/img/animal1.jpg', alt: 'Animal 1' },
  { id: 2,  pairId: 2, src: '/img/animal2.jpg', alt: 'Animal 2' },
  { id: 3,  pairId: 3, src: '/img/animal3.jpg', alt: 'Animal 3' },
  { id: 4,  pairId: 4, src: '/img/animal4.jpg', alt: 'Animal 4' },
  { id: 5,  pairId: 5, src: '/img/animal5.jpg', alt: 'Animal 5' },
  { id: 6,  pairId: 6, src: '/img/animal6.jpg', alt: 'Animal 6' },
  { id: 7,  pairId: 1, src: '/img/animal1.jpg', alt: 'Animal 1' },
  { id: 8,  pairId: 2, src: '/img/animal2.jpg', alt: 'Animal 2' },
  { id: 9,  pairId: 3, src: '/img/animal3.jpg', alt: 'Animal 3' },
  { id: 10, pairId: 4, src: '/img/animal4.jpg', alt: 'Animal 4' },
  { id: 11, pairId: 5, src: '/img/animal5.jpg', alt: 'Animal 5' },
  { id: 12, pairId: 6, src: '/img/animal6.jpg', alt: 'Animal 6' },
];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createDeck() {
  return shuffle(initialCards).map((card) => ({
    ...card,
    isFlipped: false,
    isMatched: false,
  }));
}

export default function App() {
  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [matches, setMatches] = useState(0);
  const [locked, setLocked] = useState(false);

  // Preload all images on mount
  useEffect(() => {
    initialCards.forEach((card) => {
      const img = new Image();
      img.src = card.src;
    });
  }, []);

  const handleNewGame = useCallback(() => {
    setCards(createDeck());
    setFlipped([]);
    setAttempts(0);
    setMatches(0);
    setLocked(false);
  }, []);

  const handleCardClick = useCallback(
    (index) => {
      if (locked) return;
      if (cards[index].isFlipped || cards[index].isMatched) return;
      if (flipped.length === 2) return;

      const newCards = cards.map((card, i) =>
        i === index ? { ...card, isFlipped: true } : card
      );
      const newFlipped = [...flipped, index];

      setCards(newCards);
      setFlipped(newFlipped);

      if (newFlipped.length === 2) {
        setLocked(true);
        const [first, second] = newFlipped;
        const isMatch = newCards[first].pairId === newCards[second].pairId;

        setAttempts((prev) => prev + 1);

        if (isMatch) {
          setMatches((prev) => prev + 1);
          setCards((prev) =>
            prev.map((card, i) =>
              i === first || i === second
                ? { ...card, isMatched: true }
                : card
            )
          );
          setFlipped([]);
          setLocked(false);
        } else {
          setTimeout(() => {
            setCards((prev) =>
              prev.map((card, i) =>
                i === first || i === second
                  ? { ...card, isFlipped: false }
                  : card
              )
            );
            setFlipped([]);
            setLocked(false);
          }, 1000);
        }
      }
    },
    [cards, flipped, locked]
  );

  return (
    <div className="app">
      <h1 className="title">Venturenix LAB Memory Game</h1>

      <div className="top-bar">
        <span className="stat">成功配對次數: {matches}</span>
        <span className="stat">嘗試配對次數: {attempts}</span>
        <button className="new-game-btn" onClick={handleNewGame}>
          新遊戲
        </button>
      </div>

      <div className="grid">
        {cards.map((card, index) => (
          <div
            key={card.id + '-' + index}
            className={
              'card-wrapper' +
              (card.isFlipped || card.isMatched ? ' flipped' : '') +
              (card.isMatched ? ' matched' : '')
            }
            onClick={() => handleCardClick(index)}
          >
            <div className="card-inner">
              <div className="card-face card-back">
                <span className="card-back-text">Venturenix LAB</span>
              </div>
              <div className="card-face card-front">
                <img src={card.src} alt={card.alt} draggable={false} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
