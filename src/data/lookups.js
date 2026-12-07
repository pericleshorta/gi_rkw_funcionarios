// Tabelas auxiliares (código → descrição).
// Em produção, carregue do backend do gi_rkw (ex.: GET /api/centros-custo).
export const LOOKUPS = {
  situacao:       { A: 'Ativo', I: 'Inativo', F: 'Férias', L: 'Afastado', D: 'Demitido' },
  empresa:        { 0: 'Almeida', 1: 'Empresa 1', 2: 'Empresa 2' },
  centroCusto:    { 101: 'Administração', 102: 'Comercial', 201: 'Produção', 202: 'Manutenção', 301: 'Expedição' },
  mapa:           { 1: 'Manter', 2: 'Reajustar', 3: 'Excluir' },
  escolaridade:   { F: 'Fundamental', M: 'Médio', T: 'Técnico', S: 'Superior', P: 'Pós-graduação' },
  sexo:           { M: 'Masculino', F: 'Feminino' },
  estadoCivil:    { S: 'Solteiro', C: 'Casado', D: 'Divorciado', V: 'Viúvo', U: 'União estável' },
  planoSaude:     { 1: 'Unimed Básico', 2: 'Unimed Especial', 3: 'Odontológico' },
  tipoConta:      { C: 'Corrente', P: 'Poupança', S: 'Salário' },
  beneficio:      { 1: 'Alimentação', 2: 'Vale transporte', 3: 'Plano de saúde', 4: 'Seguro de vida', 5: 'Cesta básica' },
  simNao:         { S: 'Sim', N: 'Não' },
  parentesco:     { C: 'Cônjuge', F: 'Filho(a)', P: 'Pai', M: 'Mãe', O: 'Outro' },
  tipoOcorrencia: { R: 'Reajuste', F: 'Férias', A: 'Atestado', X: 'Afastamento', D: 'Advertência', O: 'Outros' },
};

export const desc = (tabela, codigo) => LOOKUPS[tabela]?.[codigo] ?? '';
