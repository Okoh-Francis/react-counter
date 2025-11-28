import React from 'react'
import './App.css/'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Counter from './component/Counter'
import Footer from './component/Footer'

const App = () => {
  return (
    <div>
      <h1>Hello World</h1>
      <Navbar/>
      <Hero/>
      <Counter/>
      <Footer/>
    </div>
  )
}

export default App;