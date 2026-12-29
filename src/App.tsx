import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {MainLayout} from './components/layouts/MainLayout.tsx'

function App() {

  return (
     <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />} >
            <Route path="*" element={<>Hello</>} />
          </Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App
