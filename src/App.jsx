import React from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import ContactUs from './pages/ContactUs'

const App = () => {
  return (
    <>
      <Header/>
      <Home/>
      <Products/>
      <About/>
      <ContactUs/>
    </>
  )
}

export default App