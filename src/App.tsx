import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Jobs } from './pages/Jobs'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import { SubmitCv } from './pages/SubmitCv'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="submit-cv" element={<SubmitCv />} />
          <Route path="contact" element={<Contact />} />
          <Route path="work" element={<Navigate to="/jobs" replace />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
