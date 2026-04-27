import assert from "node:assert/strict";
import { pieceCollides } from "./index.js";
import { rotateClockwise } from "./rotate.js";

const ROWS = 20;
const COLUMNS = 10;

function emptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));
}

const piece = {
  shape: [[1], [1], [1], [1]],
  position: { x: 9, y: 0 },
  color: "#FFD700",
};

rotateClockwise(piece, (shape, position) => {
  return pieceCollides({ shape, position }, emptyBoard());
}, () => {});

assert.deepEqual(
  piece.shape,
  [[1], [1], [1], [1]],
  "rotation that would extend beyond the right wall must be rejected",
);
