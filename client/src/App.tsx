import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollJourney } from './components/ScrollJourney'
import { EraPage } from './pages/EraPage'
import './styles/animations.css'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ScrollJourney />} />
        <Route path="/era/:eraId" element={<EraPage />} />
      </Routes>
    </BrowserRouter>
  )
}
