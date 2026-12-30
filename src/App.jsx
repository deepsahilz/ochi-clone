import React from 'react'
import Navbar from './components/navbar'
import Landingpage from './components/landingpage'
import Marque from './components/marque'
import About from './components/about'
import Eyes from './components/eyes'
import Featured from './components/featured'
import Cards from './components/cards'
import Ready from './components/ready'
import Footer from './components/footer'
import LocomotiveScroll from 'locomotive-scroll';
import Review from './components/Review'

function App() {
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className='w-full h-screen bg-white'>
    <Navbar />
    <Landingpage />
    <Marque/>
    <About />
    <Eyes />
    <Featured />
    <Review />
    <Cards />
    <Ready />
    <Footer />
    </div>
  )
}

export default App