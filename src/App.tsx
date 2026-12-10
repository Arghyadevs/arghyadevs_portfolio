import { lazy, Suspense } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Portfolio from './Portfolio'

const ArticlesPage = lazy(() => import('./ArticlesPage'))
const AiPoweredApplications = lazy(() => import('./ai-powered-applications'))
const SmartCitiesPage = lazy(() => import('./SmartCitiesPage'))

export default function App() {
  return (
    <Suspense fallback={<p role="status" className="route-status">Loading…</p>}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/ai-powered-applications" element={<AiPoweredApplications />} />
        <Route path="/SmartCitiesPage" element={<SmartCitiesPage />} />
        <Route path="*" element={<main className="route-status">Page unavailable. <Link to="/">Return to the portfolio ↗</Link></main>} />
      </Routes>
    </Suspense>
  )
}
