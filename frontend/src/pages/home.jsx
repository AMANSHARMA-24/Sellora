import Features from '@/components/ui/features'
import Footer from '@/components/ui/footer'
import Hero from '@/components/ui/hero'
import Navbar from '@/components/ui/navbar'
import React from 'react'


const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Features/>
        <Footer/>
    </div>
  )
}

export default Home