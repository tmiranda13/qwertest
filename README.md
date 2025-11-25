# Fuel BI Dashboard

Uma aplicação web responsiva para Business Intelligence focada em distribuição de combustíveis.

## 🚀 Características

- **Dashboard Personalizável**: Página inicial customizável com widgets selecionáveis
- **4 Abas Principais**:
  - **Vendas**: Volume, faturamento, preço médio, análise de clientes
  - **Compras**: Gestão de compras, fornecedores, custos de frete
  - **Estoque**: Controle de estoque com VMD e projeção de compras
  - **Custos e Margens**: Análise FIFO, margens e rentabilidade
- **Visualizações Interativas**: Gráficos e tabelas com Recharts
- **Configurações por Aba**: Arquivos .md para fácil atualização
- **Responsivo**: Interface adaptável para desktop, tablet e mobile

## 📋 Tecnologias

- **React** (com Vite)
- **Bootstrap 5** & **React-Bootstrap**
- **Recharts** para gráficos
- **React-Markdown** para configurações

## 🏗️ Estrutura do Projeto

```
fuel-bi/
├── config/                    # Arquivos de configuração por aba
│   ├── vendas.md
│   ├── compras.md
│   ├── estoque.md
│   └── custos-margens.md
├── src/
│   ├── components/
│   │   ├── Home.jsx          # Dashboard personalizável
│   │   └── tabs/             # Componentes das abas
│   │       ├── Vendas.jsx
│   │       ├── Compras.jsx
│   │       ├── Estoque.jsx
│   │       └── CustosMargens.jsx
│   ├── App.jsx               # Componente principal com navegação
│   ├── main.jsx
│   ├── App.css
│   └── index.css
└── package.json
```

## 🛠️ Instalação e Execução

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### Passos

1. **Instalar dependências**:
```bash
cd fuel-bi
npm install
```

2. **Executar em desenvolvimento**:
```bash
npm run dev
```

3. **Acessar a aplicação**:
Abra o navegador em `http://localhost:5173/`

4. **Build para produção**:
```bash
npm run build
```

## 📊 Funcionalidades por Aba

### 1. Vendas
- Volume total e faturamento
- Preço médio de venda
- Análise de clientes (PJ/PF)
- Volume médio MTD
- Projeção de volume
- Breakdown por produto (combustíveis)
- Gráfico de evolução temporal

### 2. Compras
- Volume total de compras
- Faturamento (preço NF)
- Preço médio ponderado
- Análise por fornecedor
- Custo de frete por NF
- Breakdown por produto

### 3. Estoque
- Estoque atual por produto
- Entradas e saídas diárias
- VMD (Venda Média Diária)
- Projeção de necessidade de compra
- Dias de autonomia
- Custo total do estoque
- Alertas de estoque crítico/baixo

### 4. Custos e Margens
- Composição de custo (FIFO)
- Custo médio por produto
- Margem bruta (R$ e %)
- Markup
- Configuração de data de trava
- Evolução de custos
- Análise comparativa de rentabilidade

## 🎨 Personalização do Dashboard

O dashboard inicial (Home) permite que o usuário:
1. Selecione quais widgets deseja visualizar
2. Escolha widgets de qualquer uma das 4 abas
3. As preferências são salvas no localStorage
4. Cada widget possui link direto para a aba completa

## 🔧 Configuração das Abas

Cada aba possui um arquivo de configuração em Markdown na pasta `config/`:

- `vendas.md` - Configuração da aba Vendas
- `compras.md` - Configuração da aba Compras
- `estoque.md` - Configuração da aba Estoque
- `custos-margens.md` - Configuração da aba Custos e Margens

Estes arquivos podem ser editados para atualizar descrições, métricas e visualizações sem alterar o código.

## 🔌 Integração com API (Próximos Passos)

A aplicação está preparada para integração com API. Os pontos de integração estão claramente marcados:

1. **Criar serviço de API** em `src/services/api.js`:
```javascript
// Exemplo de estrutura
export const fetchVendas = async (filters) => {
  // Chamada para API
}
```

2. **Substituir dados mock** nos componentes:
```javascript
// Atualmente: dados mock
const metrics = { volumeTotal: '150.000 L', ... }

// Futuro: dados da API
const [metrics, setMetrics] = useState(null)
useEffect(() => {
  fetchVendas().then(setMetrics)
}, [])
```

3. **Endpoints esperados**:
- `GET /api/vendas` - Dados de vendas
- `GET /api/compras` - Dados de compras
- `GET /api/estoque` - Dados de estoque
- `GET /api/custos-margens` - Dados de custos e margens

## 📱 Responsividade

A aplicação é totalmente responsiva usando o grid system do Bootstrap:
- Desktop: 4 colunas (lg)
- Tablet: 3 colunas (md)
- Mobile: 2 colunas (sm)
- Mobile pequeno: 1 coluna

## 🎯 Próximas Melhorias Sugeridas

1. Integração com API REST
2. Autenticação de usuários
3. Filtros de data/período
4. Exportação de relatórios (PDF/Excel)
5. Temas dark/light mode
6. Notificações em tempo real
7. Histórico e comparações temporais
8. Cache e otimização de performance

## 📄 Licença

Projeto privado - Todos os direitos reservados

## 👥 Suporte

Para suporte e dúvidas, contate a equipe de desenvolvimento.

---

**Versão**: 1.0.0
**Última atualização**: Janeiro 2025
