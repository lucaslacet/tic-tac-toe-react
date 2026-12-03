export const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createInitialGame() {
  return { squares: Array(9).fill(null), currentPlayer: 'X' };
}

export function getWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line };
    }
  }
  return null;
}

export function playTurn(game, index) {
  const finished = getWinner(game.squares) || game.squares.every(Boolean);
  if (finished || game.squares[index]) return game;

  const squares = game.squares.slice();
  squares[index] = game.currentPlayer;
  return { squares, currentPlayer: game.currentPlayer === 'X' ? 'O' : 'X' };
}
