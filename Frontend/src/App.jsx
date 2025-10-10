import './App.css'
import Home from './Pages/Home'
import CityContextProvider from './ContextAPI/CityContexAPI'
import { BrowserRouter } from 'react-router-dom'
import PagesRoutes from './Pages/PagesRoutes'

function App() {

  return (
    <>
    <BrowserRouter>
    <CityContextProvider>
      <PagesRoutes />      

    </CityContextProvider>
    </BrowserRouter>
        
    </>
  )
}

export default App
