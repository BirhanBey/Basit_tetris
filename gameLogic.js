export function hasCollision(board, shape, position) {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (
        shape[row][col] !== 0 &&
        (board[row + position.y] && board[row + position.y][col + position.x]) !== 0
      ) {
        return true;
      }
    }
  }

  return false;
}
