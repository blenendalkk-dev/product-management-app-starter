import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

export default function ProductList(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const load = async () => {
    setLoading(true)
    const params = {}
    if (search) params.search = search
    if (category) params.category = category
    const { data } = await api.get('/products', { params })
    setItems(data); setLoading(false)
  }

  useEffect(() => { load() }, [])

  const onDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    await api.delete(`/products/${id}`)
    load()
  }

  return (
    <div className="card">
      <div className="header">
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <h2 style={{margin:0}}>Products</h2>
          <span className="badge">{items.length} items</span>
        </div>
        <div className="toolbar">
          <input className="input" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
          <input className="input" placeholder="Filter by category..." value={category} onChange={e=>setCategory(e.target.value)} />
          <button className="btn secondary" onClick={load}>Apply</button>
        </div>
      </div>
      {loading ? <p>Loading...</p> : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(p => (
              <tr key={p._id}>
                <td><Link to={`/products/${p._id}`}>{p.name}</Link></td>
                <td>{p.category}</td>
                <td>${p.price}</td>
                <td>{p.stock}</td>
                <td style={{display:'flex',gap:8}}>
                  <Link to={`/edit/${p._id}`} className="btn secondary">Edit</Link>
                  <button className="btn danger" onClick={() => onDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
