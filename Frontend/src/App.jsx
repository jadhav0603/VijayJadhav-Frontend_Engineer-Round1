import './App.css'
import Home from './Pages/Home'
import CityContextProvider from './ContextAPI/CityContexAPI'

function App() {

  return (
    <>
    <CityContextProvider>
      <Home />

    </CityContextProvider>
        
    </>
  )
}

export default App
