import { useState } from 'react'
import {BrowserRouter, Route, Routes}  from 'react-router-dom'
import './App.css'
import Home from './routers/Home'
import Navigation from './component/Navigation'

function App() {

  return (
    <BrowserRouter>
      <Navigation  />
      <Routes>
        <Route path='/' element={<Home />}></Route>

      </Routes>
    
    </BrowserRouter>
  )
}

export default App
