import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Hiring } from './pages/Hiring'
import { Home } from './pages/Home'
import { Jobs } from './pages/Jobs'
import { Leadership } from './pages/Leadership'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import { Studio } from './pages/Studio'
import { SubmitCv } from './pages/SubmitCv'
import { Training } from './pages/Training'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/studio" element={<Studio />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hiring" element={<Hiring />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="submit-cv" element={<SubmitCv />} />
          <Route path="training" element={<Training />} />
          <Route path="services" element={<Services />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<Navigate to="/studio" replace />} />
          <Route path="work" element={<Navigate to="/jobs" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
