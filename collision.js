export function pieceCollides(board, shape, position) {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] === 0) {
        continue;
      }

      const boardRow = row + position.y;
      const boardCol = col + position.x;

      if (
        boardRow < 0 ||
        boardRow >= board.length ||
        boardCol < 0 ||
        boardCol >= board[boardRow].length ||
        board[boardRow][boardCol] !== 0
      ) {
        return true;
      }
    }
  }

  return false;
}
