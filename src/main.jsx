import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import RecordDetail from './RecordDetail.jsx'
import EditRecord from './EditRecord.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<App />} />

        <Route path="/detail" element={<RecordDetail />} />
<Route path="/edit" element={<EditRecord />} />
      </Routes>

    </BrowserRouter>

  </StrictMode>,
)
