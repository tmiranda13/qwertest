import { useState } from 'react'
import { Row, Col, Card, Form, Table, Badge } from 'react-bootstrap'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Vendas = () => {
  const [selectedProduct, setSelectedProduct] = useState('todos')
  const [startDate, setStartDate] = useState('2025-01-13')
  const [endDate, setEndDate] = useState('2025-01-19')
  const [customerFilter, setCustomerFilter] = useState('')

  // Mock data - to be replaced with API data
  const produtos = [
    { value: 'todos', label: 'Todos os Produtos' },
    { value: 'gasolina-comum', label: 'Gasolina Comum' },
    { value: 'gasolina-aditivada', label: 'Gasolina Aditivada' },
    { value: 'etanol', label: 'Etanol' },
    { value: 'etanol-aditivado', label: 'Etanol Aditivado' },
    { value: 'diesel-s10', label: 'Diesel S10' },
    { value: 'diesel-s500', label: 'Diesel S500' }
  ]

  // Mock metrics data
  const metrics = {
    volumeTotal: '162.000 L',
    faturamento: 'R$ 810.000,00',
    precoMedio: 'R$ 5,00/L',
    clientesPJ: 45,
    clientesPF: 120,
    volumeMedioMTD: '5.400 L/dia',
    volumeProjetado: '180.000 L'
  }

  // Mock chart data for volume evolution per product
  const volumeDataPerProduct = [
    {
      dia: '13/01',
      gasolinaComum: 2500,
      gasolinaAditivada: 1800,
      etanol: 1200,
      etanolAditivado: 600,
      dieselS10: 2000,
      dieselS500: 800,
      total: 8900
    },
    {
      dia: '14/01',
      gasolinaComum: 2700,
      gasolinaAditivada: 1900,
      etanol: 1300,
      etanolAditivado: 650,
      dieselS10: 2100,
      dieselS500: 850,
      total: 9500
    },
    {
      dia: '15/01',
      gasolinaComum: 2600,
      gasolinaAditivada: 1850,
      etanol: 1250,
      etanolAditivado: 620,
      dieselS10: 2050,
      dieselS500: 830,
      total: 9200
    },
    {
      dia: '16/01',
      gasolinaComum: 2800,
      gasolinaAditivada: 2000,
      etanol: 1400,
      etanolAditivado: 700,
      dieselS10: 2200,
      dieselS500: 900,
      total: 10000
    },
    {
      dia: '17/01',
      gasolinaComum: 2650,
      gasolinaAditivada: 1950,
      etanol: 1350,
      etanolAditivado: 680,
      dieselS10: 2150,
      dieselS500: 870,
      total: 9650
    },
    {
      dia: '18/01',
      gasolinaComum: 2750,
      gasolinaAditivada: 2050,
      etanol: 1450,
      etanolAditivado: 720,
      dieselS10: 2250,
      dieselS500: 920,
      total: 10140
    },
    {
      dia: '19/01',
      gasolinaComum: 2600,
      gasolinaAditivada: 1900,
      etanol: 1300,
      etanolAditivado: 650,
      dieselS10: 2100,
      dieselS500: 850,
      total: 9400
    }
  ]

  // Mock data for product breakdown
  const productBreakdown = [
    { name: 'Gasolina Comum', value: 18600, color: '#0088FE' },
    { name: 'Gasolina Aditivada', value: 13450, color: '#00C49F' },
    { name: 'Etanol', value: 9250, color: '#FFBB28' },
    { name: 'Etanol Aditivado', value: 4620, color: '#FFA500' },
    { name: 'Diesel S10', value: 14850, color: '#FF8042' },
    { name: 'Diesel S500', value: 6020, color: '#8884D8' }
  ]

  // Detailed sales data per product for diagnostic table
  const vendasPorProduto = [
    {
      id: 1,
      produto: 'Gasolina Comum',
      volumeVendido: 18600,
      precoMedio: 5.89,
      faturamento: 109554,
      margemBruta: 26.1,
      metaVolume: 20000,
      status: 'alerta' // Below target
    },
    {
      id: 2,
      produto: 'Gasolina Aditivada',
      volumeVendido: 13450,
      precoMedio: 6.19,
      faturamento: 83255,
      margemBruta: 26.5,
      metaVolume: 12000,
      status: 'bom' // Above target
    },
    {
      id: 3,
      produto: 'Etanol',
      volumeVendido: 9250,
      precoMedio: 4.29,
      faturamento: 39683,
      margemBruta: 25.4,
      metaVolume: 10000,
      status: 'alerta' // Below target
    },
    {
      id: 4,
      produto: 'Etanol Aditivado',
      volumeVendido: 4620,
      precoMedio: 4.59,
      faturamento: 21206,
      margemBruta: 24.8,
      metaVolume: 5000,
      status: 'alerta' // Below target
    },
    {
      id: 5,
      produto: 'Diesel S10',
      volumeVendido: 14850,
      precoMedio: 6.09,
      faturamento: 90437,
      margemBruta: 23.6,
      metaVolume: 15000,
      status: 'alerta' // Slightly below target
    },
    {
      id: 6,
      produto: 'Diesel S500',
      volumeVendido: 6020,
      precoMedio: 5.79,
      faturamento: 34856,
      margemBruta: 24.0,
      metaVolume: 6000,
      status: 'bom' // Met target
    }
  ]

  const getVendasStatusBadge = (status, volumeVendido, metaVolume) => {
    const percentual = (volumeVendido / metaVolume) * 100
    if (percentual >= 100) return <Badge bg="success">Ótimo</Badge>
    if (percentual >= 90) return <Badge bg="info">Bom</Badge>
    if (percentual >= 80) return <Badge bg="warning" text="dark">Alerta</Badge>
    return <Badge bg="danger">Crítico</Badge>
  }

  // Calculate Gasolina Mix
  const gasolinaComumTotal = 18600
  const gasolinaAditivadaTotal = 13450
  const gasolinaTotal = gasolinaComumTotal + gasolinaAditivadaTotal
  const mixGasolinaAditivada = ((gasolinaAditivadaTotal / gasolinaTotal) * 100).toFixed(1)
  const mixGasolinaComum = ((gasolinaComumTotal / gasolinaTotal) * 100).toFixed(1)

  // Mock PJ customers data
  const clientesPJData = [
    {
      id: 1,
      razaoSocial: 'Transportadora ABC Ltda',
      cnpj: '12.345.678/0001-90',
      volumeMes: 25000,
      faturamento: 125000,
      produto: 'Diesel S10'
    },
    {
      id: 2,
      razaoSocial: 'Logística XYZ S/A',
      cnpj: '98.765.432/0001-10',
      volumeMes: 18000,
      faturamento: 90000,
      produto: 'Diesel S10'
    },
    {
      id: 3,
      razaoSocial: 'Frota Brasil Transportes',
      cnpj: '11.222.333/0001-44',
      volumeMes: 15000,
      faturamento: 82500,
      produto: 'Gasolina Comum'
    },
    {
      id: 4,
      razaoSocial: 'Empresa de Ônibus Rápido',
      cnpj: '44.555.666/0001-77',
      volumeMes: 22000,
      faturamento: 110000,
      produto: 'Diesel S10'
    },
    {
      id: 5,
      razaoSocial: 'Táxi Premium Executivo',
      cnpj: '77.888.999/0001-22',
      volumeMes: 8500,
      faturamento: 50000,
      produto: 'Gasolina Aditivada'
    }
  ]

  // Filter customers based on search
  const filteredClientes = clientesPJData.filter(cliente =>
    cliente.razaoSocial.toLowerCase().includes(customerFilter.toLowerCase()) ||
    cliente.cnpj.includes(customerFilter)
  )

  return (
    <div>
      {/* Header with Filters */}
      <div className="mb-4">
        <Row className="align-items-center">
          <Col md={4}>
            <h2>Vendas</h2>
          </Col>
          <Col md={8}>
            <Row className="align-items-center">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small mb-1">Data Início</Form.Label>
                  <Form.Control
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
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

      {/* Diagnostic Table - Sales Performance per Product */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Desempenho de Vendas por Produto</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Volume Vendido (L)</th>
                    <th>Meta Volume (L)</th>
                    <th>% da Meta</th>
                    <th>Preço Médio (R$/L)</th>
                    <th>Faturamento</th>
                    <th>Margem Bruta (%)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {vendasPorProduto.map(item => {
                    const percentualMeta = (item.volumeVendido / item.metaVolume) * 100
                    const rowClass = percentualMeta < 80 ? 'table-danger' : percentualMeta < 90 ? 'table-warning' : percentualMeta < 100 ? 'table-info' : ''
                    return (
                      <tr key={item.id} className={rowClass}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')} L</td>
                        <td>{item.metaVolume.toLocaleString('pt-BR')} L</td>
                        <td>
                          <strong className={percentualMeta >= 100 ? 'text-success' : percentualMeta >= 90 ? 'text-info' : 'text-warning'}>
                            {percentualMeta.toFixed(1)}%
                          </strong>
                        </td>
                        <td>R$ {item.precoMedio.toFixed(2)}/L</td>
                        <td>
                          {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(item.faturamento)}
                        </td>
                        <td className="text-success">
                          <strong>{item.margemBruta.toFixed(1)}%</strong>
                        </td>
                        <td>{getVendasStatusBadge(item.status, item.volumeVendido, item.metaVolume)}</td>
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
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Volume Total</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.volumeTotal}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Faturamento</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.faturamento}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Preço Médio</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.precoMedio}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Volume Médio MTD</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.volumeMedioMTD}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={4} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Clientes PJ</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.clientesPJ}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Clientes PF</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.clientesPF}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Volume Projetado</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.volumeProjetado}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Mix de Gasolina */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card className="bg-warning bg-opacity-10 border-warning">
            <Card.Body>
              <Row className="align-items-center">
                <Col md={3}>
                  <h5 className="mb-0">Mix de Gasolina</h5>
                  <p className="text-muted small mb-0">Comum vs Aditivada</p>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <div className="text-muted small">Gasolina Comum</div>
                    <div className="fs-3 fw-bold text-primary">{mixGasolinaComum}%</div>
                    <div className="small text-muted">{gasolinaComumTotal.toLocaleString('pt-BR')} L</div>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <div className="text-muted small">Gasolina Aditivada</div>
                    <div className="fs-3 fw-bold text-success">{mixGasolinaAditivada}%</div>
                    <div className="small text-muted">{gasolinaAditivadaTotal.toLocaleString('pt-BR')} L</div>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="text-center">
                    <div className="text-muted small">Total Gasolinas</div>
                    <div className="fs-4 fw-bold">{gasolinaTotal.toLocaleString('pt-BR')} L</div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row className="mb-4">
        <Col lg={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução de Volume por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={volumeDataPerProduct}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="gasolinaComum" stroke="#0088FE" strokeWidth={2} name="Gasolina Comum" />
                  <Line type="monotone" dataKey="gasolinaAditivada" stroke="#00C49F" strokeWidth={2} name="Gasolina Aditivada" />
                  <Line type="monotone" dataKey="etanol" stroke="#FFBB28" strokeWidth={2} name="Etanol" />
                  <Line type="monotone" dataKey="etanolAditivado" stroke="#FFA500" strokeWidth={2} name="Etanol Aditivado" />
                  <Line type="monotone" dataKey="dieselS10" stroke="#FF8042" strokeWidth={2} name="Diesel S10" />
                  <Line type="monotone" dataKey="dieselS500" stroke="#8884D8" strokeWidth={2} name="Diesel S500" />
                  <Line type="monotone" dataKey="total" stroke="#000000" strokeWidth={3} name="Total" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={8} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Breakdown por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${((entry.value / 66790) * 100).toFixed(1)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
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
        <Col lg={4} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Volume por Produto</Card.Title>
              <Table size="sm" className="mb-0">
                <tbody>
                  {productBreakdown.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <span
                          style={{
                            display: 'inline-block',
                            width: '12px',
                            height: '12px',
                            backgroundColor: item.color,
                            marginRight: '8px',
                            borderRadius: '2px'
                          }}
                        ></span>
                        {item.name}
                      </td>
                      <td className="text-end">
                        <strong>{item.value.toLocaleString('pt-BR')} L</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* PJ Customers Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Header className="bg-primary text-white">
              <Row className="align-items-center">
                <Col md={6}>
                  <h5 className="mb-0">Clientes Pessoa Jurídica (PJ)</h5>
                </Col>
                <Col md={6}>
                  <Form.Control
                    type="text"
                    placeholder="Buscar por Razão Social ou CNPJ..."
                    value={customerFilter}
                    onChange={(e) => setCustomerFilter(e.target.value)}
                  />
                </Col>
              </Row>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>Produto Principal</th>
                    <th>Volume Mês (L)</th>
                    <th>Faturamento</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClientes.length > 0 ? (
                    filteredClientes.map(cliente => (
                      <tr key={cliente.id}>
                        <td><strong>{cliente.razaoSocial}</strong></td>
                        <td>{cliente.cnpj}</td>
                        <td>
                          <Badge bg="info">{cliente.produto}</Badge>
                        </td>
                        <td>{cliente.volumeMes.toLocaleString('pt-BR')} L</td>
                        <td>
                          {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(cliente.faturamento)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        Nenhum cliente encontrado
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Note for future API integration */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-0">
            <strong>Nota:</strong> Os dados exibidos são mock data. Quando a API for integrada,
            os valores serão atualizados dinamicamente com base no produto selecionado e período (datas de início e fim).
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Vendas
