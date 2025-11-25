import { useState } from 'react'
import { Row, Col, Card, Form, Table, Badge } from 'react-bootstrap'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts'

const Financeiro = () => {
  const [selectedYear, setSelectedYear] = useState('2025')
  const [selectedMonth, setSelectedMonth] = useState('01')
  const [compareMode, setCompareMode] = useState('mom') // mom = month-over-month, yoy = year-over-year

  const years = ['2023', '2024', '2025']
  const months = [
    { value: '01', label: 'Janeiro' },
    { value: '02', label: 'Fevereiro' },
    { value: '03', label: 'Março' },
    { value: '04', label: 'Abril' },
    { value: '05', label: 'Maio' },
    { value: '06', label: 'Junho' },
    { value: '07', label: 'Julho' },
    { value: '08', label: 'Agosto' },
    { value: '09', label: 'Setembro' },
    { value: '10', label: 'Outubro' },
    { value: '11', label: 'Novembro' },
    { value: '12', label: 'Dezembro' }
  ]

  // Current month data (based on provided Excel)
  const currentMonthData = {
    receitaBruta: 2045802.92,
    descontos: 447.37,
    vendas: 2045355.55,
    deducoes: 0,
    receitaLiquida: 2045355.55,
    cmv: 1805181.85,
    lucroBruto: 240173.70,
    totalDespesas: 116299.55,
    resultadoLiquido: 123874.15
  }

  // Monthly evolution data (mock data for comparison)
  const monthlyData = [
    { mes: 'Ago/24', receitaLiquida: 1850000, cmv: 1620000, lucroBruto: 230000, despesas: 105000, resultadoLiquido: 125000 },
    { mes: 'Set/24', receitaLiquida: 1920000, cmv: 1690000, lucroBruto: 230000, despesas: 108000, resultadoLiquido: 122000 },
    { mes: 'Out/24', receitaLiquida: 1980000, cmv: 1745000, lucroBruto: 235000, despesas: 110000, resultadoLiquido: 125000 },
    { mes: 'Nov/24', receitaLiquida: 2010000, cmv: 1775000, lucroBruto: 235000, despesas: 112000, resultadoLiquido: 123000 },
    { mes: 'Dez/24', receitaLiquida: 2100000, cmv: 1860000, lucroBruto: 240000, despesas: 118000, resultadoLiquido: 122000 },
    { mes: 'Jan/25', receitaLiquida: 2045355, cmv: 1805182, lucroBruto: 240174, despesas: 116300, resultadoLiquido: 123874 }
  ]

  // Expense breakdown based on the Excel file
  const despesasDetalhadas = [
    {
      categoria: 'Despesas com Pessoal',
      codigo: '2.03.01',
      total: 73609.22,
      percentual: 63.3,
      subcategorias: [
        { nome: 'Salários', valor: 31741.18 },
        { nome: 'INSS', valor: 6918.17 },
        { nome: 'FGTS', valor: 11960.73 },
        { nome: 'Vale Alimentação', valor: 1660.00 },
        { nome: 'Outras Despesas Pessoal', valor: 3228.14 },
        { nome: 'Rescisão', valor: 16715.10 },
        { nome: 'Contribuição Sindical', valor: 1385.90 }
      ],
      status: 'alerta' // Due to rescisão
    },
    {
      categoria: 'Despesas Operacionais',
      codigo: '2.03.02',
      total: 29175.49,
      percentual: 25.1,
      subcategorias: [
        { nome: 'Energia Elétrica', valor: 5072.71 },
        { nome: 'Manutenção de Imóvel', valor: 7894.61 },
        { nome: 'Software de Operações', valor: 910.80 },
        { nome: 'Propaganda e Promoções', valor: 1320.00 },
        { nome: 'Outras Despesas Operacionais', valor: 10401.15 },
        { nome: 'Água e Esgoto', valor: 156.24 },
        { nome: 'Internet', valor: 203.98 },
        { nome: 'Material de Uso e Consumo', valor: 939.00 },
        { nome: 'Serviços Contábeis', valor: 2277.00 }
      ],
      status: 'normal'
    },
    {
      categoria: 'Despesas Tributárias',
      codigo: '2.03.03',
      total: 2993.72,
      percentual: 2.6,
      subcategorias: [
        { nome: 'ICMS a Recolher', valor: 2950.00 },
        { nome: 'ICMS Diferença de Alíquota', valor: 43.72 }
      ],
      status: 'normal'
    },
    {
      categoria: 'Despesas Ambientais',
      codigo: '2.03.04',
      total: 104.50,
      percentual: 0.1,
      subcategorias: [
        { nome: 'Ambientais', valor: 104.50 }
      ],
      status: 'bom'
    },
    {
      categoria: 'Despesas com Segurança',
      codigo: '2.03.05',
      total: 320.75,
      percentual: 0.3,
      subcategorias: [
        { nome: 'Seguros Diversos/Segurança', valor: 320.75 }
      ],
      status: 'bom'
    },
    {
      categoria: 'Despesas Financeiras',
      codigo: '2.03.11',
      total: 828.63,
      percentual: 0.7,
      subcategorias: [
        { nome: 'Desconto Concedido a Clientes', valor: 45.99 },
        { nome: 'Taxa de Transação', valor: 782.64 }
      ],
      status: 'normal'
    },
    {
      categoria: 'Compras (Produtos/Lubrificantes)',
      codigo: '2.01',
      total: 9267.24,
      percentual: 8.0,
      subcategorias: [
        { nome: 'Produtos', valor: 7712.08 },
        { nome: 'Lubrificantes', valor: 1555.16 }
      ],
      status: 'normal'
    }
  ]

  // YoY comparison data
  const yoyData = [
    { mes: 'Jan', ano2024: 1780000, ano2025: 2045355, variacao: 14.9 },
    { mes: 'Fev', ano2024: 1650000, ano2025: 0, variacao: 0 },
    { mes: 'Mar', ano2024: 1720000, ano2025: 0, variacao: 0 },
    { mes: 'Abr', ano2024: 1800000, ano2025: 0, variacao: 0 },
    { mes: 'Mai', ano2024: 1850000, ano2025: 0, variacao: 0 },
    { mes: 'Jun', ano2024: 1900000, ano2025: 0, variacao: 0 }
  ]

  // Expense pie chart data
  const expensePieData = despesasDetalhadas.map((item, index) => ({
    name: item.categoria.split(' ').slice(0, 2).join(' '),
    value: item.total,
    color: ['#0088FE', '#00C49F', '#FFBB28', '#FFA500', '#FF8042', '#8884D8', '#82ca9d'][index]
  }))

  // Margin evolution data
  const margemData = monthlyData.map(item => ({
    mes: item.mes,
    margemBruta: ((item.lucroBruto / item.receitaLiquida) * 100).toFixed(1),
    margemLiquida: ((item.resultadoLiquido / item.receitaLiquida) * 100).toFixed(1)
  }))

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'bom': return <Badge bg="success">Normal</Badge>
      case 'normal': return <Badge bg="info">Atenção</Badge>
      case 'alerta': return <Badge bg="warning" text="dark">Alerta</Badge>
      case 'critico': return <Badge bg="danger">Crítico</Badge>
      default: return <Badge bg="secondary">N/A</Badge>
    }
  }

  const getRowClass = (status) => {
    if (status === 'critico') return 'table-danger'
    if (status === 'alerta') return 'table-warning'
    return ''
  }

  return (
    <div>
      {/* Header with Filters */}
      <div className="mb-4">
        <Row className="align-items-center">
          <Col md={3}>
            <h2>Financeiro</h2>
            <p className="text-muted small mb-0">Demonstrativo de Resultados</p>
          </Col>
          <Col md={9}>
            <Row className="align-items-center">
              <Col md={2}>
                <Form.Group>
                  <Form.Label className="small mb-1">Ano</Form.Label>
                  <Form.Select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small mb-1">Mês</Form.Label>
                  <Form.Select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                  >
                    {months.map(month => (
                      <option key={month.value} value={month.value}>{month.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small mb-1">Comparação</Form.Label>
                  <Form.Select
                    value={compareMode}
                    onChange={(e) => setCompareMode(e.target.value)}
                  >
                    <option value="mom">Mês a Mês</option>
                    <option value="yoy">Ano a Ano</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Card bg="success" text="white">
                  <Card.Body className="py-2">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs-6">Resultado Líquido:</span>
                      <span className="fs-5 fw-bold">
                        {formatCurrency(currentMonthData.resultadoLiquido)}
                      </span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>

      {/* DRE Summary Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Demonstrativo de Resultados - {months.find(m => m.value === selectedMonth)?.label}/{selectedYear}</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Descrição</th>
                    <th className="text-end">Valor (R$)</th>
                    <th className="text-end">% Receita</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Receita Bruta</strong></td>
                    <td className="text-end">{formatCurrency(currentMonthData.receitaBruta)}</td>
                    <td className="text-end">100.0%</td>
                  </tr>
                  <tr>
                    <td className="ps-4">(-) Descontos</td>
                    <td className="text-end text-danger">({formatCurrency(currentMonthData.descontos)})</td>
                    <td className="text-end">0.0%</td>
                  </tr>
                  <tr className="table-light">
                    <td><strong>= Vendas Líquidas</strong></td>
                    <td className="text-end"><strong>{formatCurrency(currentMonthData.vendas)}</strong></td>
                    <td className="text-end">100.0%</td>
                  </tr>
                  <tr>
                    <td className="ps-4">(-) CMV</td>
                    <td className="text-end text-danger">({formatCurrency(currentMonthData.cmv)})</td>
                    <td className="text-end">{((currentMonthData.cmv / currentMonthData.vendas) * 100).toFixed(1)}%</td>
                  </tr>
                  <tr className="table-primary">
                    <td><strong>= Lucro Bruto</strong></td>
                    <td className="text-end text-primary"><strong>{formatCurrency(currentMonthData.lucroBruto)}</strong></td>
                    <td className="text-end"><strong>{((currentMonthData.lucroBruto / currentMonthData.vendas) * 100).toFixed(1)}%</strong></td>
                  </tr>
                  <tr>
                    <td className="ps-4">(-) Despesas Totais</td>
                    <td className="text-end text-danger">({formatCurrency(currentMonthData.totalDespesas)})</td>
                    <td className="text-end">{((currentMonthData.totalDespesas / currentMonthData.vendas) * 100).toFixed(1)}%</td>
                  </tr>
                  <tr className="table-success">
                    <td><strong>= Resultado Líquido</strong></td>
                    <td className="text-end text-success"><strong>{formatCurrency(currentMonthData.resultadoLiquido)}</strong></td>
                    <td className="text-end"><strong>{((currentMonthData.resultadoLiquido / currentMonthData.vendas) * 100).toFixed(1)}%</strong></td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* KPI Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 border-primary">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Receita Líquida</Card.Title>
              <Card.Text className="fs-4 fw-bold text-primary">{formatCurrency(currentMonthData.vendas)}</Card.Text>
              <small className="text-success">+14.9% vs ano anterior</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 border-info">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Margem Bruta</Card.Title>
              <Card.Text className="fs-4 fw-bold text-info">{((currentMonthData.lucroBruto / currentMonthData.vendas) * 100).toFixed(1)}%</Card.Text>
              <small className="text-muted">{formatCurrency(currentMonthData.lucroBruto)}</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 border-warning">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Total Despesas</Card.Title>
              <Card.Text className="fs-4 fw-bold text-warning">{formatCurrency(currentMonthData.totalDespesas)}</Card.Text>
              <small className="text-muted">{((currentMonthData.totalDespesas / currentMonthData.vendas) * 100).toFixed(1)}% da receita</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 border-success">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Margem Líquida</Card.Title>
              <Card.Text className="fs-4 fw-bold text-success">{((currentMonthData.resultadoLiquido / currentMonthData.vendas) * 100).toFixed(1)}%</Card.Text>
              <small className="text-muted">{formatCurrency(currentMonthData.resultadoLiquido)}</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 1 */}
      <Row className="mb-4">
        <Col lg={8} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução Financeira (Últimos 6 Meses)</Card.Title>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="receitaLiquida" fill="#8884d8" fillOpacity={0.3} stroke="#8884d8" name="Receita Líquida" />
                  <Bar yAxisId="left" dataKey="lucroBruto" fill="#82ca9d" name="Lucro Bruto" />
                  <Line yAxisId="right" type="monotone" dataKey="resultadoLiquido" stroke="#ff7300" strokeWidth={3} name="Resultado Líquido" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Composição de Despesas</Card.Title>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={expensePieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${((entry.value / currentMonthData.totalDespesas) * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {expensePieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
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
              <Card.Title>Evolução das Margens (%)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={margemData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis domain={[0, 15]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="margemBruta" stroke="#0088FE" strokeWidth={2} name="Margem Bruta (%)" />
                  <Line type="monotone" dataKey="margemLiquida" stroke="#00C49F" strokeWidth={2} name="Margem Líquida (%)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Controle de Despesas (Últimos 6 Meses)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                  <Bar dataKey="despesas" fill="#FF8042" name="Despesas (R$)" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Expense Detail Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Detalhamento de Despesas</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Categoria</th>
                    <th className="text-end">Valor (R$)</th>
                    <th className="text-end">% Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {despesasDetalhadas.map((item, index) => (
                    <tr key={index} className={getRowClass(item.status)}>
                      <td><code>{item.codigo}</code></td>
                      <td><strong>{item.categoria}</strong></td>
                      <td className="text-end">{formatCurrency(item.total)}</td>
                      <td className="text-end">{item.percentual.toFixed(1)}%</td>
                      <td>{getStatusBadge(item.status)}</td>
                    </tr>
                  ))}
                  <tr className="table-secondary">
                    <td></td>
                    <td><strong>TOTAL DESPESAS</strong></td>
                    <td className="text-end"><strong>{formatCurrency(despesasDetalhadas.reduce((sum, item) => sum + item.total, 0))}</strong></td>
                    <td className="text-end"><strong>100.0%</strong></td>
                    <td></td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Notes */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-0">
            <strong>Nota:</strong> Os dados são baseados no Demonstrativo de Resultados do posto.
            A margem bruta de {((currentMonthData.lucroBruto / currentMonthData.vendas) * 100).toFixed(1)}% está dentro do esperado para o setor.
            Atenção especial para as despesas com pessoal que representam {((73609.22 / currentMonthData.totalDespesas) * 100).toFixed(1)}% do total de despesas.
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Financeiro
