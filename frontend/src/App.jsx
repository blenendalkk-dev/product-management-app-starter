import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductList from './components/ProductList.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductDetails from './components/ProductDetails.jsx'

export default function App(){
  return (
    <div className="container">
      <header className="header">
        <h1 style={{margin:0,fontWeight:800,letterSpacing:.3}}>🛒 Product Management</h1>
        <nav className="toolbar">
          <Link to="/" className="btn secondary">Dashboard</Link>
          <Link to="/create" className="btn">+ New Product</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/create" element={<ProductForm mode="create" />} />
        <Route path="/edit/:id" element={<ProductForm mode="edit" />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
      <footer style={{marginTop:24,opacity:.6,fontSize:12}}>Built with React + Vite</footer>
    </div>
  )
}
