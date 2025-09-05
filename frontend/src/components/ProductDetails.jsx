import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api'

export default function ProductDetails(){
  const { id } = useParams()
  const [p, setP] = useState(null)
  useEffect(() => {
    api.get(`/products/${id}`).then(({data}) => setP(data))
  }, [id])

  if (!p) return <div className="card"><p>Loading...</p></div>

  return (
    <div className="card">
      <div className="header">
        <h2 style={{margin:0}}>{p.name}</h2>
        <Link to={`/edit/${p._id}`} className="btn secondary">Edit</Link>
      </div>
      {p.imageURL && <img src={p.imageURL} alt={p.name} style={{maxWidth:'100%',borderRadius:12,marginBottom:12}} />}
      <p><strong>Category:</strong> {p.category}</p>
      <p><strong>Price:</strong> ${p.price}</p>
      <p><strong>Stock:</strong> {p.stock}</p>
      <p style={{opacity:.8}}>{p.description}</p>
      <Link to="/" className="btn">← Back</Link>
    </div>
  )
}
