# Custos e Margens

## Descrição
Análise de composição de custos e margens por produto utilizando método FIFO (First In, First Out).

## Observações Importantes
- Método de custeio: **FIFO**
- Necessário definir uma **data de trava** (baseline)
- A partir da data de trava, o sistema calcula o custo baseado nas entradas e saídas
- Custo do produto no estoque na data de trava servirá como ponto de partida

## Métricas por Produto

### Composição do Custo (FIFO)
Estrutura de custos baseada na ordem de entrada dos produtos:
- Custo do Produto (preço de compra)
- Custo do Frete
- Impostos (se aplicável)
- **Custo Total Unitário**

### Custo Médio Atual
Custo médio do produto em estoque calculado pelo método FIFO.

### Preço de Venda
Preço médio de venda do produto.

### Margem Bruta
- Cálculo: (Preço de Venda - Custo Total) / Preço de Venda × 100
- Margem em R$ por litro
- Margem percentual

### Markup
- Cálculo: (Preço de Venda - Custo Total) / Custo Total × 100

## Configuração Inicial

### Data de Trava
Data a partir da qual o sistema iniciará o cálculo FIFO.
- **Formato**: DD/MM/AAAA
- **Padrão**: A definir pelo usuário

### Estoque Inicial (na data de trava)
Para cada produto, registrar:
- Volume em estoque
- Custo unitário na data

## Produtos
- Gasolina Comum
- Gasolina Aditivada
- Etanol
- Diesel S10
- Diesel S500

## Visualizações
- Evolução do custo médio FIFO por produto
- Comparativo de margem por produto
- Gráfico de Preço de Venda vs. Custo
- Análise de rentabilidade por produto
