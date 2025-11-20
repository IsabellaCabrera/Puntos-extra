import './App.css'
import { BrowserRouter as Router, Routes,Route } from 'react-router'
import { DigimonList} from './pages/DigimonList'
import { FavoriteDigimon } from './pages/FavoriteComments'


function App() {
  

  return (
    <>
    <Router>
      <Routes>
        <Route path='/'element={<DigimonList />} />
        <Route path='/favorites' element={<FavoriteDigimon />} />
      </Routes>
    </Router>
    </>
  )
}

export default App