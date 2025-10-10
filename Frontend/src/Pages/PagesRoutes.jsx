import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Post from './Post'


const PagesRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/post' element={<Post />} />
    </Routes>
      

  )
}

export default PagesRoutes
