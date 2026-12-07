import { useState } from 'react';
import Modal from './Modal.jsx';
import { Field, TextInput, NumberInput, DateInput, Combo } from './Campos.jsx';
import { diffDays } from '../utils/format.js';

/* Validações de cada sub-cadastro */
export const VALIDAR = {
  beneficios: (r) =>
    !r.beneficio ? 'Informe o benefício.' : !r.descFolha ? 'Informe se desconta em folha.' : !(r.valor > 0) ? 'Informe o valor.' : '',
  familiares: (r) => (!r.nome ? 'Informe o nome do parente.' : !r.parentesco ? 'Informe o parentesco.' : ''),
  ocorrencias: (r) =>
    !r.tipo ? 'Informe o tipo.' : !r.dtInicio ? 'Informe a data de início.' : r.dtFim && r.dtFim < r.dtInicio ? 'Dt.fim anterior à Dt.início.' : '',
};

const TITULOS = { beneficios: 'Benefício', familiares: 'Familiar', ocorrencias: 'Ocorrência' };

/**
 * Modal genérico de inclusão/alteração de Benefício, Familiar ou Ocorrência.
 * tipo: 'beneficios' | 'familiares' | 'ocorrencias'
 */
export default function SubModal({ tipo, inicial, funcionario, onCancel, onSave }) {
  const [r, setR] = useState(() => ({ ...inicial }));
  const [erro, setErro] = useState('');
  const set = (k) => (v) => setR((x) => ({ ...x, [k]: v }));

  const confirmar = () => {
    const reg = { ...r };
    if (tipo === 'ocorrencias') reg.dias = reg.dtInicio && reg.dtFim && reg.dtFim >= reg.dtInicio ? diffDays(reg.dtInicio, reg.dtFim) : 0;
    const e = VALIDAR[tipo](reg);
    if (e) return setErro(e);
    onSave(reg);
  };

  return (
    <Modal title={TITULOS[tipo]} erro={erro} onCancel={onCancel} onConfirm={confirmar}>
      {tipo === 'beneficios' && (
        <>
          <div className="row">
            <Field label="Código" className="w70"><input className="ro" readOnly value={r.codigo ?? ''} /></Field>
            <Field label="Funcionário" className="grow">
              <span className="pair">
                <input className="ro w60" readOnly value={funcionario.codigo} />
                <input className="ro" readOnly value={funcionario.nome} />
              </span>
            </Field>
            <Field label="Benefício" className="w170" req><Combo tabela="beneficio" value={r.beneficio} onChange={set('beneficio')} /></Field>
            <Field label="Desc.folha" className="w110" req><Combo tabela="simNao" value={r.descFolha} onChange={set('descFolha')} /></Field>
            <Field label="Valor" className="w100" req><NumberInput value={r.valor} onChange={set('valor')} /></Field>
          </div>
          <div className="row">
            <Field label="Observações" className="grow"><TextInput value={r.obs} onChange={set('obs')} maxLength={200} /></Field>
          </div>
        </>
      )}

      {tipo === 'familiares' && (
        <>
          <div className="row">
            <Field label="Nome parente" className="grow" req><TextInput value={r.nome} onChange={set('nome')} maxLength={80} autoFocus /></Field>
            <Field label="Parentesco" className="w170" req><Combo tabela="parentesco" value={r.parentesco} onChange={set('parentesco')} /></Field>
          </div>
          <div className="row">
            <Field label="Sexo" className="w150"><Combo tabela="sexo" value={r.sexo} onChange={set('sexo')} /></Field>
            <Field label="Dt.nascimento" className="w150"><DateInput value={r.dtNascimento} onChange={set('dtNascimento')} /></Field>
            <Field label="Fone" className="grow"><TextInput mask="fone" value={r.fone} onChange={set('fone')} /></Field>
            <Field label="CPF" className="w150"><TextInput mask="cpf" value={r.cpf} onChange={set('cpf')} /></Field>
          </div>
        </>
      )}

      {tipo === 'ocorrencias' && (
        <>
          <div className="row">
            <Field label="Tipo" className="w170" req><Combo tabela="tipoOcorrencia" value={r.tipo} onChange={set('tipo')} /></Field>
            <Field label="Dt.início" className="w150" req><DateInput value={r.dtInicio} onChange={set('dtInicio')} /></Field>
            <Field label="Dt.fim" className="w150"><DateInput value={r.dtFim} onChange={set('dtFim')} /></Field>
            <Field label="Dias" className="w70">
              <NumberInput type="int" readOnly value={r.dtInicio && r.dtFim && r.dtFim >= r.dtInicio ? diffDays(r.dtInicio, r.dtFim) : 0} />
            </Field>
            <Field label="Valor" className="w120"><NumberInput value={r.valor} onChange={set('valor')} /></Field>
          </div>
          <div className="row">
            <Field label="Descrição" className="grow"><TextInput value={r.descricao} onChange={set('descricao')} maxLength={120} /></Field>
          </div>
          {r.tipo === 'R' && <div className="row hint">Reajuste: informe em "Valor" o novo salário total (salário + bônus).</div>}
        </>
      )}
    </Modal>
  );
}

