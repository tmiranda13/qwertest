# Aba Lubrificantes

## Descrição
Gestão completa de lubrificantes do posto, consolidando informações de vendas, compras, estoque e rentabilidade em uma única visualização.

## Indicadores Principais

### Vendas
- Volume total vendido (litros/mês)
- Faturamento por produto
- Performance vs meta de vendas
- Ticket médio por venda
- Mix de produtos (participação percentual)

### Compras
- Volume comprado por produto
- Custo médio ponderado
- Variação de custo vs período anterior
- Fornecedores principais
- Custo total de compras

### Estoque
- Estoque atual por produto
- VMD (Venda Média Diária)
- Dias de autonomia
- Alertas de ruptura (< 3 dias)
- Produtos com necessidade de reposição

### Margens e Rentabilidade
- Margem bruta por produto (%)
- Lucro bruto em R$
- Evolução de margem ao longo do tempo
- Comparativo de rentabilidade entre produtos

## Produtos Gerenciados
- Óleos automotivos (5W-30, 10W-40, 15W-40, 20W-50)
- Fluido de transmissão
- Fluido de freio
- Aditivo de radiador
- Outros lubrificantes especiais

## Visualizações
1. **Tabela Diagnóstico**: Visão consolidada de todos os produtos com status visual
2. **Evolução de Vendas**: Gráfico de linha mostrando tendência de vendas dos principais produtos
3. **Participação por Produto**: Pizza mostrando mix de vendas
4. **Evolução de Margem**: Acompanhamento da margem bruta ao longo do tempo
5. **Lucro Bruto**: Comparativo de rentabilidade entre produtos

## KPIs de Atenção
- Margem mínima esperada: 40%
- Dias mínimos de autonomia: 5 dias
- Meta de vendas: Configurável na aba KPIs
- Variação de custo aceitável: < 5%

## Integração com API
Quando a API for implementada, os dados serão atualizados automaticamente considerando:
- Vendas do sistema de gestão do posto
- Notas fiscais de compra
- Movimentações de estoque em tempo real
- Precificação dinâmica
