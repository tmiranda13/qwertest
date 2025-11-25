import { useState, useEffect } from 'react'
import { Row, Col, Card, Form, Button, Table, Alert, Badge } from 'react-bootstrap'

const KPIs = () => {
  // Default KPI structure
  const defaultKPIs = {
    volumeMargem: {
      gasolinaComum: { volumeTarget: 0, margemTarget: 0 },
      gasolinaAditivada: { volumeTarget: 0, margemTarget: 0 },
      etanol: { volumeTarget: 0, margemTarget: 0 },
      etanolAditivado: { volumeTarget: 0, margemTarget: 0 },
      dieselS10: { volumeTarget: 0, margemTarget: 0 },
      dieselS500: { volumeTarget: 0, margemTarget: 0 }
    },
    lucroBruto: {
      gasolinaComum: 0,
      gasolinaAditivada: 0,
      etanol: 0,
      etanolAditivado: 0,
      dieselS10: 0,
      dieselS500: 0
    },
    mixGasolinaAditivada: 0, // Percentage target
    volumeLubrificante: 0 // Monthly target in liters
  }

  // Load KPIs from localStorage or use defaults
  const [kpis, setKpis] = useState(() => {
    const saved = localStorage.getItem('fuelBiKPIs')
    if (!saved) return defaultKPIs

    try {
      const parsedData = JSON.parse(saved)

      // Merge saved data with defaults to handle new products
      return {
        volumeMargem: {
          ...defaultKPIs.volumeMargem,
          ...parsedData.volumeMargem
        },
        lucroBruto: {
          ...defaultKPIs.lucroBruto,
          ...parsedData.lucroBruto
        },
        mixGasolinaAditivada: parsedData.mixGasolinaAditivada ?? defaultKPIs.mixGasolinaAditivada,
        volumeLubrificante: parsedData.volumeLubrificante ?? defaultKPIs.volumeLubrificante
      }
    } catch (error) {
      console.error('Error loading KPIs from localStorage:', error)
      return defaultKPIs
    }
  })

  const [editMode, setEditMode] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Save to localStorage whenever KPIs change
  useEffect(() => {
    if (editMode) return // Don't save while editing
    localStorage.setItem('fuelBiKPIs', JSON.stringify(kpis))
  }, [kpis, editMode])

  const handleSave = () => {
    localStorage.setItem('fuelBiKPIs', JSON.stringify(kpis))
    setEditMode(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleCancel = () => {
    const saved = localStorage.getItem('fuelBiKPIs')
    if (saved) {
      setKpis(JSON.parse(saved))
    }
    setEditMode(false)
  }

  const handleVolumeMargemChange = (produto, field, value) => {
    setKpis(prev => ({
      ...prev,
      volumeMargem: {
        ...prev.volumeMargem,
        [produto]: {
          ...prev.volumeMargem[produto],
          [field]: parseFloat(value) || 0
        }
      }
    }))
  }

  const handleLucroBrutoChange = (produto, value) => {
    setKpis(prev => ({
      ...prev,
      lucroBruto: {
        ...prev.lucroBruto,
        [produto]: parseFloat(value) || 0
      }
    }))
  }

  const produtos = [
    { key: 'gasolinaComum', label: 'Gasolina Comum' },
    { key: 'gasolinaAditivada', label: 'Gasolina Aditivada' },
    { key: 'etanol', label: 'Etanol' },
    { key: 'etanolAditivado', label: 'Etanol Aditivado' },
    { key: 'dieselS10', label: 'Diesel S10' },
    { key: 'dieselS500', label: 'Diesel S500' }
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Configuração de KPIs</h2>
          <p className="text-muted mb-0">
            Defina metas e indicadores-chave de performance para o negócio
          </p>
        </div>
        {!editMode ? (
          <Button variant="primary" onClick={() => setEditMode(true)}>
            Editar KPIs
          </Button>
        ) : (
          <div>
            <Button variant="success" className="me-2" onClick={handleSave}>
              Salvar
            </Button>
            <Button variant="secondary" onClick={handleCancel}>
              Cancelar
            </Button>
          </div>
        )}
      </div>

      {showSuccess && (
        <Alert variant="success" dismissible onClose={() => setShowSuccess(false)}>
          KPIs salvos com sucesso!
        </Alert>
      )}

      {/* Volume e Margem por Produto */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Volume e Margem por Produto</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Defina metas mensais de volume (em litros) e margem bruta (%) para cada produto.
              </p>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Meta Volume (L/mês)</th>
                    <th>Meta Margem Bruta (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.map(produto => (
                    <tr key={produto.key}>
                      <td><strong>{produto.label}</strong></td>
                      <td>
                        {editMode ? (
                          <Form.Control
                            type="number"
                            value={kpis.volumeMargem[produto.key].volumeTarget}
                            onChange={(e) => handleVolumeMargemChange(produto.key, 'volumeTarget', e.target.value)}
                            placeholder="Ex: 50000"
                          />
                        ) : (
                          <span>{kpis.volumeMargem[produto.key].volumeTarget.toLocaleString('pt-BR')} L</span>
                        )}
                      </td>
                      <td>
                        {editMode ? (
                          <Form.Control
                            type="number"
                            step="0.1"
                            value={kpis.volumeMargem[produto.key].margemTarget}
                            onChange={(e) => handleVolumeMargemChange(produto.key, 'margemTarget', e.target.value)}
                            placeholder="Ex: 25.5"
                          />
                        ) : (
                          <span>{kpis.volumeMargem[produto.key].margemTarget.toFixed(1)}%</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Lucro Bruto por Produto */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card>
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Lucro Bruto por Produto</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Defina metas mensais de lucro bruto (em R$) para cada produto.
              </p>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Meta Lucro Bruto (R$/mês)</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.map(produto => (
                    <tr key={produto.key}>
                      <td><strong>{produto.label}</strong></td>
                      <td>
                        {editMode ? (
                          <Form.Control
                            type="number"
                            value={kpis.lucroBruto[produto.key]}
                            onChange={(e) => handleLucroBrutoChange(produto.key, e.target.value)}
                            placeholder="Ex: 75000"
                          />
                        ) : (
                          <span>
                            {new Intl.NumberFormat('pt-BR', {
                              style: 'currency',
                              currency: 'BRL'
                            }).format(kpis.lucroBruto[produto.key])}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Mix de Gasolina Aditivada e Volume de Lubrificante */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card className="h-100">
            <Card.Header className="bg-warning">
              <h5 className="mb-0">Mix de Gasolina Aditivada</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Percentual desejado de gasolina aditivada no mix total de gasolinas.
              </p>
              <Form.Group>
                <Form.Label>Meta de Mix (%)</Form.Label>
                {editMode ? (
                  <Form.Control
                    type="number"
                    step="0.1"
                    value={kpis.mixGasolinaAditivada}
                    onChange={(e) => setKpis(prev => ({
                      ...prev,
                      mixGasolinaAditivada: parseFloat(e.target.value) || 0
                    }))}
                    placeholder="Ex: 35"
                  />
                ) : (
                  <div className="mt-2">
                    <h3 className="text-warning">{kpis.mixGasolinaAditivada.toFixed(1)}%</h3>
                  </div>
                )}
                <Form.Text className="text-muted">
                  Percentual de Gasolina Aditivada / Total de Gasolinas (Comum + Aditivada)
                </Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-3">
          <Card className="h-100">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Volume de Lubrificante</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Meta mensal de volume de lubrificantes (em litros).
              </p>
              <Form.Group>
                <Form.Label>Meta Volume (L/mês)</Form.Label>
                {editMode ? (
                  <Form.Control
                    type="number"
                    value={kpis.volumeLubrificante}
                    onChange={(e) => setKpis(prev => ({
                      ...prev,
                      volumeLubrificante: parseFloat(e.target.value) || 0
                    }))}
                    placeholder="Ex: 5000"
                  />
                ) : (
                  <div className="mt-2">
                    <h3 className="text-info">
                      {kpis.volumeLubrificante.toLocaleString('pt-BR')} L
                    </h3>
                  </div>
                )}
                <Form.Text className="text-muted">
                  Volume total de lubrificantes vendidos no mês
                </Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Summary Card */}
      <Card bg="light">
        <Card.Body>
          <h5 className="mb-3">Resumo de KPIs Configurados</h5>
          <Row>
            <Col md={6}>
              <ul className="mb-0">
                <li>
                  <strong>Total Volume Meta:</strong>{' '}
                  {Object.values(kpis.volumeMargem)
                    .reduce((sum, p) => sum + p.volumeTarget, 0)
                    .toLocaleString('pt-BR')} L/mês
                </li>
                <li>
                  <strong>Total Lucro Bruto Meta:</strong>{' '}
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(
                    Object.values(kpis.lucroBruto).reduce((sum, v) => sum + v, 0)
                  )}
                </li>
              </ul>
            </Col>
            <Col md={6}>
              <ul className="mb-0">
                <li>
                  <strong>Mix Gasolina Aditivada:</strong> {kpis.mixGasolinaAditivada.toFixed(1)}%
                </li>
                <li>
                  <strong>Volume Lubrificante:</strong>{' '}
                  {kpis.volumeLubrificante.toLocaleString('pt-BR')} L/mês
                </li>
              </ul>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Info Note */}
      <Card bg="light" className="mt-3">
        <Card.Body>
          <Card.Text className="text-muted mb-0">
            <strong>Nota:</strong> Estes KPIs serão utilizados como referência nas outras abas
            para comparação entre metas e resultados reais. As configurações são salvas localmente
            e quando a API for integrada, poderão ser sincronizadas com o backend.
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default KPIs
