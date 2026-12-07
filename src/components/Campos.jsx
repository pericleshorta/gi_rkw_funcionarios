import { useEffect, useState } from 'react';
import { LOOKUPS } from '../data/lookups.js';
import { FMT, MASKS, parseNum, diaSemana } from '../utils/format.js';

/** Rótulo + campo (layout em coluna, largura via className: w100, grow…) */
export function Field({ label, className = '', req, children }) {
  return (
    <label className={`f ${className} ${req ? 'req' : ''}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}

/** Campo com sufixo (%, anos, dias…) e/ou botão ao lado */
export function Pair({ children, suffix, button }) {
  return (
    <span className="pair">
      {children}
      {suffix !== undefined && <output>{suffix}</output>}
      {button}
    </span>
  );
}

/** Texto com máscara opcional (cpf, cep, pis, fone) */
export function TextInput({ value, onChange, mask, invalid, className = '', ...rest }) {
  return (
    <input
      {...rest}
      className={`${className} ${invalid ? 'invalid' : ''}`}
      value={value ?? ''}
      onChange={(e) => onChange?.(mask ? MASKS[mask](e.target.value) : e.target.value)}
    />
  );
}

/** Número pt-BR: edita livre e formata ao sair do campo. type: money | pct | dec1 | int */
export function NumberInput({ value, onChange, type = 'money', readOnly, invalid, className = '', ...rest }) {
  const fmt = (v) => (v === null || v === undefined || v === '' ? '' : FMT[type].format(+v || 0));
  const [texto, setTexto] = useState(fmt(value));
  const [foco, setFoco] = useState(false);
  useEffect(() => { if (!foco) setTexto(fmt(value)); }, [value, foco]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <input
      {...rest}
      className={`num ${readOnly ? 'ro' : ''} ${invalid ? 'invalid' : ''} ${className}`}
      readOnly={readOnly}
      value={texto}
      onFocus={(e) => { setFoco(true); if (!readOnly) e.target.select(); }}
      onChange={(e) => { setTexto(e.target.value); onChange?.(parseNum(e.target.value)); }}
      onBlur={() => { setFoco(false); setTexto(fmt(value)); }}
    />
  );
}

/** Data (input nativo) com o dia da semana ao lado, como na tela original */
export function DateInput({ value, onChange, showDow = false }) {
  const input = <input type="date" value={value || ''} onChange={(e) => onChange(e.target.value)} />;
  return showDow ? <Pair suffix={diaSemana(value)}>{input}</Pair> : input;
}

/** Combo código + descrição sincronizados */
export function Combo({ tabela, value, onChange }) {
  const opcoes = LOOKUPS[tabela] || {};
  const [codigo, setCodigo] = useState(value ?? '');
  useEffect(() => setCodigo(value ?? ''), [value]);
  const chave = Object.keys(opcoes).find((k) => k.toUpperCase() === String(codigo).trim().toUpperCase());
  const invalido = codigo !== '' && chave === undefined;

  return (
    <span className="combo">
      <input
        className={invalido ? 'invalid' : ''}
        maxLength={5}
        value={codigo}
        onChange={(e) => {
          const v = e.target.value.toUpperCase();
          setCodigo(v);
          const k = Object.keys(opcoes).find((x) => x.toUpperCase() === v.trim());
          onChange(k ?? v);
        }}
      />
      <select tabIndex={-1} value={chave ?? ''} onChange={(e) => onChange(e.target.value)}>
        <option value="" />
        {Object.entries(opcoes).map(([k, d]) => <option key={k} value={k}>{d}</option>)}
      </select>
    </span>
  );
}
