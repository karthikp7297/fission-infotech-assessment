
import './App.css';

import Navbar from './components/Navbar';
import Work from './components/Work';
import Services from './components/Services';
import Clients from './components/Clients';
import About from './components/About';
import Knowledge from './components/Knowledge';
import { Routes,Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path='/work' element={<Work />}>Work</Route>
        <Route path='/services' element={<Services />}>Services</Route>
        <Route path='/clients' element={<Clients />}>Clients</Route>
        <Route path='/about' element={<About />}>About</Route>
        <Route path='/knowledge' element={<Knowledge />}>Knowldge</Route>
      </Routes>
    </div>
  );
}

export default App;
