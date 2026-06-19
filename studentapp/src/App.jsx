import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter, Routes,Route,} from 'react-router-dom'
import View from './Components/View'
import Add from './Components/Add'
import Navbar from './Components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   
<BrowserRouter>
<Navbar/>
     <Routes>
       <Route path='/'element={<View/>}/>
       <Route path='/add'element={<Add/>}/>
     </Routes>
</BrowserRouter>
   </>
  )
}

export default App
