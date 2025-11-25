import { useState } from 'react'
import { Row, Col, Card, Table, Badge, Form } from 'react-bootstrap'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Estoque = () => {
  const [startDate, setStartDate] = useState('2025-01-13')
  const [endDate, setEndDate] = useState('2025-01-19')

  // Mock data - to be replaced with API data
  const estoqueData = [
    {
      id: 1,
      produto: 'Gasolina Comum',
      estoqueAtual: 45000,
      entradasDia: 0,
      saidasDia: 5200,
      vmd: 5000,
      diasAutonomia: 9,
      custoEstoque: 202500,
      status: 'adequado'
    },
    {
      id: 2,
      produto: 'Gasolina Aditivada',
      estoqueAtual: 28000,
      entradasDia: 0,
      saidasDia: 4100,
      vmd: 4200,
      diasAutonomia: 6.7,
      custoEstoque: 132000,
      status: 'baixo'
    },
    {
      id: 3,
      produto: 'Etanol',
      estoqueAtual: 8500,
      entradasDia: 0,
      saidasDia: 3200,
      vmd: 3500,
      diasAutonomia: 2.4,
      custoEstoque: 29750,
      status: 'critico'
    },
    {
      id: 4,
      produto: 'Etanol Aditivado',
      estoqueAtual: 15000,
      entradasDia: 0,
      saidasDia: 1800,
      vmd: 2000,
      diasAutonomia: 7.5,
      custoEstoque: 54000,
      status: 'adequado'
    },
    {
      id: 5,
      produto: 'Diesel S10',
      estoqueAtual: 52000,
      entradasDia: 30000,
      saidasDia: 4800,
      vmd: 5000,
      diasAutonomia: 10.4,
      custoEstoque: 249600,
      status: 'adequado'
    },
    {
      id: 6,
      produto: 'Diesel S500',
      estoqueAtual: 18000,
      entradasDia: 0,
      saidasDia: 2100,
      vmd: 2500,
      diasAutonomia: 7.2,
      custoEstoque: 81000,
      status: 'adequado'
    }
  ]

  // Evolution data for chart
  const evolucaoData = [
    { dia: '13/01', gasolinaComum: 50000, gasolinaAditivada: 28000, etanol: 20000, etanolAditivado: 18000, dieselS10: 60000, dieselS500: 20000 },
    { dia: '14/01', gasolinaComum: 48000, gasolinaAditivada: 26500, etanol: 17500, etanolAditivado: 17500, dieselS10: 55000, dieselS500: 19000 },
    { dia: '15/01', gasolinaComum: 46500, gasolinaAditivada: 25000, etanol: 15000, etanolAditivado: 17000, dieselS10: 58000, dieselS500: 18500 },
    { dia: '16/01', gasolinaComum: 45200, gasolinaAditivada: 24000, etanol: 12000, etanolAditivado: 16500, dieselS10: 62000, dieselS500: 18000 },
    { dia: '17/01', gasolinaComum: 44000, gasolinaAditivada: 22500, etanol: 10500, etanolAditivado: 16000, dieselS10: 57000, dieselS500: 17500 },
    { dia: '18/01', gasolinaComum: 42800, gasolinaAditivada: 21000, etanol: 9000, etanolAditivado: 15500, dieselS10: 68000, dieselS500: 17000 },
    { dia: '19/01', gasolinaComum: 45000, gasolinaAditivada: 28000, etanol: 8500, etanolAditivado: 15000, dieselS10: 70000, dieselS500: 18000 }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'critico':
        return <Badge bg="danger">Crítico</Badge>
      case 'baixo':
        return <Badge bg="warning" text="dark">Baixo</Badge>
      case 'adequado':
        return <Badge bg="success">Adequado</Badge>
      default:
        return <Badge bg="secondary">N/A</Badge>
    }
  }

  const totalCustoEstoque = estoqueData.reduce((sum, item) => sum + item.custoEstoque, 0)

  return (
    <div>
      {/* Header with Filters */}
      <div className="mb-4">
        <Row className="align-items-center mb-3">
          <Col md={3}>
            <h2>Estoque</h2>
          </Col>
          <Col md={9}>
            <Row className="align-items-center justify-content-end">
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
                <Card bg="info" text="white">
                  <Card.Body className="py-2">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs-6">Custo Total:</span>
                      <span className="fs-5 fw-bold">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalCustoEstoque)}
                      </span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>

      {/* Stock Status Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Status de Estoque por Produto</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Estoque Atual (L)</th>
                    <th>Entradas Dia (L)</th>
                    <th>Saídas Dia (L)</th>
                    <th>VMD (L)</th>
                    <th>Dias Autonomia</th>
                    <th>Custo Estoque</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {estoqueData.map(item => (
                    <tr key={item.id} className={item.status === 'critico' ? 'table-danger' : item.status === 'baixo' ? 'table-warning' : ''}>
                      <td><strong>{item.produto}</strong></td>
                      <td>{item.estoqueAtual.toLocaleString('pt-BR')}</td>
                      <td>{item.entradasDia.toLocaleString('pt-BR')}</td>
                      <td>{item.saidasDia.toLocaleString('pt-BR')}</td>
                      <td>{item.vmd.toLocaleString('pt-BR')}</td>
                      <td>
                        <strong>{item.diasAutonomia.toFixed(1)} dias</strong>
                      </td>
                      <td>
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.custoEstoque)}
                      </td>
                      <td>{getStatusBadge(item.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Evolution Chart */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Evolução de Estoque (últimos 7 dias)</Card.Title>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={evolucaoData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="gasolinaComum" stroke="#0088FE" strokeWidth={2} name="Gasolina Comum (L)" />
                  <Line type="monotone" dataKey="gasolinaAditivada" stroke="#00C49F" strokeWidth={2} name="Gasolina Aditivada (L)" />
                  <Line type="monotone" dataKey="etanol" stroke="#FFBB28" strokeWidth={2} name="Etanol (L)" />
                  <Line type="monotone" dataKey="etanolAditivado" stroke="#FFA500" strokeWidth={2} name="Etanol Aditivado (L)" />
                  <Line type="monotone" dataKey="dieselS10" stroke="#FF8042" strokeWidth={2} name="Diesel S10 (L)" />
                  <Line type="monotone" dataKey="dieselS500" stroke="#8884D8" strokeWidth={2} name="Diesel S500 (L)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Alerts Section */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card border="danger">
            <Card.Header bg="danger" text="white" className="bg-danger text-white">
              <strong>Alertas de Estoque</strong>
            </Card.Header>
            <Card.Body>
              {estoqueData.filter(item => item.status === 'critico' || item.status === 'baixo').length === 0 ? (
                <p className="mb-0 text-success">Não há alertas de estoque no momento.</p>
              ) : (
                <ul className="mb-0">
                  {estoqueData
                    .filter(item => item.status === 'critico' || item.status === 'baixo')
                    .map(item => (
                      <li key={item.id}>
                        <strong>{item.produto}:</strong> {item.diasAutonomia.toFixed(1)} dias de autonomia
                        {item.status === 'critico' && ' - URGENTE: Compra necessária imediatamente!'}
                        {item.status === 'baixo' && ' - Programar compra nos próximos dias.'}
                      </li>
                    ))}
                </ul>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Legend Card */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-2">
            <strong>Legenda de Status:</strong>
          </Card.Text>
          <ul className="mb-0 text-muted">
            <li><strong>Crítico:</strong> Menos de 3 dias de autonomia - Compra urgente!</li>
            <li><strong>Baixo:</strong> Entre 3 e 7 dias de autonomia - Programar compra</li>
            <li><strong>Adequado:</strong> Mais de 7 dias de autonomia - Estoque normal</li>
          </ul>
          <hr />
          <Card.Text className="text-muted mb-0">
            <strong>Cálculo:</strong> Dias de Autonomia = Estoque Atual / VMD (Venda Média Diária)
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Estoque
