import { useCallback, useEffect, useMemo, useState } from 'react';
import DadosGerais from './components/DadosGerais.jsx';
import CustoResumo from './components/CustoResumo.jsx';
import DataGrid from './components/DataGrid.jsx';
import Foto from './components/Foto.jsx';
import SubModal from './components/SubModais.jsx';
import { listarFuncionarios, salvarFuncionario, excluirFuncionario, buscarCep } from './api/funcionariosApi.js';
import { novoFuncionario } from './data/modelo.js';
import { desc } from './data/lookups.js';
import { calcularCustos } from './utils/calculos.js';
import { cpfValido, fmtDate, fmtMoney, FMT } from './utils/format.js';

const ordenarOcorrencias = (lista) => [...lista].sort((a, b) => (b.dtInicio || '').localeCompare(a.dtInicio || ''));

function validar(f, calc) {
  if (!f.nome.trim()) return 'Informe o nome completo.';
  if (!desc('situacao', f.situacao)) return 'Informe uma situação válida.';
  if (!f.dtAdmissao) return 'Informe a data de admissão.';
  if (f.dtRescisao && f.dtRescisao < f.dtAdmissao) return 'Data de rescisão anterior à admissão.';
  if (f.cpf && !cpfValido(f.cpf)) return 'CPF inválido.';
  if (Math.abs(calc.somaCC - 100) > 0.001)
    return `A soma dos % de centro de custo deve ser 100% (atual ${FMT.pct.format(calc.somaCC)}%).`;
  if ([1, 2, 3].some((n) => +f[`pcc${n}`] > 0 && !f[`cc${n}`])) return 'Informe o centro de custo para cada % preenchido.';
  return '';
}

/**
 * Tela de Cadastro de Funcionários do gi_rkw.
 * Props opcionais para integração:
 *  - onVoltar(): ação do link "Voltar à listagem"
 *  - codigoInicial: abre direto no funcionário informado
 */
export default function CadastroFuncionarios({ onVoltar, codigoInicial }) {
  const [lista, setLista] = useState([]);
  const [idx, setIdx] = useState(-1);
  const [f, setF] = useState(novoFuncionario);
  const [sujo, setSujo] = useState(false);
  const [aba, setAba] = useState('dados');
  const [status, setStatus] = useState({ msg: '', erro: false });
  const [selecao, setSelecao] = useState({ familiares: -1, beneficios: -1, ocorrencias: -1 });
  const [modal, setModal] = useState(null); // { tipo, index }
  const [pesquisa, setPesquisa] = useState('');

  const calc = useMemo(() => calcularCustos(f), [f]);

  /* ---------- helpers ---------- */
  const avisar = useCallback((msg, erro = false) => setStatus({ msg, erro }), []);
  useEffect(() => {
    if (!status.msg) return;
    const t = setTimeout(() => setStatus({ msg: '', erro: false }), 4000);
    return () => clearTimeout(t);
  }, [status]);

  const set = useCallback((campo) => (valor) => {
    setF((x) => ({ ...x, [campo]: valor }));
    setSujo(true);
  }, []);

  const carregar = (func, i) => {
    setF(structuredClone(func));
    setIdx(i);
    setSujo(false);
    setSelecao({
      familiares: func.familiares.length ? 0 : -1,
      beneficios: func.beneficios.length ? 0 : -1,
      ocorrencias: func.ocorrencias.length ? 0 : -1,
    });
  };
  const podeSair = () => !sujo || window.confirm('Existem alterações não salvas. Descartar?');

  /* ---------- carga inicial ---------- */
  useEffect(() => {
    listarFuncionarios().then((l) => {
      setLista(l);
      const i = codigoInicial ? l.findIndex((x) => x.codigo === codigoInicial) : 0;
      if (l.length && i >= 0) carregar(l[i], i);
    });
  }, [codigoInicial]);

  /* ---------- avisa ao sair da página com alterações ---------- */
  useEffect(() => {
    const h = (e) => { if (sujo) e.preventDefault(); };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [sujo]);

  /* ---------- ações do registro ---------- */
  const irPara = (i) => {
    if (!lista.length || !podeSair()) return;
    const n = Math.max(0, Math.min(lista.length - 1, i));
    carregar(lista[n], n);
  };
  const novo = () => {
    if (!podeSair()) return;
    carregar(novoFuncionario(), -1);
    setAba('dados');
  };
  const salvar = async () => {
    const erro = validar(f, calc);
    if (erro) return avisar(erro, true);
    try {
      const salvo = await salvarFuncionario(f);
      const l = await listarFuncionarios();
      setLista(l);
      carregar(salvo, l.findIndex((x) => x.codigo === salvo.codigo));
      avisar(`Funcionário ${salvo.codigo} salvo.`);
    } catch (e) {
      avisar(`Erro ao salvar: ${e.message}`, true);
    }
  };
  const excluir = async () => {
    if (idx < 0 || !window.confirm(`Excluir o funcionário ${f.codigo} - ${f.nome}?`)) return;
    await excluirFuncionario(f.codigo);
    const l = await listarFuncionarios();
    setLista(l);
    if (l.length) { const n = Math.min(idx, l.length - 1); carregar(l[n], n); } else carregar(novoFuncionario(), -1);
    avisar('Funcionário excluído.');
  };
  const cancelar = () => {
    if (idx >= 0) carregar(lista[idx], idx); else carregar(novoFuncionario(), -1);
    avisar('Alterações descartadas.');
  };
  const pesquisar = (texto) => {
    const q = texto.toLowerCase().trim();
    if (!q) return;
    const cod = q.split(' - ')[0];
    const soDig = q.replace(/\D/g, '');
    const i = lista.findIndex((x) => x.codigo === cod || x.nome.toLowerCase().includes(q) || (soDig && x.cpf.replace(/\D/g, '') === soDig));
    if (i >= 0) { irPara(i); setPesquisa(''); } else avisar('Nenhum funcionário encontrado.', true);
  };
  const onBuscarCep = async () => {
    if (f.cep.replace(/\D/g, '').length !== 8) return avisar('CEP deve ter 8 dígitos.', true);
    try {
      const r = await buscarCep(f.cep);
      setF((x) => ({ ...x, endereco: r.logradouro || x.endereco, bairro: r.bairro || x.bairro, cidade: r.localidade || x.cidade, uf: r.uf || x.uf }));
      setSujo(true);
    } catch (e) {
      avisar(e.message || 'Não foi possível consultar o CEP.', true);
    }
  };

  /* Ctrl+S salva */
  useEffect(() => {
    const h = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); salvar(); }
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  });

  /* ---------- sub-cadastros (familiares, benefícios, ocorrências) ---------- */
  const abrirModal = (tipo, index = -1) => {
    if (index === undefined || index === null) index = -1;
    setModal({ tipo, index });
  };
  const alterarSel = (tipo) => (i) => {
    const n = typeof i === 'number' ? i : selecao[tipo];
    if (n < 0) return avisar('Selecione um registro.', true);
    abrirModal(tipo, n);
  };
  const excluirSel = (tipo) => () => {
    const n = selecao[tipo];
    if (n < 0 || !window.confirm('Excluir o registro selecionado?')) return;
    const rows = f[tipo].filter((_, i) => i !== n);
    setF((x) => ({ ...x, [tipo]: rows }));
    setSelecao((s) => ({ ...s, [tipo]: Math.min(n, rows.length - 1) }));
    setSujo(true);
  };
  const salvarSub = (reg) => {
    const { tipo, index } = modal;
    let rows = [...f[tipo]];
    if (index >= 0) rows[index] = reg;
    else {
      if (tipo === 'beneficios') reg.codigo = Math.max(0, ...rows.map((b) => +b.codigo || 0)) + 1;
      rows.push(reg);
    }
    if (tipo === 'ocorrencias') rows = ordenarOcorrencias(rows);

    let novoF = { ...f, [tipo]: rows };
    if (tipo === 'ocorrencias' && reg.tipo === 'R') novoF = aplicarReajuste(novoF, reg);

    setF(novoF);
    setSelecao((s) => ({ ...s, [tipo]: rows.indexOf(reg) }));
    setSujo(true);
    setModal(null);
  };

  /* Reajuste mais recente lançado nas ocorrências pode atualizar salário e dados do último ajuste */
  function aplicarReajuste(func, oc) {
    const maisRecente = ordenarOcorrencias(func.ocorrencias.filter((o) => o.tipo === 'R'))[0];
    if (maisRecente !== oc || !(oc.valor > 0)) return func;
    const totalAnterior = (+func.salario || 0) + (+func.bonus || 0);
    const ok = window.confirm(
      `Aplicar este reajuste ao cadastro?\n\nSalário total atual: ${fmtMoney(totalAnterior)}\n` +
      `Novo salário total: ${fmtMoney(oc.valor)}\n\nO salário base será ajustado (bônus mantido).`
    );
    if (!ok) return func;
    return {
      ...func,
      salario: Math.max(0, oc.valor - (+func.bonus || 0)),
      dtUltAjuste: oc.dtInicio,
      pctUltAjuste: totalAnterior ? (oc.valor / totalAnterior - 1) * 100 : 0,
    };
  }

  const funcLabel = `${f.codigo || '(novo)'}-${f.nome}`;
  const gridProps = (tipo) => ({
    rows: f[tipo],
    selected: selecao[tipo],
    onSelect: (i) => setSelecao((s) => ({ ...s, [tipo]: i })),
    onIncluir: () => abrirModal(tipo),
    onAlterar: alterarSel(tipo),
    onExcluir: excluirSel(tipo),
  });

  const COLS = {
    familiares: [
      { label: 'Funcionário', render: () => funcLabel },
      { label: 'Nome parente', render: (r) => r.nome },
      { label: 'Parentesco', render: (r) => desc('parentesco', r.parentesco) },
      { label: 'Sexo', render: (r) => desc('sexo', r.sexo) },
      { label: 'Dt.nasc.', render: (r) => fmtDate(r.dtNascimento) },
      { label: 'Fone', render: (r) => r.fone },
    ],
    beneficios: [
      { label: 'Funcionário', render: () => funcLabel },
      { label: 'Benefício', render: (r) => desc('beneficio', r.beneficio) },
      { label: 'Desc.folha', render: (r) => desc('simNao', r.descFolha) },
      { label: 'Valor', right: true, render: (r) => fmtMoney(r.valor) },
    ],
    ocorrencias: [
      { label: 'Tipo', render: (r) => desc('tipoOcorrencia', r.tipo) || r.tipo },
      { label: 'Cód.funcionário', render: () => funcLabel },
      { label: 'Dt.início', render: (r) => fmtDate(r.dtInicio) },
      { label: 'Dt.fim', render: (r) => fmtDate(r.dtFim) },
      { label: 'Dias', right: true, render: (r) => r.dias ?? 0 },
      { label: 'Descrição', render: (r) => r.descricao },
      { label: 'Valor', right: true, render: (r) => fmtMoney(r.valor) },
    ],
  };

  /* ---------- render ---------- */
  return (
    <div className="app">
      <header className="page-head">
        <a href="#" className="back" onClick={(e) => { e.preventDefault(); if (podeSair()) (onVoltar ? onVoltar() : window.history.back()); }}>
          ← Voltar à listagem
        </a>
        <h1>Cadastro de Funcionários</h1>
      </header>

      <div className="toolbar">
        <button type="button" className="btn-add" onClick={novo}>Adicionar</button>
        <button type="button" className="btn-pri" onClick={salvar}>Salvar</button>
        <button type="button" className="btn-out" onClick={excluir} disabled={idx < 0}>Excluir</button>
        <button type="button" className="btn-out" onClick={cancelar}>Cancelar</button>
        <span className="sep" />
        <button type="button" id="btnPrimeiro" title="Primeiro" onClick={() => irPara(0)}>⏮</button>
        <button type="button" id="btnAnterior" title="Anterior" onClick={() => irPara(idx < 0 ? lista.length - 1 : idx - 1)}>◀</button>
        <span className="nav-info">{idx >= 0 ? `${idx + 1} / ${lista.length}` : `novo / ${lista.length}`}</span>
        <button type="button" id="btnProximo" title="Próximo" onClick={() => irPara(idx + 1)}>▶</button>
        <button type="button" id="btnUltimo" title="Último" onClick={() => irPara(lista.length - 1)}>⏭</button>
        <span className="sep" />
        <input
          type="search"
          placeholder="Pesquisar por código, nome, CPF…"
          list="listaPesquisa"
          value={pesquisa}
          onChange={(e) => {
            const v = e.target.value;
            setPesquisa(v);
            if (lista.some((x) => `${x.codigo} - ${x.nome}` === v)) pesquisar(v); // item escolhido na lista
          }}
          onKeyDown={(e) => e.key === 'Enter' && pesquisar(pesquisa)}
        />
        <datalist id="listaPesquisa">
          {lista.map((x) => <option key={x.codigo} value={`${x.codigo} - ${x.nome}`} />)}
        </datalist>
        <span className={`status ${status.erro ? 'err' : ''}`}>{status.msg}</span>
      </div>

      <nav className="tabs">
        <button type="button" className={`tab ${aba === 'dados' ? 'active' : ''}`} onClick={() => setAba('dados')}>Dados gerais</button>
        <button type="button" className={`tab ${aba === 'ocorrencias' ? 'active' : ''}`} onClick={() => setAba('ocorrencias')}>Ocorrências</button>
      </nav>

      <form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
        {aba === 'dados' && (
          <section className="tab-page active">
            <DadosGerais
              f={f}
              set={set}
              calc={calc}
              onBuscarCep={onBuscarCep}
              onIrOcorrencias={() => setAba('ocorrencias')}
              onIrBeneficios={() => document.getElementById('gridBeneficios')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            />

            <CustoResumo calc={calc} horasMes={f.horasMes} onHorasMes={set('horasMes')} />

            <div className="sub-area">
              <div className="sub card"><DataGrid titulo="Familiares" columns={COLS.familiares} {...gridProps('familiares')} /></div>
              <div className="sub card"><DataGrid titulo="Benefícios" id="gridBeneficios" columns={COLS.beneficios} {...gridProps('beneficios')} /></div>
              <Foto value={f.foto} onChange={set('foto')} />
            </div>
          </section>
        )}

        {aba === 'ocorrencias' && (
          <section className="tab-page active">
            <div className="card">
              <DataGrid titulo="Ocorrências" tall columns={COLS.ocorrencias} {...gridProps('ocorrencias')} />
            </div>
          </section>
        )}
      </form>

      {modal && (
        <SubModal
          key={`${modal.tipo}-${modal.index}`}
          tipo={modal.tipo}
          inicial={modal.index >= 0 ? f[modal.tipo][modal.index] : {}}
          funcionario={f}
          onCancel={() => setModal(null)}
          onSave={salvarSub}
        />
      )}
    </div>
  );
}
