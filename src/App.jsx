import './App.css'
import {useState} from 'react'
const items=[
["Summer Dress","₹999","https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700"],
["Men Shirt","₹799","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700"],
["Sneakers","₹1,499","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"],
["Handbag","₹1,199","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"],
["Sunset Painting","₹2,499","https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700"],
["Abstract Art","₹1,999","https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=700"],
["Portrait Art","₹2,999","https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=700"],
["Nature Painting","₹1,799","https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=700"],
["Watch","₹1,999","https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"],
]
export default function App(){
const [page,setPage]=useState('home')
const [story,setStory]=useState(null)
const [like,setLike]=useState({})
const [msgs,setMsgs]=useState(['Hi da! ShopArt ku welcome 👋','Enna item venum?'])
const [text,setText]=useState('')
const send=()=>{if(!text)return;setMsgs([...msgs,text,'Seri da, order confirm pannidalam ✅']);setText('')}
return <div className="app">
<header><h1>ShopArt</h1><div className="hicons"><span onClick={()=>alert('Calling ShopArt... 📞')}>📞</span><span onClick={()=>setPage('chat')}>✉️</span></div></header>

{page=='home'&&<div>
<div className="stories">{items.map((x,i)=><div key={i} onClick={()=>setStory(x)}><img src={x[2]}/><p>{x[0].split(' ')[0]}</p></div>)}</div>
<section className="hero"><h2>Discover Your Style ✨</h2><p>Fashion + Artwork Selling</p></section>
{items.map((x,i)=><div className="card" key={i}>
<div className="top"><div className="dp"></div><b>shopart</b><span className="dots">•••</span></div>
<img src={x[2]}/>
<div className="icons"><span onClick={()=>setLike({...like,[i]:!like[i]})}>{like[i]?'❤️':'🤍'}</span><span onClick={()=>setPage('chat')}>💬</span><span>↗️</span></div>
<p className="cap"><b>{x[0]}</b> {x[1]}</p><button onClick={()=>setPage('chat')}>Buy Now</button>
</div>)}
</div>}

{page=='reels'&&<div className="reels">{items.map((x,i)=>
<div className="reel" key={i}><img src={x[2]}/><div className="rtext"><h3>@shopart</h3><p>{x[0]} {x[1]}</p><button>Buy Now</button></div><div className="ricons">❤️<br/>💬<br/>↗️</div></div>)}
</div>}

{page=='chat'&&<div className="chat">
<div className="top"><div className="dp"></div><b>shopart</b><span className="dots" onClick={()=>alert('Calling ShopArt... 📞')}>📞 🎥</span></div>
<div className="msgs">{msgs.map((m,i)=><p key={i} className={i%2?'me':'them'}>{m}</p>)}</div>
<div className="send"><input value={text} onChange={e=>setText(e.target.value)} placeholder="Message..."/><button onClick={send}>Send</button></div>
</div>}

{page=='profile'&&<div className="profile">
<div className="dp big"></div><h2>shopart</h2><p>Fashion 👗 | Artwork 🎨<br/>Order panna message pannunga</p>
<div className="stats"><div><b>9</b><p>Posts</p></div><div><b>1,240</b><p>Followers</p></div><div><b>180</b><p>Following</p></div></div>
<button onClick={()=>setPage('chat')}>Message</button><button onClick={()=>alert('Calling ShopArt... 📞')}>Call</button>
<div className="pgrid">{items.map((x,i)=><img key={i} src={x[2]}/>)}</div>
</div>}

{story&&<div className="storyview" onClick={()=>setStory(null)}><img src={story[2]}/><h2>{story[0]}</h2><p>{story[1]}</p></div>}

<nav>
<span onClick={()=>setPage('home')}>🏠</span>
<span onClick={()=>setPage('reels')}>🎬</span>
<span onClick={()=>setPage('chat')}>💬</span>
<span onClick={()=>alert('Calling ShopArt... 📞')}>📞</span>
<span onClick={()=>setPage('profile')}>👤</span>
</nav>
</div>}