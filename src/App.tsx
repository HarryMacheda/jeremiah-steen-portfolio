import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {MainLayout} from './components/layouts/MainLayout.tsx'
import Home from './pages/home'
import Project from './pages/project'
import About from './pages/about'

function App() {
  return (
     <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />} >
            <Route path="*" element={<Home/>} />
            <Route path=":slug" element={<Project />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App
