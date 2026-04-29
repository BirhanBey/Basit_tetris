import assert from 'node:assert/strict';
import test from 'node:test';

import { pieceCollides } from './collision.js';
import { rotateClockwise } from './rotate.js';

function emptyBoard(rows = 20, columns = 10) {
  return Array.from({ length: rows }, () => Array(columns).fill(0));
}

test('clockwise rotation is rejected when the rotated shape would leave the board', () => {
  const board = emptyBoard();
  const originalShape = [[1], [1], [1], [1]];
  const piece = {
    shape: originalShape,
    position: { x: 8, y: 0 },
  };

  rotateClockwise(
    piece,
    (shape, position) => pieceCollides(board, shape, position),
    () => {},
  );

  assert.equal(piece.shape, originalShape);
});
