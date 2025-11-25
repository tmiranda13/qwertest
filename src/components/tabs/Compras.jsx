import { useState } from 'react'
import { Row, Col, Card, Form, Table, Badge } from 'react-bootstrap'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Compras = () => {
  const [selectedProduct, setSelectedProduct] = useState('todos')
  const [selectedFornecedor, setSelectedFornecedor] = useState('todos')
  const [startDate, setStartDate] = useState('2025-01-13')
  const [endDate, setEndDate] = useState('2025-01-19')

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

  const fornecedores = [
    { value: 'todos', label: 'Todos os Fornecedores' },
    { value: 'distribuidora-petroleo', label: 'Distribuidora Petróleo Ltda' },
    { value: 'combustiveis-nacional', label: 'Combustíveis Nacional S/A' },
    { value: 'energia-fuel', label: 'Energia Fuel Distribuidora' }
  ]

  // Mock metrics data
  const metrics = {
    volumeTotal: '140.000 L',
    custoTotal: 'R$ 630.000,00',
    custoMedio: 'R$ 4,50/L',
    fornecedores: 3
  }

  // Mock data for average cost evolution per product (R$/L)
  const custoMedioData = [
    {
      dia: '13/01',
      gasolinaComum: 4.25,
      gasolinaAditivada: 4.45,
      etanol: 3.15,
      etanolAditivado: 3.35,
      dieselS10: 4.60,
      dieselS500: 4.35
    },
    {
      dia: '14/01',
      gasolinaComum: 4.28,
      gasolinaAditivada: 4.48,
      etanol: 3.18,
      etanolAditivado: 3.38,
      dieselS10: 4.62,
      dieselS500: 4.37
    },
    {
      dia: '15/01',
      gasolinaComum: 4.30,
      gasolinaAditivada: 4.50,
      etanol: 3.20,
      etanolAditivado: 3.40,
      dieselS10: 4.65,
      dieselS500: 4.40
    },
    {
      dia: '16/01',
      gasolinaComum: 4.32,
      gasolinaAditivada: 4.52,
      etanol: 3.22,
      etanolAditivado: 3.42,
      dieselS10: 4.67,
      dieselS500: 4.42
    },
    {
      dia: '17/01',
      gasolinaComum: 4.35,
      gasolinaAditivada: 4.55,
      etanol: 3.25,
      etanolAditivado: 3.45,
      dieselS10: 4.70,
      dieselS500: 4.45
    },
    {
      dia: '18/01',
      gasolinaComum: 4.33,
      gasolinaAditivada: 4.53,
      etanol: 3.23,
      etanolAditivado: 3.43,
      dieselS10: 4.68,
      dieselS500: 4.43
    },
    {
      dia: '19/01',
      gasolinaComum: 4.35,
      gasolinaAditivada: 4.55,
      etanol: 3.25,
      etanolAditivado: 3.45,
      dieselS10: 4.70,
      dieselS500: 4.45
    }
  ]

  // Mock data for volume per product
  const volumePorProduto = [
    { produto: 'Gasolina Comum', volume: 32000, color: '#0088FE' },
    { produto: 'Gasolina Aditivada', volume: 24000, color: '#00C49F' },
    { produto: 'Etanol', volume: 18000, color: '#FFBB28' },
    { produto: 'Etanol Aditivado', volume: 10000, color: '#FFA500' },
    { produto: 'Diesel S10', volume: 38000, color: '#FF8042' },
    { produto: 'Diesel S500', volume: 18000, color: '#8884D8' }
  ]

  // Detailed purchase data per product for diagnostic table
  const comprasPorProduto = [
    {
      id: 1,
      produto: 'Gasolina Comum',
      volumeComprado: 32000,
      custoMedio: 4.35,
      custoTotal: 139200,
      variacaoCusto: 3.5, // % increase from previous period
      fornecedor: 'Distribuidora Petróleo Ltda',
      status: 'normal'
    },
    {
      id: 2,
      produto: 'Gasolina Aditivada',
      volumeComprado: 24000,
      custoMedio: 4.55,
      custoTotal: 109200,
      variacaoCusto: 2.8,
      fornecedor: 'Distribuidora Petróleo Ltda',
      status: 'normal'
    },
    {
      id: 3,
      produto: 'Etanol',
      volumeComprado: 18000,
      custoMedio: 3.20,
      custoTotal: 57600,
      variacaoCusto: 4.9,
      fornecedor: 'Combustíveis Nacional S/A',
      status: 'alerta' // High cost increase
    },
    {
      id: 4,
      produto: 'Etanol Aditivado',
      volumeComprado: 10000,
      custoMedio: 3.45,
      custoTotal: 34500,
      variacaoCusto: 5.5,
      fornecedor: 'Combustíveis Nacional S/A',
      status: 'alerta' // High cost increase
    },
    {
      id: 5,
      produto: 'Diesel S10',
      volumeComprado: 38000,
      custoMedio: 4.65,
      custoTotal: 176700,
      variacaoCusto: 2.1,
      fornecedor: 'Energia Fuel Distribuidora',
      status: 'normal'
    },
    {
      id: 6,
      produto: 'Diesel S500',
      volumeComprado: 18000,
      custoMedio: 4.40,
      custoTotal: 79200,
      variacaoCusto: 1.8,
      fornecedor: 'Energia Fuel Distribuidora',
      status: 'bom' // Low cost increase
    }
  ]

  const getComprasStatusBadge = (variacaoCusto) => {
    if (variacaoCusto <= 2) return <Badge bg="success">Ótimo</Badge>
    if (variacaoCusto <= 3.5) return <Badge bg="info">Bom</Badge>
    if (variacaoCusto <= 5) return <Badge bg="warning" text="dark">Alerta</Badge>
    return <Badge bg="danger">Crítico</Badge>
  }

  // Mock data for suppliers
  const fornecedoresData = [
    {
      id: 1,
      razaoSocial: 'Distribuidora Petróleo Ltda',
      cnpj: '12.345.678/0001-90',
      volume: 80000,
      custoMedio: 4.45,
      custoTotal: 356000
    },
    {
      id: 2,
      razaoSocial: 'Combustíveis Nacional S/A',
      cnpj: '98.765.432/0001-10',
      volume: 38000,
      custoMedio: 4.52,
      custoTotal: 171760
    },
    {
      id: 3,
      razaoSocial: 'Energia Fuel Distribuidora',
      cnpj: '11.222.333/0001-44',
      volume: 22000,
      custoMedio: 4.65,
      custoTotal: 102300
    }
  ]

  // Mock data for freight costs
  const freteData = [
    { nf: 'NF-1001', data: '13/01/2025', volume: 50000, frete: 2500, fretePorLitro: 0.05, fornecedor: 'Distribuidora Petróleo Ltda' },
    { nf: 'NF-1002', data: '15/01/2025', volume: 30000, frete: 1800, fretePorLitro: 0.06, fornecedor: 'Distribuidora Petróleo Ltda' },
    { nf: 'NF-1003', data: '17/01/2025', volume: 38000, frete: 2280, fretePorLitro: 0.06, fornecedor: 'Combustíveis Nacional S/A' },
    { nf: 'NF-1004', data: '19/01/2025', volume: 22000, frete: 1540, fretePorLitro: 0.07, fornecedor: 'Energia Fuel Distribuidora' }
  ]

  return (
    <div>
      {/* Header with Filters */}
      <div className="mb-4">
        <Row className="align-items-center">
          <Col md={3}>
            <h2>Compras</h2>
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
              <Col md={3}>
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
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="small mb-1">Fornecedor</Form.Label>
                  <Form.Select
                    value={selectedFornecedor}
                    onChange={(e) => setSelectedFornecedor(e.target.value)}
                  >
                    {fornecedores.map(fornecedor => (
                      <option key={fornecedor.value} value={fornecedor.value}>
                        {fornecedor.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>

      {/* Diagnostic Table - Purchase Performance per Product */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Análise de Compras por Produto</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Volume Comprado (L)</th>
                    <th>Custo Médio (R$/L)</th>
                    <th>Custo Total</th>
                    <th>Variação de Custo (%)</th>
                    <th>Fornecedor Principal</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {comprasPorProduto.map(item => {
                    const rowClass = item.variacaoCusto > 5 ? 'table-danger' : item.variacaoCusto > 3.5 ? 'table-warning' : ''
                    return (
                      <tr key={item.id} className={rowClass}>
                        <td><strong>{item.produto}</strong></td>
                        <td>{item.volumeComprado.toLocaleString('pt-BR')} L</td>
                        <td>R$ {item.custoMedio.toFixed(2)}/L</td>
                        <td>
                          {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(item.custoTotal)}
                        </td>
                        <td>
                          <strong className={item.variacaoCusto <= 2 ? 'text-success' : item.variacaoCusto <= 3.5 ? 'text-info' : 'text-danger'}>
                            +{item.variacaoCusto.toFixed(1)}%
                          </strong>
                        </td>
                        <td>{item.fornecedor}</td>
                        <td>{getComprasStatusBadge(item.variacaoCusto)}</td>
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
              <Card.Title className="text-muted fs-6">Custo Total (NF)</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.custoTotal}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Custo Médio Ponderado</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.custoMedio}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="text-muted fs-6">Fornecedores Ativos</Card.Title>
              <Card.Text className="fs-4 fw-bold">{metrics.fornecedores}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row className="mb-4">
        <Col lg={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução do Custo Médio por Produto (R$/L)</Card.Title>
              <p className="text-muted small mb-3">KPI importante: acompanhe a variação de custo de cada produto ao longo do tempo</p>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={custoMedioData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis domain={[3, 5]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="gasolinaComum" stroke="#0088FE" strokeWidth={2} name="Gasolina Comum" />
                  <Line type="monotone" dataKey="gasolinaAditivada" stroke="#00C49F" strokeWidth={2} name="Gasolina Aditivada" />
                  <Line type="monotone" dataKey="etanol" stroke="#FFBB28" strokeWidth={2} name="Etanol" />
                  <Line type="monotone" dataKey="etanolAditivado" stroke="#FFA500" strokeWidth={2} name="Etanol Aditivado" />
                  <Line type="monotone" dataKey="dieselS10" stroke="#FF8042" strokeWidth={2} name="Diesel S10" />
                  <Line type="monotone" dataKey="dieselS500" stroke="#8884D8" strokeWidth={2} name="Diesel S500" />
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
              <Card.Title>Participação por Produto (%)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={volumePorProduto}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => {
                      const total = volumePorProduto.reduce((sum, item) => sum + item.volume, 0)
                      const percent = ((entry.volume / total) * 100).toFixed(1)
                      return `${percent}% - ${entry.produto}`
                    }}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="volume"
                    nameKey="produto"
                  >
                    {volumePorProduto.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => {
                      const total = volumePorProduto.reduce((sum, item) => sum + item.volume, 0)
                      const percent = ((value / total) * 100).toFixed(1)
                      return `${value.toLocaleString('pt-BR')} L (${percent}%)`
                    }}
                  />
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
                  {volumePorProduto.map((item, index) => (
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
                        {item.produto}
                      </td>
                      <td className="text-end">
                        <strong>{item.volume.toLocaleString('pt-BR')} L</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Suppliers Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Análise por Fornecedor</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>Volume Total (L)</th>
                    <th>Custo Médio (R$/L)</th>
                    <th>Custo Total</th>
                  </tr>
                </thead>
                <tbody>
                  {fornecedoresData.map(fornecedor => (
                    <tr key={fornecedor.id}>
                      <td><strong>{fornecedor.razaoSocial}</strong></td>
                      <td>{fornecedor.cnpj}</td>
                      <td>{fornecedor.volume.toLocaleString('pt-BR')} L</td>
                      <td>R$ {fornecedor.custoMedio.toFixed(2)}/L</td>
                      <td>
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        }).format(fornecedor.custoTotal)}
                      </td>
                    </tr>
                  ))}
                  <tr className="table-secondary">
                    <td colSpan="2"><strong>Total</strong></td>
                    <td>
                      <strong>
                        {fornecedoresData.reduce((sum, f) => sum + f.volume, 0).toLocaleString('pt-BR')} L
                      </strong>
                    </td>
                    <td>-</td>
                    <td>
                      <strong>
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        }).format(fornecedoresData.reduce((sum, f) => sum + f.custoTotal, 0))}
                      </strong>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Freight Costs Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Custo do Frete por Nota Fiscal</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>NF</th>
                    <th>Data</th>
                    <th>Fornecedor</th>
                    <th>Volume (L)</th>
                    <th>Frete Total</th>
                    <th>Frete por Litro</th>
                  </tr>
                </thead>
                <tbody>
                  {freteData.map(item => (
                    <tr key={item.nf}>
                      <td><strong>{item.nf}</strong></td>
                      <td>{item.data}</td>
                      <td>{item.fornecedor}</td>
                      <td>{item.volume.toLocaleString('pt-BR')} L</td>
                      <td>
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        }).format(item.frete)}
                      </td>
                      <td>R$ {item.fretePorLitro.toFixed(2)}/L</td>
                    </tr>
                  ))}
                  <tr className="table-secondary">
                    <td colSpan="3"><strong>Total</strong></td>
                    <td>
                      <strong>
                        {freteData.reduce((sum, f) => sum + f.volume, 0).toLocaleString('pt-BR')} L
                      </strong>
                    </td>
                    <td>
                      <strong>
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        }).format(freteData.reduce((sum, f) => sum + f.frete, 0))}
                      </strong>
                    </td>
                    <td>-</td>
                  </tr>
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
            o custo médio ponderado será calculado como: (Σ Custo × Volume) / Volume Total
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Compras
