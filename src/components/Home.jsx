import { useState, useEffect } from 'react'
import { Row, Col, Card, Button, Modal, Form, Table, Badge } from 'react-bootstrap'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Home = ({ onTabChange }) => {
  // Available widgets from each tab
  const availableWidgets = [
    // Vendas widgets
    { id: 'vendas-table', tab: 'Vendas', title: 'Desempenho de Vendas por Produto', type: 'table', size: 'medium' },
    { id: 'vendas-volume', tab: 'Vendas', title: 'Volume Total de Vendas', type: 'metric', size: 'small' },
    { id: 'vendas-faturamento', tab: 'Vendas', title: 'Faturamento', type: 'metric', size: 'small' },
    { id: 'vendas-evolucao', tab: 'Vendas', title: 'Evolução de Volume', type: 'chart', size: 'medium' },

    // Compras widgets
    { id: 'compras-table', tab: 'Compras', title: 'Análise de Compras por Produto', type: 'table', size: 'medium' },
    { id: 'compras-volume', tab: 'Compras', title: 'Volume Total de Compras', type: 'metric', size: 'small' },
    { id: 'compras-custo', tab: 'Compras', title: 'Custo de Compras', type: 'metric', size: 'small' },

    // Estoque widgets
    { id: 'estoque-table', tab: 'Estoque', title: 'Status de Estoque por Produto', type: 'table', size: 'medium' },
    { id: 'estoque-alertas', tab: 'Estoque', title: 'Alertas de Estoque', type: 'alert', size: 'medium' },
    { id: 'estoque-critico', tab: 'Estoque', title: 'Produtos Críticos', type: 'metric', size: 'small' },

    // Custos e Margens widgets
    { id: 'custos-table', tab: 'Custos e Margens', title: 'Composição de Custos e Margens', type: 'table', size: 'medium' },
    { id: 'margens-media', tab: 'Custos e Margens', title: 'Margem Média', type: 'metric', size: 'small' },
    { id: 'margens-melhor', tab: 'Custos e Margens', title: 'Melhor Margem', type: 'metric', size: 'small' },

    // Lubrificantes widgets
    { id: 'lubrificantes-table', tab: 'Lubrificantes', title: 'Visão Geral de Lubrificantes', type: 'table', size: 'medium' },
    { id: 'lubrificantes-volume', tab: 'Lubrificantes', title: 'Volume Total Lubrificantes', type: 'metric', size: 'small' },

    // Financeiro widgets
    { id: 'financeiro-table', tab: 'Financeiro', title: 'Demonstrativo de Resultados', type: 'table', size: 'medium' },
    { id: 'financeiro-receita', tab: 'Financeiro', title: 'Receita Líquida', type: 'metric', size: 'small' },
    { id: 'financeiro-resultado', tab: 'Financeiro', title: 'Resultado Líquido', type: 'metric', size: 'small' }
  ]

  // Load saved widgets from localStorage or use defaults
  const [selectedWidgets, setSelectedWidgets] = useState(() => {
    const saved = localStorage.getItem('dashboardWidgets')
    return saved ? JSON.parse(saved) : [
      'vendas-table',
      'estoque-alertas'
    ]
  })

  const [showConfig, setShowConfig] = useState(false)

  // Save to localStorage whenever selection changes
  useEffect(() => {
    localStorage.setItem('dashboardWidgets', JSON.stringify(selectedWidgets))
  }, [selectedWidgets])

  const toggleWidget = (widgetId) => {
    setSelectedWidgets(prev => {
      if (prev.includes(widgetId)) {
        return prev.filter(id => id !== widgetId)
      } else {
        return [...prev, widgetId]
      }
    })
  }

  // Mock data for all widgets
  const mockData = {
    vendas: {
      volumeTotal: '162.000 L',
      faturamento: 'R$ 810.000,00',
      table: [
        { produto: 'Gasolina Comum', volumeVendido: 18600, metaVolume: 20000, percentualMeta: 93.0, precoMedio: 5.89, faturamento: 109554, margemBruta: 26.1, status: 'alerta' },
        { produto: 'Gasolina Aditivada', volumeVendido: 13450, metaVolume: 12000, percentualMeta: 112.1, precoMedio: 6.19, faturamento: 83255, margemBruta: 26.5, status: 'bom' },
        { produto: 'Etanol', volumeVendido: 9250, metaVolume: 10000, percentualMeta: 92.5, precoMedio: 4.29, faturamento: 39683, margemBruta: 25.4, status: 'alerta' },
        { produto: 'Diesel S10', volumeVendido: 14850, metaVolume: 15000, percentualMeta: 99.0, precoMedio: 6.09, faturamento: 90437, margemBruta: 23.6, status: 'alerta' }
      ]
    },
    compras: {
      volumeTotal: '140.000 L',
      custoTotal: 'R$ 630.000,00',
      table: [
        { produto: 'Gasolina Comum', volumeComprado: 32000, custoMedio: 4.35, custoTotal: 139200, variacaoCusto: 3.5, fornecedor: 'Distribuidora Petróleo Ltda', status: 'normal' },
        { produto: 'Gasolina Aditivada', volumeComprado: 24000, custoMedio: 4.55, custoTotal: 109200, variacaoCusto: 2.8, fornecedor: 'Distribuidora Petróleo Ltda', status: 'normal' },
        { produto: 'Etanol', volumeComprado: 18000, custoMedio: 3.20, custoTotal: 57600, variacaoCusto: 4.9, fornecedor: 'Combustíveis Nacional S/A', status: 'alerta' },
        { produto: 'Diesel S10', volumeComprado: 38000, custoMedio: 4.65, custoTotal: 176700, variacaoCusto: 2.1, fornecedor: 'Energia Fuel Distribuidora', status: 'normal' }
      ]
    },
    estoque: {
      produtosCriticos: 1,
      custoTotal: 'R$ 694.850,00',
      alertas: ['Etanol: 2.4 dias de autonomia - URGENTE!'],
      table: [
        { produto: 'Gasolina Comum', estoqueAtual: 45000, vmd: 5000, diasAutonomia: 9.0, custoEstoque: 202500, status: 'adequado' },
        { produto: 'Gasolina Aditivada', estoqueAtual: 28000, vmd: 4200, diasAutonomia: 6.7, custoEstoque: 132000, status: 'baixo' },
        { produto: 'Etanol', estoqueAtual: 8500, vmd: 3500, diasAutonomia: 2.4, custoEstoque: 29750, status: 'critico' },
        { produto: 'Diesel S10', estoqueAtual: 52000, vmd: 5000, diasAutonomia: 10.4, custoEstoque: 249600, status: 'adequado' }
      ]
    },
    custos: {
      margemMedia: '25.1%',
      melhorMargem: 'Gas. Aditivada: 26.5%',
      table: [
        { produto: 'Gasolina Comum', custoMedioFIFO: 4.35, precoVenda: 5.89, margemBrutaPct: 26.1, volumeVendido: 32000, lucroBruto: 49280, status: 'otima' },
        { produto: 'Gasolina Aditivada', custoMedioFIFO: 4.55, precoVenda: 6.19, margemBrutaPct: 26.5, volumeVendido: 24000, lucroBruto: 39360, status: 'otima' },
        { produto: 'Etanol', custoMedioFIFO: 3.20, precoVenda: 4.29, margemBrutaPct: 25.4, volumeVendido: 18000, lucroBruto: 19620, status: 'otima' },
        { produto: 'Diesel S10', custoMedioFIFO: 4.65, precoVenda: 6.09, margemBrutaPct: 23.6, volumeVendido: 38000, lucroBruto: 54720, status: 'boa' }
      ]
    },
    lubrificantes: {
      volumeTotal: '8.500 L',
      table: [
        { produto: 'Óleo 5W-30', volumeVendido: 2100, metaVenda: 2000, percentualMeta: 105.0, faturamento: 115500, margemBruta: 41.8, estoqueAtual: 1800, diasAutonomia: 6.0, status: 'bom' },
        { produto: 'Óleo 10W-40', volumeVendido: 1800, metaVenda: 1500, percentualMeta: 120.0, faturamento: 86400, margemBruta: 41.7, estoqueAtual: 1500, diasAutonomia: 5.8, status: 'bom' },
        { produto: 'Óleo 15W-40', volumeVendido: 1500, metaVenda: 1600, percentualMeta: 93.8, faturamento: 67500, margemBruta: 41.1, estoqueAtual: 900, diasAutonomia: 4.2, status: 'alerta' }
      ]
    },
    financeiro: {
      receitaLiquida: 'R$ 2.045.355,55',
      resultadoLiquido: 'R$ 123.874,15',
      table: [
        { descricao: 'Receita Bruta', valor: 2045802.92, percentual: 100.0 },
        { descricao: '(-) Descontos', valor: -447.37, percentual: 0.0 },
        { descricao: '= Vendas Líquidas', valor: 2045355.55, percentual: 100.0, destaque: true },
        { descricao: '(-) CMV', valor: -1805181.85, percentual: 88.3 },
        { descricao: '= Lucro Bruto', valor: 240173.70, percentual: 11.7, destaque: true },
        { descricao: '(-) Despesas Totais', valor: -116299.55, percentual: 5.7 },
        { descricao: '= Resultado Líquido', valor: 123874.15, percentual: 6.1, destaque: true }
      ]
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(value))
  }

  const getStatusBadge = (status) => {
    const badges = {
      'critico': <Badge bg="danger">Crítico</Badge>,
      'alerta': <Badge bg="warning" text="dark">Alerta</Badge>,
      'baixo': <Badge bg="warning" text="dark">Baixo</Badge>,
      'normal': <Badge bg="info">Normal</Badge>,
      'bom': <Badge bg="info">Bom</Badge>,
      'adequado': <Badge bg="success">Adequado</Badge>,
      'otima': <Badge bg="success">Ótima</Badge>,
      'boa': <Badge bg="success">Boa</Badge>
    }
    return badges[status] || <Badge bg="secondary">N/A</Badge>
  }

  const renderWidget = (widgetId) => {
    const widget = availableWidgets.find(w => w.id === widgetId)
    if (!widget) return null

    const getColSize = () => {
      if (widget.size === 'full') return { lg: 12 }
      if (widget.size === 'medium') return { lg: 6, md: 6 }
      return { lg: 3, md: 4, sm: 6 } // small
    }

    const colSize = getColSize()

    switch (widgetId) {
      // VENDAS WIDGETS
      case 'vendas-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('vendas')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Volume (L)</th>
                      <th>Meta (L)</th>
                      <th>% Meta</th>
                      <th>Faturamento</th>
                      <th>Margem %</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.vendas.table.map((item, idx) => (
                      <tr key={idx} className={item.percentualMeta < 90 ? 'table-warning' : ''}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')}</td>
                        <td>{item.metaVolume.toLocaleString('pt-BR')}</td>
                        <td><strong>{item.percentualMeta.toFixed(1)}%</strong></td>
                        <td>{formatCurrency(item.faturamento)}</td>
                        <td className="text-success">{item.margemBruta.toFixed(1)}%</td>
                        <td>{getStatusBadge(item.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'vendas-volume':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{mockData.vendas.volumeTotal}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('vendas')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'vendas-faturamento':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{mockData.vendas.faturamento}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('vendas')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      // COMPRAS WIDGETS
      case 'compras-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('compras')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Volume (L)</th>
                      <th>Custo Médio</th>
                      <th>Custo Total</th>
                      <th>Var. Custo %</th>
                      <th>Fornecedor</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.compras.table.map((item, idx) => (
                      <tr key={idx} className={item.variacaoCusto > 4 ? 'table-warning' : ''}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeComprado.toLocaleString('pt-BR')}</td>
                        <td>R$ {item.custoMedio.toFixed(2)}/L</td>
                        <td>{formatCurrency(item.custoTotal)}</td>
                        <td><strong>+{item.variacaoCusto.toFixed(1)}%</strong></td>
                        <td>{item.fornecedor}</td>
                        <td>{getStatusBadge(item.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'compras-volume':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{mockData.compras.volumeTotal}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('compras')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'compras-custo':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{mockData.compras.custoTotal}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('compras')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      // ESTOQUE WIDGETS
      case 'estoque-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('estoque')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Estoque (L)</th>
                      <th>VMD (L)</th>
                      <th>Dias Aut.</th>
                      <th>Custo Estoque</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.estoque.table.map((item, idx) => (
                      <tr key={idx} className={item.status === 'critico' ? 'table-danger' : item.status === 'baixo' ? 'table-warning' : ''}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.estoqueAtual.toLocaleString('pt-BR')}</td>
                        <td>{item.vmd.toLocaleString('pt-BR')}</td>
                        <td><strong>{item.diasAutonomia.toFixed(1)} dias</strong></td>
                        <td>{formatCurrency(item.custoEstoque)}</td>
                        <td>{getStatusBadge(item.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'estoque-alertas':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100 border-danger">
              <Card.Body>
                <Card.Title className="text-danger">{widget.title}</Card.Title>
                {mockData.estoque.alertas.map((alerta, idx) => (
                  <div key={idx} className="alert alert-danger py-2 mb-2">
                    {alerta}
                  </div>
                ))}
                <Button size="sm" variant="link" onClick={() => onTabChange('estoque')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'estoque-critico':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold text-danger">
                  {mockData.estoque.produtosCriticos}
                </Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('estoque')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      // CUSTOS E MARGENS WIDGETS
      case 'custos-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('custos-margens')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Custo FIFO</th>
                      <th>Preço Venda</th>
                      <th>Margem %</th>
                      <th>Volume (L)</th>
                      <th>Lucro Bruto</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.custos.table.map((item, idx) => (
                      <tr key={idx} className={item.margemBrutaPct < 20 ? 'table-warning' : ''}>
                        <td><strong>{item.produto}</strong></td>
                        <td>R$ {item.custoMedioFIFO.toFixed(2)}</td>
                        <td>R$ {item.precoVenda.toFixed(2)}</td>
                        <td className="text-success"><strong>{item.margemBrutaPct.toFixed(1)}%</strong></td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')}</td>
                        <td>{formatCurrency(item.lucroBruto)}</td>
                        <td>{getStatusBadge(item.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'margens-media':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold text-success">{mockData.custos.margemMedia}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('custos-margens')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'margens-melhor':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-5 fw-bold text-success">{mockData.custos.melhorMargem}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('custos-margens')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      // LUBRIFICANTES WIDGETS
      case 'lubrificantes-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('lubrificantes')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Volume (L)</th>
                      <th>% Meta</th>
                      <th>Faturamento</th>
                      <th>Margem %</th>
                      <th>Estoque (L)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.lubrificantes.table.map((item, idx) => (
                      <tr key={idx}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')}</td>
                        <td><strong>{item.percentualMeta.toFixed(1)}%</strong></td>
                        <td>{formatCurrency(item.faturamento)}</td>
                        <td className="text-success">{item.margemBruta.toFixed(1)}%</td>
                        <td>{item.estoqueAtual.toLocaleString('pt-BR')}</td>
                        <td>{getStatusBadge(item.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'lubrificantes-volume':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold">{mockData.lubrificantes.volumeTotal}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('lubrificantes')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      // FINANCEIRO WIDGETS
      case 'financeiro-table':
        return (
          <Col {...colSize} className="mb-4">
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Card.Title className="mb-0">{widget.title}</Card.Title>
                  <Button size="sm" variant="link" onClick={() => onTabChange('financeiro')}>
                    Ver detalhes →
                  </Button>
                </div>
                <Table responsive hover size="sm">
                  <thead>
                    <tr>
                      <th>Descrição</th>
                      <th className="text-end">Valor (R$)</th>
                      <th className="text-end">% Receita</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.financeiro.table.map((item, idx) => (
                      <tr key={idx} className={item.destaque ? 'table-light' : ''}>
                        <td><strong>{item.descricao}</strong></td>
                        <td className={`text-end ${item.valor < 0 ? 'text-danger' : item.destaque ? 'text-success' : ''}`}>
                          {item.valor < 0 ? `(${formatCurrency(item.valor)})` : formatCurrency(item.valor)}
                        </td>
                        <td className="text-end">{item.percentual.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'financeiro-receita':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold text-primary">{mockData.financeiro.receitaLiquida}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('financeiro')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      case 'financeiro-resultado':
        return (
          <Col {...colSize} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="text-muted fs-6">{widget.title}</Card.Title>
                <Card.Text className="fs-3 fw-bold text-success">{mockData.financeiro.resultadoLiquido}</Card.Text>
                <Button size="sm" variant="link" onClick={() => onTabChange('financeiro')}>
                  Ver detalhes →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        )

      default:
        return null
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Dashboard</h2>
          <p className="text-muted mb-0">Bem-vindo ao Fuel BI - Customize seu dashboard abaixo</p>
        </div>
        <Button variant="primary" onClick={() => setShowConfig(true)}>
          Personalizar Dashboard
        </Button>
      </div>

      {selectedWidgets.length === 0 ? (
        <Card className="text-center py-5">
          <Card.Body>
            <h4>Nenhum widget selecionado</h4>
            <p className="text-muted">Clique em "Personalizar Dashboard" para adicionar widgets</p>
            <Button variant="primary" onClick={() => setShowConfig(true)}>
              Adicionar Widgets
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {selectedWidgets.map(widgetId => renderWidget(widgetId))}
        </Row>
      )}

      {/* Configuration Modal */}
      <Modal show={showConfig} onHide={() => setShowConfig(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Personalizar Dashboard</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="text-muted">Selecione os widgets que deseja visualizar na sua página inicial:</p>

          {['Vendas', 'Compras', 'Estoque', 'Custos e Margens', 'Lubrificantes', 'Financeiro'].map(tab => (
            <div key={tab} className="mb-4">
              <h5 className="border-bottom pb-2">{tab}</h5>
              {availableWidgets
                .filter(w => w.tab === tab)
                .map(widget => (
                  <Form.Check
                    key={widget.id}
                    type="checkbox"
                    id={widget.id}
                    label={`${widget.title} ${widget.type === 'table' ? '(Tabela - Meia Largura)' : widget.size === 'medium' ? '(Médio)' : '(Pequeno)'}`}
                    checked={selectedWidgets.includes(widget.id)}
                    onChange={() => toggleWidget(widget.id)}
                    className="mb-2"
                  />
                ))}
            </div>
          ))}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfig(false)}>
            Fechar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Home
