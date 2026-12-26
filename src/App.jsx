import './App.css'
const items=[
["Summer Dress","Fashion","₹999","https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"],
["Men Shirt","Fashion","₹799","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"],
["Sneakers","Fashion","₹1,499","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
["Handbag","Fashion","₹1,199","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"],
["Sunset Painting","Artwork","₹2,499","https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"],
["Abstract Art","Artwork","₹1,999","https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600"],
["Portrait Art","Artwork","₹2,999","https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600"],
["Nature Painting","Artwork","₹1,799","https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600"],
["Watch","Fashion","₹1,999","https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
["Sunglasses","Fashion","₹599","https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"],
["Wall Art Frame","Artwork","₹1,299","https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"],
["Color Splash Art","Artwork","₹2,199","https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600"],
]
export default function App(){
return <div>
<header><h1>🛍️ ShopArt</h1><p>Fashion + Artwork</p></header>
<section className="hero"><h2>Discover Your Style ✨</h2><p>Dresses, Fashion & Beautiful Artwork - All in One Shop</p><button>Shop Now</button></section>
<h2 className="title">🔥 Trending Items</h2>
<div className="grid">{items.map((x,i)=>
<div className="card" key={i}><img src={x[3]}/><span>{x[1]}</span><h3>{x[0]}</h3><b>{x[2]}</b><button>Buy Now</button></div>)}
</div>
<footer>Made by Me ❤️ ShopArt</footer>
</div>}