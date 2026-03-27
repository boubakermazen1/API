import React from 'react'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Users from './pages/Users'
import Contact from './pages/Contact'
import Errorpage from './pages/Errorpage'

const App = () => {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/users' element={<Users />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/*' element={<Errorpage />} />
      </Routes>
    </div>
  );
}

export default App