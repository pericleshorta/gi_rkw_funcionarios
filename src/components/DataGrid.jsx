/**
 * Grade com título e ações (Alterar, Excluir, ◀ ▶, Adicionar).
 * columns: [{ label, render: (row) => texto, right?: bool }]
 */
export default function DataGrid({ titulo, columns, rows, selected, onSelect, onIncluir, onAlterar, onExcluir, tall, id }) {
  const mover = (d) => rows.length && onSelect(Math.max(0, Math.min(rows.length - 1, selected + d)));
  return (
    <>
      <div className="sub-head">
        <h3>{titulo}</h3>
        <button type="button" className="btn-sec" onClick={onAlterar} disabled={selected < 0}>Alterar</button>
        <button type="button" className="btn-sec" onClick={onExcluir} disabled={selected < 0}>Excluir</button>
        <button type="button" className="btn-sec" onClick={() => mover(-1)} title="Anterior">◀</button>
        <button type="button" className="btn-sec" onClick={() => mover(1)} title="Próximo">▶</button>
        <button type="button" className="btn-add" onClick={onIncluir}>Adicionar</button>
      </div>
      <div className={`grid-wrap ${tall ? 'tall' : ''}`}>
        <table className="grid" id={id}>
          <thead>
            <tr>{columns.map((c) => <th key={c.label} className={c.right ? 'r' : ''}>{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td className="vazio" colSpan={columns.length}>Ainda não há dados cadastrados</td></tr>
            )}
            {rows.map((r, i) => (
              <tr key={i} className={`data ${i === selected ? 'sel' : ''}`} onClick={() => onSelect(i)} onDoubleClick={() => { onSelect(i); onAlterar(i); }}>
                {columns.map((c) => <td key={c.label} className={c.right ? 'r' : ''}>{c.render(r)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
