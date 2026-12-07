import { diffDays, diffMonths, hojeISO } from './format.js';

/**
 * Cálculos do funcionário — base do custo de máquina do gi_rkw.
 * Função pura: pode ser reaproveitada no backend / em outras telas.
 */
export function calcularCustos(f, hoje = hojeISO()) {
  const salario = +f.salario || 0;
  const bonus = +f.bonus || 0;
  const salarioTotal = salario + bonus;
  const valorEncargos = (salario * (+f.encargos || 0)) / 100; // encargos incidem sobre o salário
  const salBonEnc = salarioTotal + valorEncargos;
  const totalBeneficios = (f.beneficios || []).reduce((s, b) => s + (+b.valor || 0), 0);
  const custoMensal = salBonEnc + totalBeneficios;
  const horasMes = +f.horasMes || 0;
  const custoHora = horasMes > 0 ? custoMensal / horasMes : 0;

  const somaCC = (+f.pcc1 || 0) + (+f.pcc2 || 0) + (+f.pcc3 || 0);
  const rateioCC = [1, 2, 3]
    .filter((n) => f[`cc${n}`] && +f[`pcc${n}`] > 0)
    .map((n) => ({ centroCusto: f[`cc${n}`], percentual: +f[`pcc${n}`], valorMensal: (custoMensal * f[`pcc${n}`]) / 100 }));

  return {
    salarioTotal,
    valorEncargos,
    salBonEnc,
    totalBeneficios,
    custoMensal,
    custoHora,
    somaCC,
    rateioCC,
    tempoAnos: f.dtAdmissao ? Math.max(0, diffDays(f.dtAdmissao, f.dtRescisao || hoje) / 365.25) : null,
    mesesUltAjuste: f.dtUltAjuste ? Math.max(0, diffMonths(f.dtUltAjuste, hoje)) : null,
    diasFerias: f.iniFerias && f.fimFerias ? Math.max(0, diffDays(f.iniFerias, f.fimFerias) + 1) : 0,
  };
}
