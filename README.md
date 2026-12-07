# gi_rkw · Cadastro de Funcionários (React)

Tela de cadastro de funcionários em React puro (sem bibliotecas de UI), base para o custo de máquina do gi_rkw.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # gera a pasta dist/
```

## Estrutura

```
src/
  CadastroFuncionarios.jsx   tela principal (estado, navegação, salvar/excluir, sub-cadastros)
  components/
    DadosGerais.jsx          aba "Dados gerais"
    CustoResumo.jsx          cards de composição do custo de máquina
    DataGrid.jsx             grade com Alterar / Excluir / ◀ ▶ / Adicionar
    SubModais.jsx            modais de Benefício, Familiar e Ocorrência (+ validações)
    Modal.jsx                modal base (<dialog>)
    Campos.jsx               Field, Pair, TextInput (máscaras), NumberInput (pt-BR), DateInput, Combo
    Foto.jsx                 upload/redimensionamento da foto
  api/funcionariosApi.js     camada de dados  ← TROCAR pelo backend
  data/lookups.js            tabelas auxiliares (situação, centros de custo…) ← carregar do backend
  data/modelo.js             estrutura do funcionário + registro de exemplo
  utils/calculos.js          calcularCustos(): regras de custo (função pura)
  utils/format.js            formatação, datas, máscaras, validação de CPF
  funcionarios.css           estilos (padrão visual do sistema)
```

## Integração

1. **Backend**: em `src/api/funcionariosApi.js`, substitua o uso de `localStorage` pelos `fetch` já comentados
   (`GET/POST/PUT/DELETE /api/funcionarios`). O JSON trafegado é o objeto de `data/modelo.js`
   (com `familiares`, `beneficios` e `ocorrencias` aninhados).
2. **Tabelas auxiliares**: `data/lookups.js` traz valores de exemplo; carregue os reais do banco.
3. **Embutir em outra aplicação React**: importe o componente e o CSS:
   ```jsx
   import CadastroFuncionarios from './CadastroFuncionarios.jsx';
   import './funcionarios.css';
   <CadastroFuncionarios onVoltar={() => navigate('/funcionarios')} codigoInicial="00298" />
   ```

## Regras de cálculo (`utils/calculos.js`)

| Campo           | Fórmula                                          |
|-----------------|--------------------------------------------------|
| Salário total   | Salário + Bônus                                  |
| Sal+Bon+Enc     | Salário total + Salário × %Encargos              |
| Custo mensal    | Sal+Bon+Enc + Σ Benefícios                       |
| Custo/hora      | Custo mensal ÷ Horas/mês (padrão 220)            |
| Rateio por CC   | Custo mensal × %CC (soma dos %CC deve ser 100%)  |
| Tempo           | anos entre admissão e rescisão (ou hoje)         |
| Últ.ajuste      | meses desde a data do último ajuste              |

Ao lançar uma ocorrência de **Reajuste** (a mais recente), a tela oferece atualizar o salário base
(mantendo o bônus), a data e o % do último ajuste.
