export function novoFuncionario() {
  return {
    codigo: '', nome: '', apelido: '', situacao: 'A', empresa: '0',
    dtAdmissao: '', dtRescisao: '',
    cc1: '', pcc1: 100, cc2: '', pcc2: 0, cc3: '', pcc3: 0, mapa1: '1', mapa2: '1',
    salario: 0, bonus: 0, encargos: 0, dtUltAjuste: '', pctUltAjuste: 0,
    cep: '', endereco: '', bairro: '', cidade: '', uf: '',
    fone: '', celular: '', dtNascimento: '', escolaridade: '', curso: '',
    sexo: '', estadoCivil: '', nDependentes: 0, planoSaude: '', identidade: '', cpf: '',
    nCarteira: '', serieCarteira: '', pis: '', funcao: '', cbo: '', horario: '',
    banco: '', agencia: '', conta: '', tipoConta: '', iniFerias: '', fimFerias: '',
    obs: '', horasMes: 220, foto: '',
    familiares: [], beneficios: [], ocorrencias: [],
  };
}

// Registro fictício para demonstração
export function funcionarioExemplo() {
  return {
    ...novoFuncionario(),
    codigo: '00298', nome: 'Funcionário Exemplo da Silva', situacao: 'A', empresa: '0',
    dtAdmissao: '2023-10-18', cc1: '101', pcc1: 100,
    salario: 5427.67, bonus: 3694.46, encargos: 35, dtUltAjuste: '2026-05-07', pctUltAjuste: 0,
    cep: '87113-050', endereco: 'Rua Exemplo, 207', bairro: 'Jardim Panorama', cidade: 'Sarandi', uf: 'PR',
    celular: '(45) 99999-0000', dtNascimento: '1978-09-05', escolaridade: 'M', sexo: 'M', estadoCivil: 'C',
    identidade: '1234567', cpf: '529.982.247-25', nCarteira: '0184149', serieCarteira: '2906 PR',
    pis: '120.12345.67-8', funcao: 'Encarregado Geral', cbo: '760605',
    obs: 'Registro - Almeida + MEI\n13º salário e férias sobre o bônus',
    beneficios: [{ codigo: 1, beneficio: '1', descFolha: 'N', valor: 350.1, obs: '' }],
    ocorrencias: [
      ['2026-05-07', 9122.13], ['2026-03-02', 9230.0], ['2025-05-07', 8790.72],
      ['2025-04-01', 8444.27], ['2024-04-01', 8200.31], ['2023-10-01', 8000.0],
    ].map(([d, v]) => ({ tipo: 'R', dtInicio: d, dtFim: d, dias: 0, descricao: 'Reajuste', valor: v })),
  };
}
