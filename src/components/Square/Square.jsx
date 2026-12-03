import './Square.css';

export default function Square({ value, onClick, highlighted }) {
  return <button className={`square ${value ? `square-${value}` : ''} ${highlighted ? 'square-winner' : ''}`} onClick={onClick} role="gridcell" aria-label={value ? `Casa: ${value}` : 'Casa vazia'}>{value}</button>;
}
