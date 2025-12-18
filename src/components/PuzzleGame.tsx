import { useState, useEffect } from 'react';
import { Heart, Puzzle, Sparkles, Lock, Unlock } from 'lucide-react';
import Confetti from './Confetti';

interface PuzzleGameProps {
  onSolved: () => void;
}

const WORDS_TO_FIND = ['BACHA', 'BABY', 'BITCH', 'KUKU', 'HARSH'];
const GRID_SIZE = 8;

const PuzzleGame = ({ onSolved }: PuzzleGameProps) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<[number, number][]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [foundCells, setFoundCells] = useState<Set<string>>(new Set());
  const [showConfetti, setShowConfetti] = useState(false);
  const isSolved = foundWords.length === WORDS_TO_FIND.length;

  useEffect(() => {
    generateGrid();
  }, []);

  useEffect(() => {
    if (isSolved && !showConfetti) {
      setShowConfetti(true);
      setTimeout(() => {
        onSolved();
      }, 2000);
    }
  }, [isSolved, showConfetti, onSolved]);

  const generateGrid = () => {
    // Create empty grid
    const newGrid: string[][] = Array(GRID_SIZE).fill(null).map(() => 
      Array(GRID_SIZE).fill('')
    );

    // Place words in grid
    const directions = [
      [0, 1],   // horizontal
      [1, 0],   // vertical
      [1, 1],   // diagonal down-right
    ];

    WORDS_TO_FIND.forEach(word => {
      let placed = false;
      let attempts = 0;

      while (!placed && attempts < 100) {
        const dir = directions[Math.floor(Math.random() * directions.length)];
        const startRow = Math.floor(Math.random() * GRID_SIZE);
        const startCol = Math.floor(Math.random() * GRID_SIZE);

        if (canPlaceWord(newGrid, word, startRow, startCol, dir[0], dir[1])) {
          placeWord(newGrid, word, startRow, startCol, dir[0], dir[1]);
          placed = true;
        }
        attempts++;
      }
    });

    // Fill empty cells with random letters
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (newGrid[i][j] === '') {
          newGrid[i][j] = letters[Math.floor(Math.random() * letters.length)];
        }
      }
    }

    setGrid(newGrid);
    setFoundWords([]);
    setFoundCells(new Set());
  };

  const canPlaceWord = (grid: string[][], word: string, row: number, col: number, dRow: number, dCol: number): boolean => {
    if (row + dRow * word.length > GRID_SIZE || row + dRow * word.length < 0) return false;
    if (col + dCol * word.length > GRID_SIZE || col + dCol * word.length < 0) return false;

    for (let i = 0; i < word.length; i++) {
      const newRow = row + i * dRow;
      const newCol = col + i * dCol;
      if (grid[newRow][newCol] !== '' && grid[newRow][newCol] !== word[i]) {
        return false;
      }
    }
    return true;
  };

  const placeWord = (grid: string[][], word: string, row: number, col: number, dRow: number, dCol: number) => {
    for (let i = 0; i < word.length; i++) {
      grid[row + i * dRow][col + i * dCol] = word[i];
    }
  };

  const handleCellMouseDown = (row: number, col: number) => {
    setIsSelecting(true);
    setSelectedCells([[row, col]]);
  };

  const handleCellMouseEnter = (row: number, col: number) => {
    if (!isSelecting) return;
    
    const newSelected = [...selectedCells];
    const lastCell = newSelected[newSelected.length - 1];
    
    // Only allow straight lines
    if (newSelected.length === 1 || isInLine(newSelected, row, col)) {
      if (!newSelected.some(([r, c]) => r === row && c === col)) {
        newSelected.push([row, col]);
        setSelectedCells(newSelected);
      }
    }
  };

  const isInLine = (cells: [number, number][], row: number, col: number): boolean => {
    if (cells.length < 2) return true;
    
    const dRow = cells[1][0] - cells[0][0];
    const dCol = cells[1][1] - cells[0][1];
    
    const lastCell = cells[cells.length - 1];
    const newDRow = row - lastCell[0];
    const newDCol = col - lastCell[1];
    
    // Same direction
    return (dRow === 0 && newDRow === 0 && Math.abs(newDCol) === 1) ||
           (dCol === 0 && newDCol === 0 && Math.abs(newDRow) === 1) ||
           (Math.abs(newDRow) === 1 && Math.abs(newDCol) === 1 && 
            Math.sign(newDRow) === Math.sign(dRow) && Math.sign(newDCol) === Math.sign(dCol));
  };

  const handleMouseUp = () => {
    if (!isSelecting) return;
    
    // Check if selected cells form a word
    const selectedWord = selectedCells.map(([r, c]) => grid[r][c]).join('');
    const reversedWord = selectedWord.split('').reverse().join('');
    
    const foundWord = WORDS_TO_FIND.find(word => 
      (word === selectedWord || word === reversedWord) && !foundWords.includes(word)
    );

    if (foundWord) {
      setFoundWords([...foundWords, foundWord]);
      const newFoundCells = new Set(foundCells);
      selectedCells.forEach(([r, c]) => newFoundCells.add(`${r}-${c}`));
      setFoundCells(newFoundCells);
    }

    setSelectedCells([]);
    setIsSelecting(false);
  };

  const isCellSelected = (row: number, col: number) => 
    selectedCells.some(([r, c]) => r === row && c === col);

  const isCellFound = (row: number, col: number) => 
    foundCells.has(`${row}-${col}`);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {showConfetti && <Confetti />}

      <div className="text-center mb-8 animate-fade-in-up">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Puzzle className="w-8 h-8 text-primary" />
          <h2 className="text-4xl md:text-5xl font-romantic text-foreground">
            Find Our Words
          </h2>
          <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
        </div>
        <p className="text-lg text-muted-foreground font-body">
          Find all the special words to unlock my love letter 💌
        </p>
      </div>

      <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card max-w-md w-full animate-scale-in">
        {/* Status */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {isSolved ? (
            <>
              <Unlock className="w-6 h-6 text-green-500" />
              <span className="font-body text-green-500">Letter Unlocked!</span>
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            </>
          ) : (
            <>
              <Lock className="w-6 h-6 text-primary" />
              <span className="font-body text-muted-foreground">
                Found: {foundWords.length}/{WORDS_TO_FIND.length}
              </span>
            </>
          )}
        </div>

        {/* Words to find */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {WORDS_TO_FIND.map(word => (
            <span
              key={word}
              className={`px-3 py-1 rounded-full text-sm font-body transition-all ${
                foundWords.includes(word)
                  ? 'bg-green-500/20 text-green-600 line-through'
                  : 'bg-rose-light/30 text-foreground'
              }`}
            >
              {word}
            </span>
          ))}
        </div>

        {/* Word Search Grid */}
        <div 
          className="grid gap-1 select-none mb-6"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchEnd={handleMouseUp}
        >
          {grid.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <button
                key={`${rowIndex}-${colIndex}`}
                className={`
                  aspect-square rounded-lg font-body text-lg font-bold flex items-center justify-center
                  transition-all duration-150 cursor-pointer
                  ${isCellFound(rowIndex, colIndex)
                    ? 'bg-green-500/30 text-green-700'
                    : isCellSelected(rowIndex, colIndex)
                    ? 'bg-primary text-primary-foreground scale-110'
                    : 'bg-rose-light/20 text-foreground hover:bg-rose-light/40'
                  }
                `}
                onMouseDown={() => handleCellMouseDown(rowIndex, colIndex)}
                onMouseEnter={() => handleCellMouseEnter(rowIndex, colIndex)}
                onTouchStart={() => handleCellMouseDown(rowIndex, colIndex)}
                onTouchMove={(e) => {
                  const touch = e.touches[0];
                  const element = document.elementFromPoint(touch.clientX, touch.clientY);
                  if (element?.getAttribute('data-row') && element?.getAttribute('data-col')) {
                    handleCellMouseEnter(
                      parseInt(element.getAttribute('data-row')!),
                      parseInt(element.getAttribute('data-col')!)
                    );
                  }
                }}
                data-row={rowIndex}
                data-col={colIndex}
              >
                {cell}
              </button>
            ))
          )}
        </div>

        {/* Instructions or Success */}
        {isSolved ? (
          <div className="text-center animate-bounce-soft">
            <p className="font-romantic text-xl text-primary">
              You found them all! 🎉
            </p>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Opening my heart for you...
            </p>
          </div>
        ) : (
          <div className="text-center">
            <p className="font-body text-sm text-muted-foreground">
              Drag across letters to select words
            </p>
            <button
              onClick={generateGrid}
              className="mt-4 px-4 py-2 bg-rose-light/30 hover:bg-rose-light/50 rounded-full font-body text-sm text-foreground transition-colors"
            >
              New Grid
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PuzzleGame;