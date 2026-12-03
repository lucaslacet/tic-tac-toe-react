import Board from './components/Board/Board.jsx';

export default function App() {
  return (
    <main className="page-shell">
      <header className="topbar"><a className="brand" href="#inicio" aria-label="Início">QUADRO<span> / 01</span></a><span className="topbar-note">JOGO CLÁSSICO · DUAS PESSOAS</span></header>
      <section className="game-layout" id="inicio">
        <div className="intro"><p className="eyebrow"><span className="eyebrow-dot" /> UM CLÁSSICO EM NOVA FORMA</p><h1>Jogo da<br /><span>Velha.</span></h1><p className="intro-copy">Uma partida rápida, boas jogadas e um pouco de estratégia. Chame alguém para jogar.</p><div className="score-note"><span className="score-mark">✳</span><span>Sem pressa. Cada casa importa.</span></div></div>
        <Board />
      </section>
      <footer className="footer"><span>FRONTEND FRAMEWORKS · AV2</span><span>FEITO PARA JOGAR EM DUPLA <span aria-hidden="true">↗</span></span></footer>
    </main>
  );
}
