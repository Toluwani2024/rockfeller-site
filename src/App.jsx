import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
     <Header/>
     <Hero/>
     <About/>
     <Gallery/>
     <Contact/>
     <Footer/>
    </div>
  )
}

export default App