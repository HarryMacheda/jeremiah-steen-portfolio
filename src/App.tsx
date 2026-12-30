import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {MainLayout} from './components/layouts/MainLayout.tsx'
import Home from './pages/home/index.tsx'
import Project from './pages/project/index.tsx'

function App() {
  return (
     <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />} >
            <Route path="*" element={<Home/>} />
            <Route path=":slug" element={<Project />} />
          </Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App
