# Aba Financeiro

## Descrição
Análise financeira completa do posto, baseada no Demonstrativo de Resultados (DRE). Permite visualizar receitas, custos, despesas e lucratividade com comparativos mensais e anuais.

## Estrutura do DRE

### Receitas
- **Receita Bruta**: Total de vendas antes de deduções
- **(-) Descontos**: Descontos concedidos a clientes
- **= Vendas Líquidas**: Receita após descontos

### Custos
- **CMV (Custo de Mercadoria Vendida)**: Custo dos combustíveis e produtos vendidos
- **= Lucro Bruto**: Vendas - CMV

### Despesas Operacionais
- **2.03.01 - Despesas com Pessoal**: Salários, INSS, FGTS, vale alimentação, rescisões
- **2.03.02 - Despesas Operacionais**: Energia, manutenção, software, propaganda, água, internet
- **2.03.03 - Despesas Tributárias**: ICMS e outros impostos
- **2.03.04 - Despesas Ambientais**: Licenças e conformidades ambientais
- **2.03.05 - Despesas com Segurança**: Seguros diversos
- **2.03.11 - Despesas Financeiras**: Taxas de transação, descontos financeiros

### Resultado
- **= Resultado Líquido**: Lucro Bruto - Total de Despesas

## Indicadores-Chave

### Margens
- **Margem Bruta**: (Lucro Bruto / Vendas) × 100
- **Margem Líquida**: (Resultado Líquido / Vendas) × 100

### Controle de Custos
- Percentual de cada categoria de despesa sobre o total
- Evolução mensal de despesas
- Comparativo mês a mês e ano a ano

## Visualizações
1. **DRE Resumido**: Tabela com estrutura completa do demonstrativo
2. **Evolução Financeira**: Gráfico combinado de receita, lucro bruto e resultado
3. **Composição de Despesas**: Pizza mostrando distribuição de gastos
4. **Evolução das Margens**: Linha mostrando margens bruta e líquida ao longo do tempo
5. **Controle de Despesas**: Barras comparativas mensais

## Filtros Disponíveis
- Seleção de ano
- Seleção de mês
- Modo de comparação (Mês a Mês / Ano a Ano)

## Alertas
- Despesas com pessoal acima de 60% do total: Alerta
- Margem bruta abaixo de 10%: Crítico
- Variação de despesas acima de 15% mês a mês: Atenção

## Integração com API
Quando a API for implementada, os dados serão importados automaticamente do sistema contábil/ERP, permitindo:
- Upload de arquivos XLSX do DRE
- Sincronização automática com software de gestão
- Histórico completo para análises de longo prazo
