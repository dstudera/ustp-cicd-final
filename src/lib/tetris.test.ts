import { describe, it, expect } from 'vitest';
import {
  createEmptyBoard,
  rotateTetromino,
  checkCollision,
  clearLines,
  calculateScore,
  calculateLevel,
  BOARD_WIDTH,
  BOARD_HEIGHT,
  Tetromino,
  Cell
} from './tetris';

describe('Tetris Logic', () => {
  
  it('should create an empty board with correct dimensions', () => {
    const board = createEmptyBoard();
    expect(board.length).toBe(BOARD_HEIGHT);
    expect(board[0].length).toBe(BOARD_WIDTH);
    // Check that all cells are empty
    const allEmpty = board.every(row => row.every(cell => !cell.filled));
    expect(allEmpty).toBe(true);
  });

  it('should rotate a T-tetromino correctly', () => {
    const tTetromino: Tetromino = {
      type: 'T',
      shape: [
        [0, 1, 0],
        [1, 1, 1],
        [0, 0, 0],
      ],
      color: 'purple',
      position: { x: 0, y: 0 }
    };

    const rotatedShape = rotateTetromino(tTetromino);
    // T shape rotated 90 degrees clockwise
    const expectedShape = [
      [0, 1, 0],
      [0, 1, 1],
      [0, 1, 0]
    ];
    
    expect(rotatedShape).toEqual(expectedShape);
  });

  it('should detect collision with walls', () => {
    const board = createEmptyBoard();
    const tTetromino: Tetromino = {
      type: 'T',
      shape: [
        [0, 1, 0],
        [1, 1, 1],
        [0, 0, 0],
      ],
      color: 'purple',
      position: { x: -1, y: 0 } // Left wall collision
    };

    const isColliding = checkCollision(board, tTetromino);
    expect(isColliding).toBe(true);
  });

  it('should clear full lines and return new board', () => {
    const board = createEmptyBoard();
    // Fill the last line
    board[BOARD_HEIGHT - 1] = Array(BOARD_WIDTH).fill({ filled: true, color: 'blue' });

    const { newBoard, linesCleared } = clearLines(board);
    
    expect(linesCleared).toBe(1);
    // The last line should now be empty (new line added at top, shifting everything down in a real game loop, but here it replaces the filtered line)
    // Actually, clearLines removes the full line and unshifts a new empty line at the top.
    // So the bottom line should be empty if the board was empty before (except the full line).
    expect(newBoard[BOARD_HEIGHT - 1][0].filled).toBe(false); 
  });

  it('should calculate score correctly based on lines cleared and level', () => {
    const level = 2;
    // 1 line: 100 * level
    expect(calculateScore(1, level)).toBe(200);
    // 2 lines: 300 * level
    expect(calculateScore(2, level)).toBe(600);
    // 4 lines: 800 * level
    expect(calculateScore(4, level)).toBe(1600);
  });

  it('should calculate level correctly based on total lines cleared', () => {
    expect(calculateLevel(5)).toBe(1);
    expect(calculateLevel(10)).toBe(2);
    expect(calculateLevel(25)).toBe(3);
  });

});
