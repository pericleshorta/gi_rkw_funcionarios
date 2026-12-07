import { Field, Pair, TextInput, NumberInput, DateInput, Combo } from './Campos.jsx';
import { cpfValido } from '../utils/format.js';

/** Aba "Dados gerais" — campos principais do funcionário */
export default function DadosGerais({ f, set, calc, onBuscarCep, onIrOcorrencias, onIrBeneficios }) {
  const ccInvalido = Math.abs(calc.somaCC - 100) > 0.001;
  const ro = (v, type = 'money') => <NumberInput type={type} readOnly value={v} />;

  return (
    <div className="card">
      <h2 className="card-title">Dados do funcionário</h2>

      <div className="row">
        <Field label="Código" className="w60"><input className="ro" readOnly value={f.codigo} /></Field>
        <Field label="Nome completo" className="grow2" req><TextInput value={f.nome} onChange={set('nome')} maxLength={80} /></Field>
        <Field label="Apelido" className="w130"><TextInput value={f.apelido} onChange={set('apelido')} maxLength={30} /></Field>
        <Field label="Situação" className="w140" req><Combo tabela="situacao" value={f.situacao} onChange={set('situacao')} /></Field>
        <Field label="Empresa" className="w150"><Combo tabela="empresa" value={f.empresa} onChange={set('empresa')} /></Field>
        <Field label="Dt.admissão" className="w150" req><DateInput showDow value={f.dtAdmissao} onChange={set('dtAdmissao')} /></Field>
        <Field label="Tempo" className="w75"><Pair suffix="anos">{ro(calc.tempoAnos, 'dec1')}</Pair></Field>
        <Field label="Dt.rescisão" className="w150"><DateInput showDow value={f.dtRescisao} onChange={set('dtRescisao')} /></Field>
      </div>

      <div className="row">
        {[1, 2, 3].map((n) => (
          <CentroCusto key={n} n={n} f={f} set={set} invalido={ccInvalido} />
        ))}
        <Field label="Mapa simulado 1" className="w130"><Combo tabela="mapa" value={f.mapa1} onChange={set('mapa1')} /></Field>
        <Field label="Mapa simulado 2" className="w130"><Combo tabela="mapa" value={f.mapa2} onChange={set('mapa2')} /></Field>
      </div>

      <div className="row">
        <Field label="Salário" className="w120">
          <Pair button={<button type="button" className="mini" onClick={onIrOcorrencias} title="Histórico de reajustes">📂</button>}>
            <NumberInput value={f.salario} onChange={set('salario')} />
          </Pair>
        </Field>
        <Field label="Bônus" className="w110"><NumberInput value={f.bonus} onChange={set('bonus')} /></Field>
        <Field label="Salário total" className="w110">{ro(calc.salarioTotal)}</Field>
        <Field label="Encargos" className="w75"><Pair suffix="%"><NumberInput type="pct" value={f.encargos} onChange={set('encargos')} /></Pair></Field>
        <Field label="Sal+Bon+Enc" className="w120">{ro(calc.salBonEnc)}</Field>
        <Field label="Dt.último ajuste" className="w150"><DateInput showDow value={f.dtUltAjuste} onChange={set('dtUltAjuste')} /></Field>
        <Field label="%Últ.ajuste" className="w90"><Pair suffix="%"><NumberInput type="pct" value={f.pctUltAjuste} onChange={set('pctUltAjuste')} /></Pair></Field>
        <Field label="Últ.ajuste" className="w90"><Pair suffix="meses">{ro(calc.mesesUltAjuste, 'dec1')}</Pair></Field>
        <Field label="Benefícios" className="w120">
          <Pair button={<button type="button" className="mini" onClick={onIrBeneficios} title="Ver benefícios">📂</button>}>
            {ro(calc.totalBeneficios)}
          </Pair>
        </Field>
      </div>

      <div className="row">
        <Field label="CEP" className="w130">
          <Pair button={<button type="button" className="mini" onClick={onBuscarCep} title="Buscar endereço pelo CEP">🔍</button>}>
            <TextInput mask="cep" value={f.cep} onChange={set('cep')} />
          </Pair>
        </Field>
        <Field label="Endereço" className="grow2"><TextInput value={f.endereco} onChange={set('endereco')} maxLength={100} /></Field>
        <Field label="Bairro" className="grow"><TextInput value={f.bairro} onChange={set('bairro')} maxLength={50} /></Field>
        <Field label="Cidade" className="grow"><TextInput value={f.cidade} onChange={set('cidade')} maxLength={50} /></Field>
        <Field label="UF" className="w45"><TextInput value={f.uf} onChange={(v) => set('uf')(v.toUpperCase())} maxLength={2} /></Field>
      </div>

      <div className="row">
        <Field label="Fone" className="grow"><TextInput mask="fone" value={f.fone} onChange={set('fone')} /></Field>
        <Field label="Celular" className="grow"><TextInput mask="fone" value={f.celular} onChange={set('celular')} /></Field>
        <Field label="Dt.nascimento" className="w150"><DateInput showDow value={f.dtNascimento} onChange={set('dtNascimento')} /></Field>
        <Field label="Escolaridade" className="w170"><Combo tabela="escolaridade" value={f.escolaridade} onChange={set('escolaridade')} /></Field>
        <Field label="Curso" className="grow"><TextInput value={f.curso} onChange={set('curso')} maxLength={60} /></Field>
      </div>

      <div className="row">
        <Field label="Sexo" className="w150"><Combo tabela="sexo" value={f.sexo} onChange={set('sexo')} /></Field>
        <Field label="Estado civil" className="w150"><Combo tabela="estadoCivil" value={f.estadoCivil} onChange={set('estadoCivil')} /></Field>
        <Field label="NºDepend." className="w80"><NumberInput type="int" value={f.nDependentes} onChange={set('nDependentes')} /></Field>
        <Field label="Plano saúde" className="w170"><Combo tabela="planoSaude" value={f.planoSaude} onChange={set('planoSaude')} /></Field>
        <Field label="Identidade" className="grow"><TextInput value={f.identidade} onChange={set('identidade')} maxLength={20} /></Field>
        <Field label="CPF" className="grow">
          <TextInput mask="cpf" value={f.cpf} onChange={set('cpf')} invalid={f.cpf.length === 14 && !cpfValido(f.cpf)} />
        </Field>
      </div>

      <div className="row">
        <Field label="NºCarteira" className="w120"><TextInput value={f.nCarteira} onChange={set('nCarteira')} maxLength={15} /></Field>
        <Field label="Série carteira" className="w100"><TextInput value={f.serieCarteira} onChange={set('serieCarteira')} maxLength={10} /></Field>
        <Field label="Nº PIS" className="w120"><TextInput mask="pis" value={f.pis} onChange={set('pis')} /></Field>
        <Field label="Função" className="grow"><TextInput value={f.funcao} onChange={set('funcao')} maxLength={50} /></Field>
        <Field label="CBO" className="w100"><TextInput value={f.cbo} onChange={set('cbo')} maxLength={7} /></Field>
        <Field label="Horário trabalho" className="grow"><TextInput value={f.horario} onChange={set('horario')} maxLength={60} /></Field>
      </div>

      <div className="row">
        <Field label="Banco" className="grow"><TextInput value={f.banco} onChange={set('banco')} maxLength={40} /></Field>
        <Field label="Nro agência" className="w100"><TextInput value={f.agencia} onChange={set('agencia')} maxLength={10} /></Field>
        <Field label="Nro conta" className="w120"><TextInput value={f.conta} onChange={set('conta')} maxLength={20} /></Field>
        <Field label="Tipo conta" className="w140"><Combo tabela="tipoConta" value={f.tipoConta} onChange={set('tipoConta')} /></Field>
        <Field label="Ini próx.férias" className="w130"><DateInput value={f.iniFerias} onChange={set('iniFerias')} /></Field>
        <Field label="Fim próx.férias" className="w130"><DateInput value={f.fimFerias} onChange={set('fimFerias')} /></Field>
        <Field label="Dias férias" className="w80"><Pair suffix="dias">{ro(calc.diasFerias, 'int')}</Pair></Field>
      </div>

      <div className="row">
        <Field label={`Obs (${(f.obs || '').length} de 600)`} className="grow">
          <textarea rows={3} maxLength={600} value={f.obs} onChange={(e) => set('obs')(e.target.value)} />
        </Field>
      </div>
    </div>
  );
}

function CentroCusto({ n, f, set, invalido }) {
  return (
    <>
      <Field label={`Centro custo #${n}`} className="grow"><Combo tabela="centroCusto" value={f[`cc${n}`]} onChange={set(`cc${n}`)} /></Field>
      <Field label={`%CC${n}`} className="w90">
        <Pair suffix="%"><NumberInput type="pct" value={f[`pcc${n}`]} onChange={set(`pcc${n}`)} invalid={invalido} /></Pair>
      </Field>
    </>
  );
}
