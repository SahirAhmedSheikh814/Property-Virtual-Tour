import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import ParenMap from './pages/ParenMap'
import FursanStreet from './pages/IlyalAlFursanStreet'
import Street1 from './pages/Street1'
import Town from './pages/Town'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<ParenMap />} />
          <Route path='/town' element={<Town />} />
          <Route path='/iyal-al-fursan/3d' element={<FursanStreet />} />
          <Route path='/street/3d/:index' element={<Street1 />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
