// Números, datas, máscaras e validações (pt-BR)
const nf = (d) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const FMT = { money: nf(2), pct: nf(2), dec1: nf(1), int: nf(0) };
export const fmtMoney = (v) => FMT.money.format(+v || 0);

export function parseNum(s) {
  if (typeof s === 'number') return s;
  const n = parseFloat(String(s ?? '').replace(/\./g, '').replace(',', '.'));
  return Number.isNaN(n) ? 0 : n;
}

export const toDate = (iso) => (iso ? new Date(iso + 'T00:00:00') : null);
export const fmtDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const diaSemana = (iso) => (iso ? DOW[toDate(iso).getDay()] : '');
export const diffDays = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
export function diffMonths(a, b) {
  const d1 = toDate(a), d2 = toDate(b);
  return (d2.getFullYear() - d1.getFullYear()) * 12 + d2.getMonth() - d1.getMonth() + (d2.getDate() - d1.getDate()) / 30;
}
export const hojeISO = () => new Date().toISOString().slice(0, 10);

export const MASKS = {
  cpf: (v) => v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  cep: (v) => v.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2'),
  pis: (v) => v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3}\.\d{5})(\d)/, '$1.$2').replace(/(\d{3}\.\d{5}\.\d{2})(\d)/, '$1-$2'),
  fone: (v) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    return d.length <= 10
      ? d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2')
      : d.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
  },
};

export function cpfValido(cpf) {
  const d = String(cpf || '').replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  for (let t = 9; t < 11; t++) {
    let s = 0;
    for (let i = 0; i < t; i++) s += d[i] * (t + 1 - i);
    if (((10 * s) % 11) % 10 !== +d[t]) return false;
  }
  return true;
}
