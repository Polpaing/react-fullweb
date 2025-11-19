import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';

const App = () => {
  return (
    <>
      <div className='min-h-screen flex flex-col bg-gray-50'>
        <Router>
          <Header />
          <main className='container flex-grow mx-auto px-4 py-12'>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/service' element={<Service />} />
              <Route path='/contact' element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </Router>
      </div>
    </>
  )
}

export default App