import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ErrorBoundary from './components/ui/ErrorBoundary'
import Landing from './pages/Landing'
import Features from './pages/Features'
import Dashboard from './pages/Dashboard'
import RiskModule from './pages/modules/RiskModule'
import RouteModule from './pages/modules/RouteModule'
import InventoryModule from './pages/modules/InventoryModule'
import AnalyticsModule from './pages/modules/AnalyticsModule'

function wrap(element: JSX.Element, context: string) {
  return <ErrorBoundary context={context}>{element}</ErrorBoundary>
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"                   element={wrap(<Landing />,          'Landing')} />
          <Route path="/features"           element={wrap(<Features />,         'Features')} />
          <Route path="/dashboard"          element={wrap(<Dashboard />,        'Dashboard')} />
          <Route path="/modules/risk"       element={wrap(<RiskModule />,       'Risk Module')} />
          <Route path="/modules/routes"     element={wrap(<RouteModule />,      'Route Module')} />
          <Route path="/modules/inventory"  element={wrap(<InventoryModule />,  'Inventory Module')} />
          <Route path="/modules/analytics"  element={wrap(<AnalyticsModule />,  'Analytics Module')} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
