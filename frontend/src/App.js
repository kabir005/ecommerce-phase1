import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductCard({p}) {
  return (
    <div className="card">
      <img src={p.image} alt={p.name} />
      <div className="body">
        <h3 style={{margin:0,fontSize:16}}>{p.name}</h3>
        <p style={{flex:1,fontSize:13,color:'#555'}}>{p.description}</p>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <strong>₹{p.price}</strong>
          <small style={{color:'#888'}}>{p.category}</small>
        </div>
      </div>
    </div>
  );
}

export default function App(){
  const [products,setProducts] = useState([]);
  const [page,setPage] = useState(1);
  const [limit] = useState(20);
  const [totalPages,setTotalPages] = useState(1);
  const [category,setCategory] = useState('');
  const [priceMin,setPriceMin] = useState('');
  const [priceMax,setPriceMax] = useState('');
  const [search,setSearch] = useState('');

  const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(()=> {
    const params = { page, limit };
    if (category) params.category = category;
    if (priceMin) params.priceMin = priceMin;
    if (priceMax) params.priceMax = priceMax;
    if (search) params.search = search;
    axios.get(`${API}/api/products`, { params }).then(res=>{
      setProducts(res.data.items);
      setTotalPages(res.data.totalPages || 1);
    }).catch(err=> console.error(err));
  }, [page, limit, category, priceMin, priceMax, search]);

  const categories = ['','Electronics','Clothing','Home','Books','Sports','Beauty'];

  return (
    <div className="container">
      <h1>Phase-1 Ecommerce — Product Listing</h1>

      <div className="filters" style={{marginTop:12}}>
        <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select value={category} onChange={e=>{ setCategory(e.target.value); setPage(1); }}>
          {categories.map(c=> <option key={c} value={c}>{c || 'All Categories'}</option>)}
        </select>
        <input placeholder="Min price" type="number" value={priceMin} onChange={e=>setPriceMin(e.target.value)} />
        <input placeholder="Max price" type="number" value={priceMax} onChange={e=>setPriceMax(e.target.value)} />
        <button onClick={()=>{ setPage(1); }}>Apply</button>
        <button onClick={()=>{ setCategory(''); setPriceMin(''); setPriceMax(''); setSearch(''); setPage(1); }}>Reset</button>
      </div>

      <div className="grid" style={{marginTop:12}}>
        {products.map(p=> <ProductCard key={p._id} p={p} />)}
      </div>

      <div className="pagination">
        <button onClick={()=>setPage(1)} disabled={page===1}>First</button>
        <button onClick={()=>setPage(p=> Math.max(1,p-1))} disabled={page===1}>Prev</button>
        <div style={{padding:'6px 10px'}}>Page {page} / {totalPages}</div>
        <button onClick={()=>setPage(p=> Math.min(totalPages,p+1))} disabled={page===totalPages}>Next</button>
        <button onClick={()=>setPage(totalPages)} disabled={page===totalPages}>Last</button>
      </div>
    </div>
  );
}
