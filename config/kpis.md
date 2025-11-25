# KPIs (Key Performance Indicators)

## Descrição
Configuração de indicadores-chave de performance para acompanhamento estratégico do negócio.

## Objetivo
Definir metas e targets para os principais indicadores do posto de combustíveis, permitindo comparação entre desempenho real e objetivos estabelecidos.

## Indicadores Configuráveis

### 1. Volume e Margem por Produto

Define metas individuais para cada tipo de combustível:

#### Gasolina Comum
- **Meta de Volume Mensal**: Volume em litros esperado de vendas no mês
- **Meta de Margem Bruta**: Percentual de margem desejado

#### Gasolina Aditivada
- **Meta de Volume Mensal**: Volume em litros esperado de vendas no mês
- **Meta de Margem Bruta**: Percentual de margem desejado

#### Etanol
- **Meta de Volume Mensal**: Volume em litros esperado de vendas no mês
- **Meta de Margem Bruta**: Percentual de margem desejado

#### Diesel S10
- **Meta de Volume Mensal**: Volume em litros esperado de vendas no mês
- **Meta de Margem Bruta**: Percentual de margem desejado

#### Diesel S500
- **Meta de Volume Mensal**: Volume em litros esperado de vendas no mês
- **Meta de Margem Bruta**: Percentual de margem desejado

### 2. Lucro Bruto por Produto

Meta de lucro bruto mensal (em R$) para cada produto:
- Gasolina Comum
- Gasolina Aditivada
- Etanol
- Diesel S10
- Diesel S500

**Cálculo**: Lucro Bruto = (Preço de Venda - Custo) × Volume Vendido

### 3. Mix de Gasolina Aditivada

Percentual desejado de participação da Gasolina Aditivada no mix total de gasolinas.

**Fórmula**: Mix (%) = (Volume Gasolina Aditivada / Volume Total de Gasolinas) × 100

**Importância**:
- Gasolina aditivada geralmente possui margem maior
- Aumentar o mix pode melhorar a rentabilidade geral
- Permite estratégias de precificação e promoção direcionadas

### 4. Volume de Lubrificante

Meta mensal de volume de lubrificantes (em litros).

**Importância**:
- Produto complementar de alta margem
- Diversificação de receita
- Fidelização de clientes

## Uso dos KPIs

Os KPIs configurados nesta aba serão utilizados em toda a aplicação para:

1. **Comparações**: Real vs. Meta em dashboards e gráficos
2. **Alertas**: Notificações quando metas não são atingidas
3. **Análises**: Performance histórica e tendências
4. **Planejamento**: Base para decisões estratégicas

## Armazenamento

- **Local**: As configurações são salvas no localStorage do navegador
- **Futuro (API)**: Sincronização com backend para acesso multi-usuário e histórico

## Boas Práticas

1. **Revise Mensalmente**: Ajuste as metas conforme mudanças no mercado
2. **Seja Realista**: Metas desafiadoras mas alcançáveis motivam a equipe
3. **Monitore Regularmente**: Use os dashboards para acompanhamento diário
4. **Analise Desvios**: Entenda os motivos quando não atingir as metas

## Exemplos de Metas

### Posto de Pequeno Porte
- Volume Total: 150.000 L/mês
- Margem Média: 20-25%
- Mix Aditivada: 25-30%

### Posto de Médio Porte
- Volume Total: 300.000 L/mês
- Margem Média: 22-28%
- Mix Aditivada: 30-35%

### Posto de Grande Porte
- Volume Total: 500.000+ L/mês
- Margem Média: 25-30%
- Mix Aditivada: 35-40%
