import React from 'react'

import Header from './components/Header'
import About from './components/About'
import Project from './components/Project'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { ToastContainer } from 'react-toastify';
  

const App = () => {
  return (
    <div className='w-full overflw-hidden'>
      <ToastContainer/>
      <Header/>
      <About/>
      <Project/>
      <Testimonials/>
      <Contact/>
      <Footer/>
      
    </div>
  )
}

export default App
