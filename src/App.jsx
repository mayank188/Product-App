import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ProductProvider } from './context/ProductContext'
import { ThemeProvider } from './context/ThemeContext'
import MainLayout from './components/layout/MainLayout'
import ProductWizard from './pages/ProductWizard'
import ProductList from './pages/ProductList'
import Dashboard from './pages/Dashboard'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <ThemeProvider>
      <ProductProvider>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/create" element={<ProductWizard />} />
              <Route path="/products/edit/:id" element={<ProductWizard />} />
              <Route path="/products/:id" element={<ProductDetails />} />

            </Routes>
          </MainLayout>
        </Router>
      </ProductProvider>
    </ThemeProvider>
  )
}

export default App