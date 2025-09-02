import { useState } from 'react'
import ShoppingCart from './components/ShoppingCart'
import { ThemeProvider } from './components/ThemeContext'
import Header from './components/Header'
import Content from './components/Content'
import RenderCounter from './components/RenderCounter'
import Form from './components/Form'
import RandomQuote from './components/RandomQuote'
import KeyTracker from './components/KeyTracker'
import ScrollToSection from './components/ScrollToSection'
import LoginForm from './components/LoginForm'
import LanguageContext from './components/LanguageContext'
function App() {
  return (
    <>
     <ShoppingCart />
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
    <RenderCounter />
    <Form />
    <RandomQuote />
    <KeyTracker />
    <ScrollToSection />
    <LoginForm />
    <LanguageContext/>
    </>
    
  )
}

export default App
