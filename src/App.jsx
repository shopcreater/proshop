import './App.css'
import {useState} from 'react'
const items=[
["Summer Dress","₹999","https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"],
["Men Shirt","₹799","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"],
["Sneakers","₹1,499","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
["Handbag","₹1,199","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"],
["Sunset Painting","₹2,499","https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"],
["Abstract Art","₹1,999","https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600"],
["Portrait Art","₹2,999","https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600"],
["Nature Painting","₹1,799","https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600"],
["Watch","₹1,999","https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
["Sunglasses","₹599","https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"],
["Wall Art","₹1,299","https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"],
["Color Art","₹2,199","https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600"],
]
export default function App(){
const [like,setLike]=useState({})
return <div>
<header><h1>ShopArt</h1><div>♡ &nbsp; ✉</div></header>
<div className="stories">{items.slice(0,8).map((x,i)=>
<div key={i}><img src={x[2]}/><p>{x[0].split(' ')[0]}</p></div>)}
</div>
<section className="hero"><h2>Discover Your Style ✨</h2><p>Fashion + Artwork</p></section>
<div className="grid">{items.map((x,i)=>
<div className="card" key={i}>
<div className="top"><div className="dp"></div><b>shopart</b></div>
<img src={x[2]}/>
<div className="icons"><span onClick={()=>setLike({...like,[i]:!like[i]})}>{like[i]?'❤️':'🤍'}</span><span>💬</span><span>↗️</span></div>
<p><b>{x[0]}</b> &nbsp; {x[1]}</p>
<button>Buy Now</button>
</div>)}
</div>
<nav>🏠 &nbsp;&nbsp; 🔍 &nbsp;&nbsp; ➕ &nbsp;&nbsp; 🎬 &nbsp;&nbsp; 👤</nav>
</div>}