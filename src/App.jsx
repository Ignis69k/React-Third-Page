import { BrowserRouter, Router,Route, Routes } from 'react-router-dom'
import './App.css'
import Title from './component/Title'
import PageA from './pages/PageA'
import PageB from './pages/PageB'
import PageC from './pages/PageC'
import PageD from './pages/PageD'
import PageE from './pages/PageE'
import PageF from './pages/PageF'
import PageG from './pages/PageG'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Title" element={<Title />} />
          <Route path="/PageA" element={<PageA />} />
          <Route path="/PageB" element={<PageB />} />
          <Route path="/PageC" element={<PageC />} />
          <Route path="/PageD" element={<PageD />} />
          <Route path="/PageE" element={<PageE />} />
          <Route path="/PageF" element={<PageF />} />
          <Route path="/PageG" element={<PageG />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
