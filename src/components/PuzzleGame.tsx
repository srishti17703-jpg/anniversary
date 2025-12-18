import { useState, useEffect } from 'react';
import { Heart, Puzzle, Sparkles, Lock, Unlock } from 'lucide-react';
import Confetti from './Confetti';

interface PuzzleGameProps {
  onSolved: () => void;
}

const PuzzleGame = ({ onSolved }: PuzzleGameProps) => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Initialize puzzle - 3x3 grid (8 tiles + 1 empty)
  useEffect(() => {
    initializePuzzle();
  }, []);

  const initializePuzzle = () => {
    // Create a solvable puzzle
    const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let shuffled = [...solved];
    
    // Shuffle with valid moves to ensure solvability
    for (let i = 0; i < 50; i++) {
      const emptyIndex = shuffled.indexOf(0);
      const validMoves = getValidMoves(emptyIndex);
      const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      [shuffled[emptyIndex], shuffled[randomMove]] = [shuffled[randomMove], shuffled[emptyIndex]];
    }
    
    setTiles(shuffled);
    setMoves(0);
    setIsSolved(false);
  };

  const getValidMoves = (emptyIndex: number): number[] => {
    const moves: number[] = [];
    const row = Math.floor(emptyIndex / 3);
    const col = emptyIndex % 3;

    if (row > 0) moves.push(emptyIndex - 3); // Up
    if (row < 2) moves.push(emptyIndex + 3); // Down
    if (col > 0) moves.push(emptyIndex - 1); // Left
    if (col < 2) moves.push(emptyIndex + 1); // Right

    return moves;
  };

  const handleTileClick = (index: number) => {
    if (isSolved) return;

    const emptyIndex = tiles.indexOf(0);
    const validMoves = getValidMoves(emptyIndex);

    if (validMoves.includes(index)) {
      const newTiles = [...tiles];
      [newTiles[emptyIndex], newTiles[index]] = [newTiles[index], newTiles[emptyIndex]];
      setTiles(newTiles);
      setMoves(moves + 1);

      // Check if solved
      const solved = [1, 2, 3, 4, 5, 6, 7, 8, 0];
      if (newTiles.every((tile, i) => tile === solved[i])) {
        setIsSolved(true);
        setShowConfetti(true);
        setTimeout(() => {
          onSolved();
        }, 2000);
      }
    }
  };

  const heartEmojis = ['💕', '💖', '💗', '💘', '💝', '💞', '💟', '❤️'];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {showConfetti && <Confetti />}

      <div className="text-center mb-8 animate-fade-in-up">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Puzzle className="w-8 h-8 text-primary" />
          <h2 className="text-4xl md:text-5xl font-romantic text-foreground">
            Unlock My Heart
          </h2>
          <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
        </div>
        <p className="text-lg text-muted-foreground font-body">
          Solve the puzzle to reveal my love letter 💌
        </p>
      </div>

      <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card max-w-sm w-full animate-scale-in">
        {/* Lock status */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {isSolved ? (
            <>
              <Unlock className="w-6 h-6 text-green-500" />
              <span className="font-body text-green-500">Letter Unlocked!</span>
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            </>
          ) : (
            <>
              <Lock className="w-6 h-6 text-primary" />
              <span className="font-body text-muted-foreground">Moves: {moves}</span>
            </>
          )}
        </div>

        {/* Puzzle Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {tiles.map((tile, index) => (
            <button
              key={index}
              onClick={() => handleTileClick(index)}
              disabled={tile === 0 || isSolved}
              className={`
                aspect-square rounded-xl font-romantic text-2xl transition-all duration-200
                ${tile === 0 
                  ? 'bg-transparent' 
                  : 'bg-gradient-to-br from-rose-light to-lavender hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer'
                }
                ${isSolved && tile !== 0 ? 'animate-pulse-heart' : ''}
              `}
            >
              {tile !== 0 && (
                <span className="text-3xl">{heartEmojis[tile - 1]}</span>
              )}
            </button>
          ))}
        </div>

        {/* Instructions or Success message */}
        {isSolved ? (
          <div className="text-center animate-bounce-soft">
            <p className="font-romantic text-xl text-primary">
              You did it! 🎉
            </p>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Opening my heart for you...
            </p>
          </div>
        ) : (
          <div className="text-center">
            <p className="font-body text-sm text-muted-foreground">
              Tap tiles next to the empty space to move them
            </p>
            <button
              onClick={initializePuzzle}
              className="mt-4 px-4 py-2 bg-rose-light/30 hover:bg-rose-light/50 rounded-full font-body text-sm text-foreground transition-colors"
            >
              Shuffle Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PuzzleGame;