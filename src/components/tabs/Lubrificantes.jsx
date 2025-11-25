import { useState } from 'react'
import { Row, Col, Card, Form, Table, Badge } from 'react-bootstrap'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Lubrificantes = () => {
  const [startDate, setStartDate] = useState('2025-01-13')
  const [endDate, setEndDate] = useState('2025-01-19')
  const [selectedProduct, setSelectedProduct] = useState('todos')

  // Product list
  const produtos = [
    { value: 'todos', label: 'Todos os Produtos' },
    { value: 'oleo-5w30', label: 'Óleo 5W-30' },
    { value: 'oleo-10w40', label: 'Óleo 10W-40' },
    { value: 'oleo-15w40', label: 'Óleo 15W-40' },
    { value: 'oleo-20w50', label: 'Óleo 20W-50' },
    { value: 'fluido-transmissao', label: 'Fluido de Transmissão' },
    { value: 'fluido-freio', label: 'Fluido de Freio' },
    { value: 'aditivo-radiador', label: 'Aditivo de Radiador' }
  ]

  // Mock metrics data
  const metrics = {
    volumeTotal: '8.500 L',
    faturamento: 'R$ 425.000,00',
    margemMedia: '42.5%',
    ticketMedio: 'R$ 85,00'
  }

  // Comprehensive data per product
  const lubsData = [
    {
      id: 1,
      produto: 'Óleo 5W-30',
      // Sales data
      volumeVendido: 2100,
      precoVenda: 55.00,
      faturamento: 115500,
      metaVenda: 2000,
      // Purchase data
      volumeComprado: 2200,
      custoMedio: 32.00,
      custoTotal: 70400,
      variacaoCusto: 2.5,
      fornecedor: 'Petrobras Lubrificantes',
      // Inventory data
      estoqueAtual: 1800,
      vmd: 300,
      diasAutonomia: 6.0,
      // Margins
      margemBruta: 41.8,
      lucroBruto: 48300,
      status: 'bom'
    },
    {
      id: 2,
      produto: 'Óleo 10W-40',
      volumeVendido: 1800,
      precoVenda: 48.00,
      faturamento: 86400,
      metaVenda: 1500,
      volumeComprado: 1900,
      custoMedio: 28.00,
      custoTotal: 53200,
      variacaoCusto: 3.2,
      fornecedor: 'Ipiranga Lubrificantes',
      estoqueAtual: 1500,
      vmd: 260,
      diasAutonomia: 5.8,
      margemBruta: 41.7,
      lucroBruto: 36000,
      status: 'bom'
    },
    {
      id: 3,
      produto: 'Óleo 15W-40',
      volumeVendido: 1500,
      precoVenda: 45.00,
      faturamento: 67500,
      metaVenda: 1600,
      volumeComprado: 1600,
      custoMedio: 26.50,
      custoTotal: 42400,
      variacaoCusto: 1.8,
      fornecedor: 'Petrobras Lubrificantes',
      estoqueAtual: 900,
      vmd: 215,
      diasAutonomia: 4.2,
      margemBruta: 41.1,
      lucroBruto: 27750,
      status: 'alerta'
    },
    {
      id: 4,
      produto: 'Óleo 20W-50',
      volumeVendido: 1200,
      precoVenda: 42.00,
      faturamento: 50400,
      metaVenda: 1000,
      volumeComprado: 1300,
      custoMedio: 24.00,
      custoTotal: 31200,
      variacaoCusto: 2.0,
      fornecedor: 'Shell Lubrificantes',
      estoqueAtual: 1100,
      vmd: 170,
      diasAutonomia: 6.5,
      margemBruta: 42.9,
      lucroBruto: 21600,
      status: 'bom'
    },
    {
      id: 5,
      produto: 'Fluido de Transmissão',
      volumeVendido: 850,
      precoVenda: 68.00,
      faturamento: 57800,
      metaVenda: 800,
      volumeComprado: 900,
      custoMedio: 38.00,
      custoTotal: 34200,
      variacaoCusto: 4.5,
      fornecedor: 'Texaco Lubrificantes',
      estoqueAtual: 650,
      vmd: 120,
      diasAutonomia: 5.4,
      margemBruta: 44.1,
      lucroBruto: 25500,
      status: 'bom'
    },
    {
      id: 6,
      produto: 'Fluido de Freio',
      volumeVendido: 600,
      precoVenda: 35.00,
      faturamento: 21000,
      metaVenda: 600,
      volumeComprado: 650,
      custoMedio: 20.00,
      custoTotal: 13000,
      variacaoCusto: 3.0,
      fornecedor: 'Ipiranga Lubrificantes',
      estoqueAtual: 500,
      vmd: 85,
      diasAutonomia: 5.9,
      margemBruta: 42.9,
      lucroBruto: 9000,
      status: 'bom'
    },
    {
      id: 7,
      produto: 'Aditivo de Radiador',
      volumeVendido: 450,
      precoVenda: 52.00,
      faturamento: 23400,
      metaVenda: 500,
      volumeComprado: 500,
      custoMedio: 30.00,
      custoTotal: 15000,
      variacaoCusto: 2.8,
      fornecedor: 'Petrobras Lubrificantes',
      estoqueAtual: 400,
      vmd: 65,
      diasAutonomia: 6.2,
      margemBruta: 42.3,
      lucroBruto: 9900,
      status: 'alerta'
    }
  ]

  // Sales evolution data
  const vendasEvolutionData = [
    { dia: '13/01', oleo5w30: 280, oleo10w40: 240, oleo15w40: 200, total: 1150 },
    { dia: '14/01', oleo5w30: 300, oleo10w40: 260, oleo15w40: 215, total: 1220 },
    { dia: '15/01', oleo5w30: 295, oleo10w40: 255, oleo15w40: 210, total: 1195 },
    { dia: '16/01', oleo5w30: 310, oleo10w40: 270, oleo15w40: 225, total: 1265 },
    { dia: '17/01', oleo5w30: 305, oleo10w40: 265, oleo15w40: 220, total: 1240 },
    { dia: '18/01', oleo5w30: 315, oleo10w40: 275, oleo15w40: 230, total: 1280 },
    { dia: '19/01', oleo5w30: 295, oleo10w40: 235, oleo15w40: 200, total: 1150 }
  ]

  // Margin evolution data
  const margemEvolutionData = [
    { dia: '13/01', oleo5w30: 41.5, oleo10w40: 41.3, oleo15w40: 40.8 },
    { dia: '14/01', oleo5w30: 41.6, oleo10w40: 41.4, oleo15w40: 40.9 },
    { dia: '15/01', oleo5w30: 41.7, oleo10w40: 41.5, oleo15w40: 41.0 },
    { dia: '16/01', oleo5w30: 41.8, oleo10w40: 41.6, oleo15w40: 41.0 },
    { dia: '17/01', oleo5w30: 41.8, oleo10w40: 41.7, oleo15w40: 41.1 },
    { dia: '18/01', oleo5w30: 41.8, oleo10w40: 41.7, oleo15w40: 41.1 },
    { dia: '19/01', oleo5w30: 41.8, oleo10w40: 41.7, oleo15w40: 41.1 }
  ]

  // Product breakdown for pie chart
  const productBreakdown = lubsData.map((item, index) => ({
    name: item.produto,
    value: item.volumeVendido,
    color: ['#0088FE', '#00C49F', '#FFBB28', '#FFA500', '#FF8042', '#8884D8', '#82ca9d'][index]
  }))

  const getStatusBadge = (item) => {
    // Sales performance
    const salesPerf = (item.volumeVendido / item.metaVenda) * 100
    // Inventory days
    const invDays = item.diasAutonomia
    // Margin
    const margin = item.margemBruta

    if (salesPerf >= 100 && invDays >= 5 && margin >= 40) {
      return <Badge bg="success">Ótimo</Badge>
    } else if (salesPerf >= 90 && invDays >= 4 && margin >= 38) {
      return <Badge bg="info">Bom</Badge>
    } else if (salesPerf >= 80 || invDays >= 3) {
      return <Badge bg="warning" text="dark">Alerta</Badge>
    }
    return <Badge bg="danger">Crítico</Badge>
  }

  const getRowClass = (item) => {
    const salesPerf = (item.volumeVendido / item.metaVenda) * 100
    const invDays = item.diasAutonomia

    if (invDays < 3 || salesPerf < 80) return 'table-danger'
    if (invDays < 5 || salesPerf < 90) return 'table-warning'
    return ''
  }

  return (
    <div>
      {/* Header with Filters */}
      <div className="mb-4">
        <Row className="align-items-center">
          <Col md={3}>
            <h2>Lubrificantes</h2>
          </Col>
          <Col md={9}>
            <Row className="align-items-center">
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small mb-1">Data Início</Form.Label>
                  <Form.Control
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small mb-1">Data Fim</Form.Label>
                  <Form.Control
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small mb-1">Produto</Form.Label>
                  <Form.Select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                  >
                    {produtos.map(produto => (
                      <option key={produto.value} value={produto.value}>
                        {produto.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>

      {/* Diagnostic Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Visão Geral de Lubrificantes</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Volume Vendido (L)</th>
                    <th>Meta (L)</th>
                    <th>% Meta</th>
                    <th>Faturamento</th>
                    <th>Margem (%)</th>
                    <th>Estoque (L)</th>
                    <th>Dias Aut.</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {lubsData.map(item => {
                    const percentualMeta = (item.volumeVendido / item.metaVenda) * 100
                    return (
                      <tr key={item.id} className={getRowClass(item)}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')} L</td>
                        <td>{item.metaVenda.toLocaleString('pt-BR')} L</td>
                        <td>
                          <strong className={percentualMeta >= 100 ? 'text-success' : percentualMeta >= 90 ? 'text-info' : 'text-warning'}>
                            {percentualMeta.toFixed(1)}%
                          </strong>
                        </td>
                        <td>
                          {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(item.faturamento)}
                        </td>
                        <td className="text-success">
                          <strong>{item.margemBruta.toFixed(1)}%</strong>
                        </td>
                        <td>{item.estoqueAtual.toLocaleString('pt-BR')} L</td>
                        <td>
                          <strong className={item.diasAutonomia < 3 ? 'text-danger' : item.diasAutonomia < 5 ? 'text-warning' : 'text-success'}>
                            {item.diasAutonomia.toFixed(1)} dias
                          </strong>
                        </td>
                        <td>{getStatusBadge(item)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Metrics Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 bg-primary bg-opacity-10 border-primary">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Volume Total</Card.Title>
              <Card.Text className="fs-4 fw-bold text-primary">{metrics.volumeTotal}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 bg-success bg-opacity-10 border-success">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Faturamento</Card.Title>
              <Card.Text className="fs-4 fw-bold text-success">{metrics.faturamento}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 bg-info bg-opacity-10 border-info">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Margem Média</Card.Title>
              <Card.Text className="fs-4 fw-bold text-info">{metrics.margemMedia}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 bg-warning bg-opacity-10 border-warning">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Ticket Médio</Card.Title>
              <Card.Text className="fs-4 fw-bold text-warning">{metrics.ticketMedio}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 1 */}
      <Row className="mb-4">
        <Col lg={8} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução de Vendas (Top 3 Produtos)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={vendasEvolutionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="oleo5w30" stroke="#0088FE" strokeWidth={2} name="Óleo 5W-30 (L)" />
                  <Line type="monotone" dataKey="oleo10w40" stroke="#00C49F" strokeWidth={2} name="Óleo 10W-40 (L)" />
                  <Line type="monotone" dataKey="oleo15w40" stroke="#FFBB28" strokeWidth={2} name="Óleo 15W-40 (L)" />
                  <Line type="monotone" dataKey="total" stroke="#FF8042" strokeWidth={3} strokeDasharray="5 5" name="Total (L)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Participação por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => {
                      const total = productBreakdown.reduce((sum, item) => sum + item.value, 0)
                      const percent = ((entry.value / total) * 100).toFixed(1)
                      return `${percent}%`
                    }}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {productBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução da Margem Bruta (%)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={margemEvolutionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis domain={[40, 42.5]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="oleo5w30" stroke="#0088FE" strokeWidth={2} name="Óleo 5W-30 (%)" />
                  <Line type="monotone" dataKey="oleo10w40" stroke="#00C49F" strokeWidth={2} name="Óleo 10W-40 (%)" />
                  <Line type="monotone" dataKey="oleo15w40" stroke="#FFBB28" strokeWidth={2} name="Óleo 15W-40 (%)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Lucro Bruto por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={lubsData.map(item => ({
                  produto: item.produto.split(' ')[0] + (item.produto.includes('Óleo') ? ' ' + item.produto.split(' ')[1] : ''),
                  lucro: item.lucroBruto
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="produto" angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(value)}
                  />
                  <Bar dataKey="lucro" fill="#82ca9d" name="Lucro Bruto (R$)" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Note */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-0">
            <strong>Nota:</strong> A gestão de lubrificantes é essencial para a rentabilidade do posto.
            Margens típicas variam entre 40-45%. Monitorar dias de autonomia é crítico para evitar rupturas de estoque.
            Volume meta da aba KPIs: {lubsData.reduce((sum, item) => sum + item.metaVenda, 0).toLocaleString('pt-BR')} L/mês.
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Lubrificantes
