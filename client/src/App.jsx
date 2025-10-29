import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Login from './auth/login.jsx'
import Signin from './auth/signin.jsx'
import CreateNews from './news/CreateNews.jsx'
import NewsList from './news/listnews.jsx'
export default function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Signin />} />

          <Route path="/news/create" element={<CreateNews />} />
          <Route path="/newslist" element={<NewsList />} />
        </Routes>
      </Router>
    </div>
  )
}
