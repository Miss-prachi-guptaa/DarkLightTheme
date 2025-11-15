
import './App.css'
import { Home } from './components/hooks/useContext/Home'
import { ThemeProvider } from './components/hooks/useContext/Theme'


function App() {


  return (
    <>
      <ThemeProvider>
        <Home />
      </ThemeProvider>

    </>
  )
}

export default App
