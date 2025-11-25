# Estoque

## Descrição
Controle de estoque de combustíveis com projeção de necessidade de compra.

## Métricas por Produto

### Estoque Atual
Volume atual em estoque considerando entradas e saídas do dia.

### Entradas do Dia
Volume de combustível recebido no dia atual.

### Saídas do Dia
Volume de combustível vendido/consumido no dia atual.

### VMD (Venda Média Diária)
Média de volume de vendas por dia, calculada com base no histórico.

### Projeção de Necessidade de Compra
Estimativa de quando será necessário realizar nova compra com base na VMD.
- Cálculo: Estoque Atual / VMD = Dias de Autonomia

### Custo Total do Estoque
Valor total do estoque atual baseado no custo de aquisição.

## Produtos Monitorados
- Gasolina Comum
- Gasolina Aditivada
- Etanol
- Diesel S10
- Diesel S500

## Alertas
- Estoque crítico (< 3 dias de autonomia)
- Estoque baixo (< 7 dias de autonomia)
- Estoque adequado (> 7 dias de autonomia)

## Visualizações
- Gráfico de evolução de estoque por produto
- Indicadores de dias de autonomia
- Projeção de ruptura de estoque
- Custo do estoque por produto
