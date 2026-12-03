import { useState } from 'react';
import Square from '../Square/Square.jsx';
import { createInitialGame, getWinner, playTurn } from './game.js';
import './Board.css';

export default function Board() {
  const [game, setGame] = useState(createInitialGame);
  const { squares, currentPlayer } = game;
  const result = getWinner(squares);
  const isDraw = !result && squares.every(Boolean);
  const isFinished = Boolean(result || isDraw);

  function handlePlay(index) {
    setGame(previousGame => playTurn(previousGame, index));
  }

  function handleReset() {
    setGame(createInitialGame());
  }

  return (
    <section className="game-card" aria-label="Partida de jogo da velha">
      <div className="game-card-top"><span className="round-label">PARTIDA LOCAL</span><span className="round-number">01 <i>—</i> 01</span></div>
      <div className={`status-panel ${isFinished ? 'status-finished' : ''}`} aria-live="polite">
        <div className={`player-token token-${result?.player ?? currentPlayer}`}>{result?.player ?? currentPlayer}</div>
        <div className="status-copy"><span className="status-label">{result ? 'FIM DE JOGO' : isDraw ? 'FIM DE JOGO' : 'AGORA É A VEZ DE'}</span><strong>{result ? `Vencedor: ${result.player}` : isDraw ? 'Empate!' : `Jogador ${currentPlayer}`}</strong></div>
        <span className="status-indicator" aria-hidden="true" />
      </div>
      <div className="board-grid" role="grid" aria-label="Tabuleiro 3 por 3">
        {squares.map((value, index) => <Square key={index} value={value} onClick={() => handlePlay(index)} highlighted={result?.line.includes(index) ?? false} />)}
      </div>
      <div className="game-actions"><span className="turn-hint">{isFinished ? 'A partida terminou.' : 'Escolha uma casa para jogar.'}</span><button className="reset-button" onClick={handleReset}>Novo Jogo <span aria-hidden="true">↻</span></button></div>
    </section>
  );
}
