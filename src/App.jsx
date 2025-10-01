import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Nav/NavBar';
import './App.css';

//pages
import People from './pages/People';
import Planet from './pages/Planet';
import Starships from './pages/Starships';

function App() {

  return (
    <>
    <main className='App'>
      <NavBar />
      <Routes>
        <Route path="/" element={<People />} />
        <Route path="/planet" element={<Planet />} />
        <Route path="/ship" element={<Starships />} />  
      </Routes>
      </main>
    </>
  )
}

export default App
