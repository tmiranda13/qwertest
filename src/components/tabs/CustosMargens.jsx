import { useState } from 'react'
import { Row, Col, Card, Table, Badge, Form, Button, Alert } from 'react-bootstrap'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const CustosMargens = () => {
  // Mock configuration - in real app, this would be stored in backend/localStorage
  const [datasTrava, setDatasTrava] = useState({
    gasolinaComum: '01/01/2025',
    gasolinaAditivada: '01/01/2025',
    etanol: '01/01/2025',
    etanolAditivado: '01/01/2025',
    dieselS10: '01/01/2025',
    dieselS500: '01/01/2025'
  })
  const [showConfig, setShowConfig] = useState(false)

  const handleDataTravaChange = (produto, value) => {
    setDatasTrava(prev => ({
      ...prev,
      [produto]: value
    }))
  }

  // Mock data - to be replaced with API data
  const custosData = [
    {
      id: 1,
      produto: 'Gasolina Comum',
      produtoKey: 'gasolinaComum',
      custoMedioFIFO: 4.35,
      precoVenda: 5.89,
      margemBrutaRS: 1.54,
      margemBrutaPct: 26.1,
      markup: 35.4,
      volumeVendido: 32000,
      lucroBruto: 49280 // margemBrutaRS * volumeVendido
    },
    {
      id: 2,
      produto: 'Gasolina Aditivada',
      produtoKey: 'gasolinaAditivada',
      custoMedioFIFO: 4.55,
      precoVenda: 6.19,
      margemBrutaRS: 1.64,
      margemBrutaPct: 26.5,
      markup: 36.0,
      volumeVendido: 24000,
      lucroBruto: 39360
    },
    {
      id: 3,
      produto: 'Etanol',
      produtoKey: 'etanol',
      custoMedioFIFO: 3.20,
      precoVenda: 4.29,
      margemBrutaRS: 1.09,
      margemBrutaPct: 25.4,
      markup: 34.1,
      volumeVendido: 18000,
      lucroBruto: 19620
    },
    {
      id: 4,
      produto: 'Etanol Aditivado',
      produtoKey: 'etanolAditivado',
      custoMedioFIFO: 3.45,
      precoVenda: 4.59,
      margemBrutaRS: 1.14,
      margemBrutaPct: 24.8,
      markup: 33.0,
      volumeVendido: 10000,
      lucroBruto: 11400
    },
    {
      id: 5,
      produto: 'Diesel S10',
      produtoKey: 'dieselS10',
      custoMedioFIFO: 4.65,
      precoVenda: 6.09,
      margemBrutaRS: 1.44,
      margemBrutaPct: 23.6,
      markup: 31.0,
      volumeVendido: 38000,
      lucroBruto: 54720
    },
    {
      id: 6,
      produto: 'Diesel S500',
      produtoKey: 'dieselS500',
      custoMedioFIFO: 4.40,
      precoVenda: 5.79,
      margemBrutaRS: 1.39,
      margemBrutaPct: 24.0,
      markup: 31.6,
      volumeVendido: 18000,
      lucroBruto: 25020
    }
  ]

  // Cost evolution data (FIFO tracking)
  const evolucaoCustoData = [
    { data: '01/01', gasolina: 4.20, etanol: 3.10, etanolAditivado: 3.30, diesel: 4.50 },
    { data: '05/01', gasolina: 4.25, etanol: 3.15, etanolAditivado: 3.35, diesel: 4.55 },
    { data: '10/01', gasolina: 4.30, etanol: 3.18, etanolAditivado: 3.38, diesel: 4.60 },
    { data: '15/01', gasolina: 4.35, etanol: 3.20, etanolAditivado: 3.42, diesel: 4.65 },
    { data: '19/01', gasolina: 4.35, etanol: 3.20, etanolAditivado: 3.45, diesel: 4.65 }
  ]

  // Margin evolution data (% over time)
  const evolucaoMargemData = [
    { data: '01/01', gasolinaComum: 25.8, gasolinaAditivada: 26.0, etanol: 25.0, etanolAditivado: 24.5, dieselS10: 23.0, dieselS500: 23.5 },
    { data: '05/01', gasolinaComum: 26.0, gasolinaAditivada: 26.2, etanol: 25.2, etanolAditivado: 24.6, dieselS10: 23.3, dieselS500: 23.7 },
    { data: '10/01', gasolinaComum: 26.1, gasolinaAditivada: 26.4, etanol: 25.3, etanolAditivado: 24.7, dieselS10: 23.5, dieselS500: 23.9 },
    { data: '15/01', gasolinaComum: 26.0, gasolinaAditivada: 26.5, etanol: 25.4, etanolAditivado: 24.8, dieselS10: 23.6, dieselS500: 24.0 },
    { data: '19/01', gasolinaComum: 26.1, gasolinaAditivada: 26.5, etanol: 25.4, etanolAditivado: 24.8, dieselS10: 23.6, dieselS500: 24.0 }
  ]

  // Margin comparison data
  const margemComparativoData = custosData.map(item => ({
    produto: item.produto.split(' ')[0], // Short name for chart
    margemPct: item.margemBrutaPct,
    markup: item.markup
  }))

  // Lucro bruto data for chart
  const lucroBrutoData = custosData.map(item => ({
    produto: item.produto.split(' ')[0],
    lucroBruto: item.lucroBruto
  }))

  const getMargemBadge = (margem) => {
    if (margem >= 25) return <Badge bg="success">Ótima</Badge>
    if (margem >= 20) return <Badge bg="info">Boa</Badge>
    if (margem >= 15) return <Badge bg="warning" text="dark">Regular</Badge>
    return <Badge bg="danger">Baixa</Badge>
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Custos e Margens</h2>
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => setShowConfig(!showConfig)}
        >
          {showConfig ? 'Ocultar Configuração' : 'Configurar Data Trava'}
        </Button>
      </div>

      {/* Configuration Section */}
      {showConfig && (
        <Alert variant="info" className="mb-4">
          <Alert.Heading>Configuração FIFO - Data de Trava por Produto</Alert.Heading>
          <p>
            A data de trava define o ponto de partida para o cálculo FIFO de cada produto.
            A partir desta data, o sistema calcula os custos baseado nas entradas e saídas.
          </p>
          <Row>
            {custosData.map(item => (
              <Col md={4} key={item.id} className="mb-3">
                <Form.Group>
                  <Form.Label><strong>{item.produto}</strong></Form.Label>
                  <Form.Control
                    type="text"
                    value={datasTrava[item.produtoKey]}
                    onChange={(e) => handleDataTravaChange(item.produtoKey, e.target.value)}
                    placeholder="DD/MM/AAAA"
                  />
                </Form.Group>
              </Col>
            ))}
          </Row>
          <Button variant="primary" size="sm">Salvar Configuração</Button>
        </Alert>
      )}

      {/* Costs and Margins Table */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Composição de Custos e Margens (FIFO)</Card.Title>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Custo Médio FIFO (R$/L)</th>
                    <th>Preço de Venda (R$/L)</th>
                    <th>Margem Bruta (R$/L)</th>
                    <th>Margem Bruta (%)</th>
                    <th>Markup (%)</th>
                    <th>Volume Vendido (L)</th>
                    <th>Lucro Bruto (R$)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {custosData.map(item => {
                    const rowClass = item.margemBrutaPct < 15 ? 'table-danger' : item.margemBrutaPct < 20 ? 'table-warning' : ''
                    return (
                      <tr key={item.id} className={rowClass}>
                        <td><strong>{item.produto}</strong></td>
                        <td>R$ {item.custoMedioFIFO.toFixed(2)}</td>
                        <td>R$ {item.precoVenda.toFixed(2)}</td>
                        <td className="text-success">
                          <strong>R$ {item.margemBrutaRS.toFixed(2)}</strong>
                        </td>
                        <td className="text-success">
                          <strong>{item.margemBrutaPct.toFixed(1)}%</strong>
                        </td>
                        <td className="text-primary">
                          <strong>{item.markup.toFixed(1)}%</strong>
                        </td>
                        <td>{item.volumeVendido.toLocaleString('pt-BR')} L</td>
                        <td className="text-success">
                          <strong>
                            {new Intl.NumberFormat('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            }).format(item.lucroBruto)}
                          </strong>
                        </td>
                        <td>{getMargemBadge(item.margemBrutaPct)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row className="mb-4">
        <Col lg={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Evolução da Margem Bruta (%) por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={evolucaoMargemData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis domain={[22, 27]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="gasolinaComum" stroke="#0088FE" strokeWidth={2} name="Gasolina Comum (%)" />
                  <Line type="monotone" dataKey="gasolinaAditivada" stroke="#00C49F" strokeWidth={2} name="Gasolina Aditivada (%)" />
                  <Line type="monotone" dataKey="etanol" stroke="#FFBB28" strokeWidth={2} name="Etanol (%)" />
                  <Line type="monotone" dataKey="etanolAditivado" stroke="#FFA500" strokeWidth={2} name="Etanol Aditivado (%)" />
                  <Line type="monotone" dataKey="dieselS10" stroke="#FF8042" strokeWidth={2} name="Diesel S10 (%)" />
                  <Line type="monotone" dataKey="dieselS500" stroke="#8884D8" strokeWidth={2} name="Diesel S500 (%)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Lucro Bruto por Produto (R$)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={lucroBrutoData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="produto" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(value)}
                  />
                  <Bar dataKey="lucroBruto" fill="#82ca9d" name="Lucro Bruto (R$)" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Comparativo de Margens (%)</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={margemComparativoData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="produto" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="margemPct" fill="#0088FE" name="Margem (%)" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Price vs Cost Comparison */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Body>
              <Card.Title>Análise de Rentabilidade por Produto</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={custosData.map(item => ({
                  produto: item.produto.split(' ')[0],
                  custo: item.custoMedioFIFO,
                  venda: item.precoVenda,
                  margem: item.margemBrutaRS
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="produto" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="custo" fill="#ff7c7c" name="Custo (R$/L)" />
                  <Bar dataKey="venda" fill="#8884d8" name="Preço Venda (R$/L)" />
                  <Bar dataKey="margem" fill="#82ca9d" name="Margem (R$/L)" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Information Cards */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card bg="light">
            <Card.Header>
              <strong>Método FIFO (First In, First Out)</strong>
            </Card.Header>
            <Card.Body>
              <p className="mb-2">
                O método FIFO calcula o custo dos produtos assumindo que os primeiros
                produtos comprados são os primeiros a serem vendidos.
              </p>
              <p className="mb-0 text-muted">
                <strong>Fórmula Margem Bruta:</strong> (Preço Venda - Custo) / Preço Venda × 100
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} className="mb-3">
          <Card bg="light">
            <Card.Header>
              <strong>Cálculo de Markup</strong>
            </Card.Header>
            <Card.Body>
              <p className="mb-2">
                O markup representa quanto foi adicionado ao custo para formar o preço de venda.
              </p>
              <p className="mb-0 text-muted">
                <strong>Fórmula Markup:</strong> (Preço Venda - Custo) / Custo × 100
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Note for future API integration */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-0">
            <strong>Nota:</strong> Os custos FIFO são calculados a partir das datas de trava configuradas por produto.
            Quando a API for integrada, o sistema recalculará automaticamente baseado nas movimentações reais de entrada e saída.
            O lucro bruto é calculado como: Margem Bruta (R$/L) × Volume Vendido (L).
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default CustosMargens
