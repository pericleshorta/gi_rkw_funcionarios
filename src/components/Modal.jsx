import { useEffect, useRef } from 'react';

/** Modal baseado em <dialog> nativo. Confirmar só fecha se onConfirm não retornar erro. */
export default function Modal({ title, erro, onCancel, onConfirm, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dlg = ref.current;
    dlg.showModal();
    return () => dlg.open && dlg.close();
  }, []);

  return (
    <dialog ref={ref} className="dlg" onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      <form className="panel" onSubmit={(e) => { e.preventDefault(); onConfirm(); }}>
        <header className="dlg-head">{title}</header>
        {children}
        <footer>
          <div className="dlg-erro">{erro}</div>
          <button type="button" className="btn-out" onClick={onCancel}>Cancelar</button>
          <button type="submit" className="btn-pri">Confirmar</button>
        </footer>
      </form>
    </dialog>
  );
}
