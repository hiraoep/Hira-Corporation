import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Admin } from './pages/Admin'
import { Contact } from './pages/Contact'
import { Hiring } from './pages/Hiring'
import { Home } from './pages/Home'
import { Jobs } from './pages/Jobs'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import { Training } from './pages/Training'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hiring" element={<Hiring />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="training" element={<Training />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<Admin />} />
          <Route path="submit-cv" element={<Navigate to="/jobs" replace />} />
          <Route path="work" element={<Navigate to="/jobs" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
