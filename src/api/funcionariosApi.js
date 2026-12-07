import { funcionarioExemplo } from '../data/modelo.js';

/**
 * Camada de dados. Hoje usa localStorage para a tela funcionar sozinha.
 * Para integrar ao gi_rkw, troque o corpo de cada função pelo fetch indicado.
 */
const KEY = 'gi_rkw.funcionarios';
const BASE_URL = '/api/funcionarios';
const ler = () => JSON.parse(localStorage.getItem(KEY) || 'null');
const gravar = (lista) => localStorage.setItem(KEY, JSON.stringify(lista));

export async function listarFuncionarios() {
  // return (await fetch(BASE_URL)).json();
  let lista = ler();
  if (!lista) gravar((lista = [funcionarioExemplo()]));
  return lista;
}

export async function salvarFuncionario(func) {
  // const r = await fetch(func.codigo ? `${BASE_URL}/${func.codigo}` : BASE_URL, {
  //   method: func.codigo ? 'PUT' : 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(func),
  // });
  // if (!r.ok) throw new Error(await r.text());
  // return r.json();
  const lista = await listarFuncionarios();
  const f = structuredClone(func);
  if (!f.codigo) f.codigo = String(Math.max(0, ...lista.map((x) => +x.codigo || 0)) + 1).padStart(5, '0');
  const i = lista.findIndex((x) => x.codigo === f.codigo);
  if (i >= 0) lista[i] = f; else lista.push(f);
  gravar(lista);
  return f;
}

export async function excluirFuncionario(codigo) {
  // await fetch(`${BASE_URL}/${codigo}`, { method: 'DELETE' });
  gravar((await listarFuncionarios()).filter((x) => x.codigo !== codigo));
}

export async function buscarCep(cep) {
  const r = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, '')}/json/`);
  const j = await r.json();
  if (j.erro) throw new Error('CEP não encontrado.');
  return j;
}
