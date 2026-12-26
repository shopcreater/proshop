import './App.css'
const products=[
 {name:'Luxury Sneakers',price:'₹4,999',img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'},
 {name:'Classic Watch',price:'₹6,499',img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'},
 {name:'Designer Bag',price:'₹3,299',img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600'},
 {name:'Sunglasses',price:'₹1,999',img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600'},
]
export default function App(){
 return <div className="app">
  <aside className="sidebar"><h1>ProShop</h1><p>🏠 Home</p><p>🔍 Explore</p><p>🎬 Reels</p><p>💬 Messages</p><p>🛍️ Shop</p><p>👤 Profile</p></aside>
  <main className="main">
   <h2>Discover your style ✨</h2>
   <div className="stories">{['Your Story','Fashion','Sneakers','Beauty','Luxury'].map(s=><div className="story" key={s}><div className="ring">{s[0]}</div><span>{s}</span></div>)}</div>
   <div className="post"><b>fashion_world</b><span> • Chennai</span><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"/><p>❤️ 1,249 likes</p><p><b>fashion_world</b> New collection is here!</p></div>
   <h3 className="title">Curated for you</h3>
   <div className="products">{products.map(p=><div className="card" key={p.name}><img src={p.img}/><h4>{p.name}</h4><p>{p.price}</p><button>Add to Cart</button></div>)}</div>
  </main>
 </div>
}