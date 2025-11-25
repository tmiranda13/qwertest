import { useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import Home from './components/Home'
import Vendas from './components/tabs/Vendas'
import Compras from './components/tabs/Compras'
import Estoque from './components/tabs/Estoque'
import CustosMargens from './components/tabs/CustosMargens'
import Lubrificantes from './components/tabs/Lubrificantes'
import Financeiro from './components/tabs/Financeiro'
import KPIs from './components/tabs/KPIs'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onTabChange={setActiveTab} />
      case 'vendas':
        return <Vendas />
      case 'compras':
        return <Compras />
      case 'estoque':
        return <Estoque />
      case 'custos-margens':
        return <CustosMargens />
      case 'lubrificantes':
        return <Lubrificantes />
      case 'financeiro':
        return <Financeiro />
      case 'kpis':
        return <KPIs />
      default:
        return <Home onTabChange={setActiveTab} />
    }
  }

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container fluid>
          <Navbar.Brand href="#home" onClick={() => setActiveTab('home')}>
            Fuel BI Dashboard
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link
                active={activeTab === 'home'}
                onClick={() => setActiveTab('home')}
              >
                Home
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'vendas'}
                onClick={() => setActiveTab('vendas')}
              >
                Vendas
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'compras'}
                onClick={() => setActiveTab('compras')}
              >
                Compras
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'estoque'}
                onClick={() => setActiveTab('estoque')}
              >
                Estoque
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'custos-margens'}
                onClick={() => setActiveTab('custos-margens')}
              >
                Custos e Margens
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'lubrificantes'}
                onClick={() => setActiveTab('lubrificantes')}
              >
                Lubrificantes
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'financeiro'}
                onClick={() => setActiveTab('financeiro')}
              >
                Financeiro
              </Nav.Link>
              <Nav.Link
                active={activeTab === 'kpis'}
                onClick={() => setActiveTab('kpis')}
              >
                KPIs
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="px-4">
        {renderContent()}
      </Container>
    </div>
  )
}

export default App
