import { NumberInput } from './Campos.jsx';
import { fmtMoney } from '../utils/format.js';

/** Cards de composição do custo de máquina */
export default function CustoResumo({ calc, horasMes, onHorasMes }) {
  return (
    <>
      <h2 className="sec-title">Composição para custo de máquina</h2>
      <div className="kpis">
        <div className="kpi"><span>Sal+Bon+Enc</span><b>{fmtMoney(calc.salBonEnc)}</b></div>
        <div className="kpi"><span>Total Benefícios</span><b>{fmtMoney(calc.totalBeneficios)}</b></div>
        <div className="kpi"><span>Custo Mensal</span><b>{fmtMoney(calc.custoMensal)}</b></div>
        <label className="kpi"><span>Horas/mês</span><NumberInput type="dec1" value={horasMes} onChange={onHorasMes} /></label>
        <div className="kpi destaque"><span>Custo/Hora</span><b>{fmtMoney(calc.custoHora)}</b></div>
      </div>
    </>
  );
}
