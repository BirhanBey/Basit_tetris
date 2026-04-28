import assert from "node:assert/strict";

import { hasCollision } from "./gameLogic.js";
import { rotateClockwise } from "./rotate.js";

function emptyBoard(rows = 20, columns = 10) {
  return Array.from({ length: rows }, () => Array(columns).fill(0));
}

{
  const board = emptyBoard();
  const horizontalI = [[1, 1, 1, 1]];

  assert.equal(hasCollision(board, horizontalI, { x: 3, y: 19 }), false);
  assert.equal(hasCollision(board, [[1], [1], [1], [1]], { x: 3, y: 19 }), true);
}

{
  const board = emptyBoard();
  const piece = {
    shape: [[1, 1, 1, 1]],
    position: { x: 3, y: 19 },
  };

  rotateClockwise(
    piece,
    (shape, position) => hasCollision(board, shape, position),
    () => {}
  );

  assert.deepEqual(piece.shape, [[1, 1, 1, 1]]);
}

{
  const board = emptyBoard();
  const piece = {
    shape: [[1, 1, 1, 1]],
    position: { x: 3, y: 10 },
  };

  rotateClockwise(
    piece,
    (shape, position) => hasCollision(board, shape, position),
    () => {}
  );

  assert.deepEqual(piece.shape, [[1], [1], [1], [1]]);
}
