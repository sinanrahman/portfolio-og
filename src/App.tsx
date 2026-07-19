import { Routes, Route, useLocation } from 'react-router-dom'
import { PageTransition } from './components/PageTransition'
import { Index } from './pages/Index'
import { WorkPage } from './pages/WorkPage'
import { ResumePage } from './pages/ResumePage'

function AppRoutes() {
  const location = useLocation()

  return (
    <PageTransition>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/resume" element={<ResumePage />} />
      </Routes>
    </PageTransition>
  )
}

export default function App() {
  return <AppRoutes />
}
