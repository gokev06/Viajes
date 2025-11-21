import { BrowserRouter, Routes, Route , Navigate} from 'react-router-dom';
import Login from './pages/login';
import Carros from './pages/Carros';
import Viajes from './pages/Viajes';
import { Navigation } from './components/Navigation';

function App() {
  return (
    <BrowserRouter>

      <Navigation></Navigation>

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path='/carros' element={<Carros />} />
        <Route path='/viajes' element={<Viajes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
