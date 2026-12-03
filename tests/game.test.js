import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialGame, getWinner, playTurn, WINNING_LINES } from '../src/components/Board/game.js';

test('há exatamente oito linhas vencedoras', () => assert.equal(WINNING_LINES.length, 8));
test('identifica vitória X e linha correspondente para cada combinação', () => {
  for (const line of WINNING_LINES) {
    const board = Array(9).fill(null);
    line.forEach(index => { board[index] = 'X'; });
    assert.deepEqual(getWinner(board), { player: 'X', line });
  }
});
test('identifica vitória de O', () => assert.equal(getWinner(['O','O','O',null,null,null,null,null,null]).player, 'O'));
test('não indica vitória em tabuleiro sem linha completa', () => assert.equal(getWinner(['X','O','X','X','O','O','O','X','X']), null));
test('ignora combinações com casas vazias', () => assert.equal(getWinner(['X','X',null,null,null,null,null,null,null]), null));
test('inicia com nove casas vazias e X', () => assert.deepEqual(createInitialGame(), { squares: Array(9).fill(null), currentPlayer: 'X' }));
test('alterna X e O após jogadas válidas e preserva o tabuleiro original', () => {
  const initial = createInitialGame();
  const afterX = playTurn(initial, 0);
  const afterO = playTurn(afterX, 1);
  assert.equal(afterX.squares[0], 'X');
  assert.equal(afterX.currentPlayer, 'O');
  assert.equal(afterO.squares[1], 'O');
  assert.equal(afterO.currentPlayer, 'X');
  assert.deepEqual(initial.squares, Array(9).fill(null));
});
test('ignora casa ocupada sem trocar o jogador', () => {
  const game = playTurn(createInitialGame(), 0);
  assert.equal(playTurn(game, 0), game);
  assert.equal(game.currentPlayer, 'O');
});
test('bloqueia jogadas depois de vitória ou empate', () => {
  const won = { squares: ['X','X','X','O','O',null,null,null,null], currentPlayer: 'X' };
  const draw = { squares: ['X','O','X','X','O','O','O','X','X'], currentPlayer: 'O' };
  assert.equal(playTurn(won, 5), won);
  assert.equal(playTurn(draw, 8), draw);
});
test('novo estado limpa partidas em andamento, vitórias e empates', () => {
  const active = playTurn(createInitialGame(), 0);
  const won = { squares: ['X','X','X','O','O',null,null,null,null], currentPlayer: 'O' };
  const draw = { squares: ['X','O','X','X','O','O','O','X','X'], currentPlayer: 'O' };
  for (const priorGame of [active, won, draw]) {
    const freshGame = createInitialGame();
    assert.deepEqual(freshGame.squares, Array(9).fill(null));
    assert.equal(freshGame.currentPlayer, 'X');
    assert.notEqual(freshGame, priorGame);
  }
});
