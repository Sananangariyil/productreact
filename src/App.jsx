import { Route, Routes } from 'react-router-dom';
import './App.css'
import Display from './components/Display';
import Home from './components/Home'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Innerdisplay from './components/Innerdisplay';
import Naav from './components/Naav';

function App() {

  return (
    <>
      <Naav/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='view/:id' element={<Innerdisplay/>} />
      </Routes>
       
 
    </>
  )
}

export default App
