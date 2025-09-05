import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'

const empty = { name:'', price:'', description:'', category:'', stock:'', imageURL:'' }

export default function ProductForm({ mode='create' }){
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (mode === 'edit' && id) {
      api.get(`/products/${id}`).then(({data}) => setForm({
        name: data.name, price: data.price, description: data.description,
        category: data.category, stock: data.stock, imageURL: data.imageURL || ''
      }))
    }
  }, [mode, id])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) }
    try {
      if (mode === 'create') await api.post('/products', payload)
      else await api.put(`/products/${id}`, payload)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Error saving product')
    }
  }

  const set = (k, v) => setForm(prev => ({...prev, [k]: v}))

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>{mode === 'create' ? 'Create Product' : 'Edit Product'}</h2>
      {error && <p style={{background:'#7f1d1d',padding:10,borderRadius:8}}>⚠️ {error}</p>}
      <form className="grid grid-2" onSubmit={submit}>
        <div>
          <label>Name</label>
          <input className="input" value={form.name} onChange={e=>set('name', e.target.value)} required />
        </div>
        <div>
          <label>Category</label>
          <input className="input" value={form.category} onChange={e=>set('category', e.target.value)} required />
        </div>
        <div>
          <label>Price</label>
          <input className="input" type="number" min="0" step="0.01" value={form.price} onChange={e=>set('price', e.target.value)} required />
        </div>
        <div>
          <label>Stock</label>
          <input className="input" type="number" min="0" step="1" value={form.stock} onChange={e=>set('stock', e.target.value)} required />
        </div>
        <div className="grid" style={{gridTemplateColumns:'1fr'}}>
          <label>Description</label>
          <textarea className="textarea" rows="4" value={form.description} onChange={e=>set('description', e.target.value)} required />
        </div>
        <div className="grid" style={{gridTemplateColumns:'1fr'}}>
          <label>Image URL (optional)</label>
          <input className="input" value={form.imageURL} onChange={e=>set('imageURL', e.target.value)} />
        </div>
        <div style={{gridColumn:'1 / -1', display:'flex', gap:8}}>
          <button className="btn" type="submit">{mode === 'create' ? 'Create' : 'Save Changes'}</button>
          <button className="btn secondary" type="button" onClick={()=>history.back()}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
