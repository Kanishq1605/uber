import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import UserLogin from './pages/userlogin'
import UserSignup from './pages/usersignup'
import CaptainLogin from './pages/CaptainLogin'
import CaptainSignup from './pages/CaptainSignup'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/signup" element={<UserSignup />} />
      <Route path="/captain-signup" element={<CaptainSignup />} />
      <Route path="/captain-login" element={<CaptainLogin />} /> 
    </Routes>
  )
}

export default App