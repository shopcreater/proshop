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
["Watch","₹1,999","https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"],
["Nature Painting","₹1,799","https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=700"],
]
const people=["arun_kumar","priya_style","kavin_art","divya_fashion","rahul_official"]
export default function App(){
const [page,setPage]=useState('home')
const [like,setLike]=useState({})
const [save,setSave]=useState({})
const [follow,setFollow]=useState({})
const [open,setOpen]=useState(null)
const [comments,setComments]=useState({})
const [ctext,setCtext]=useState('')
const [order,setOrder]=useState(null)
const [calling,setCalling]=useState(null)
const [story,setStory]=useState(null)
const [msgs,setMsgs]=useState(['Hi 👋 ShopArt ku welcome','Enna item venum?'])
const [text,setText]=useState('')
const followers=1240+Object.values(follow).filter(Boolean).length
const send=()=>{if(!text)return;setMsgs([...msgs,text,'Seri, order confirm pannidalam ✅']);setText('')}
const addComment=i=>{if(!ctext)return;setComments({...comments,[i]:[...(comments[i]||[]),ctext]});setCtext('')}
return <div className="app">
<header><h1>ShopArt</h1><div className="hicons"><span onClick={()=>setPage('notify')}>❤️</span><span onClick={()=>setPage('chat')}>✉️</span></div></header>

{page=='home'&&<div>
<div className="stories">{items.map((x,i)=><div key={i} onClick={()=>setStory(x)}><img src={x[2]}/><p>{x[0].split(' ')[0]}</p></div>)}</div>
{items.map((x,i)=><div className="card" key={i}>
<div className="top"><div className="dp"></div><div><b>shopart</b><p className="small">Madurai, Tamil Nadu</p></div>
<button className="follow" onClick={()=>setFollow({...follow,shopart:!follow.shopart})}>{follow.shopart?'Following':'Follow'}</button></div>
<img src={x[2]} onDoubleClick={()=>setLike({...like,[i]:true})}/>
<div className="icons"><span onClick={()=>setLike({...like,[i]:!like[i]})}>{like[i]?'❤️':'🤍'}</span>
<span onClick={()=>setOpen(open==i?null:i)}>💬</span>
<span onClick={()=>{navigator.clipboard?.writeText(location.href);alert('Link copy aayiduchu 🔗 Share pannu da')}}>↗️</span>
<span className="save" onClick={()=>setSave({...save,[i]:!save[i]})}>{save[i]?'🔖':'🏷️'}</span></div>
<p className="cap"><b>{like[i]?129:128} likes</b><br/><b>shopart</b> {x[0]} - {x[1]} ✨</p>
{open==i&&<div className="comments">{(comments[i]||['Super item 🔥','Price nalla iruku']).map((c,j)=><p key={j}><b>user{j+1}</b> {c}</p>)}
<div className="send"><input value={ctext} onChange={e=>setCtext(e.target.value)} placeholder="Comment podu..."/><button onClick={()=>addComment(i)}>Post</button></div></div>}
<button onClick={()=>setOrder(x)}>🛒 Order Now - {x[1]}</button>
</div>)}
</div>}

{page=='reels'&&<div className="reels">{items.map((x,i)=>
<div className="reel" key={i}><img src={x[2]}/><div className="rtext"><h3>@shopart</h3><p>{x[0]} {x[1]}</p><button onClick={()=>setOrder(x)}>Order Now</button></div>
<div className="ricons"><span onClick={()=>setLike({...like,[i]:!like[i]})}>{like[i]?'❤️':'🤍'}</span>💬<span>↗️</span><span onClick={()=>setSave({...save,[i]:!save[i]})}>🔖</span></div></div>)}
</div>}

{page=='notify'&&<div className="list"><h2>❤️ Notifications</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><p><b>{p}</b> {i%2?'un post like pannanga ❤️':'unna follow pannanga'}</p>
<button className="follow" onClick={()=>setFollow({...follow,[p]:!follow[p]})}>{follow[p]?'Following':'Follow Back'}</button></div>)}
</div>}

{page=='chat'&&<div className="chat">
<div className="top"><div className="dp"></div><b>shopart</b><p className="small">Active now 🟢</p></div>
<div className="msgs">{msgs.map((m,i)=><p key={i} className={i%2?'me':'them'}>{m}</p>)}</div>
<div className="send"><input value={text} onChange={e=>setText(e.target.value)} placeholder="Message..."/><button onClick={send}>Send</button></div>
</div>}

{page=='profile'&&<div className="profile">
<div className="dp big"></div><h2>shopart ✔️</h2><p>Fashion 👗 | Artwork 🎨<br/>Madurai 📍 Order panna message pannunga</p>
<div className="stats"><div><b>9</b><p>Posts</p></div>
<div onClick={()=>setPage('followers')}><b>{followers}</b><p>Followers</p></div>
<div onClick={()=>setPage('followers')}><b>{180+Object.values(follow).filter(Boolean).length}</b><p>Following</p></div></div>
<button onClick={()=>setPage('chat')}>Message</button>
<button onClick={()=>setPage('contacts')}>📞 Call</button>
<button onClick={()=>setPage('saved')}>🔖 Saved</button>
<div className="pgrid">{items.map((x,i)=><img key={i} src={x[2]}/>)}</div>
</div>}

{page=='followers'&&<div className="list"><h2>Followers</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><b>{p}</b>
<button className="follow" onClick={()=>setFollow({...follow,[p]:!follow[p]})}>{follow[p]?'Following':'Follow'}</button></div>)}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{page=='contacts'&&<div className="list"><h2>📞 Yaaruku call pannanum?</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><b>{p}</b>
<span className="callbtn" onClick={()=>setCalling(p)}>📞</span><span className="callbtn" onClick={()=>setCalling(p+' 🎥')}>🎥</span></div>)}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{page=='saved'&&<div className="list"><h2>🔖 Saved Items</h2>
{items.filter((x,i)=>save[i]).map((x,i)=><div className="row" key={i}><img className="thumb" src={x[2]}/><b>{x[0]} {x[1]}</b></div>)}
{!Object.values(save).some(Boolean)&&<p>Onnum save pannala da. Post la 🏷️ click pannu.</p>}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{order&&<div className="modal"><div className="box"><img src={order[2]}/><h2>{order[0]}</h2><h3>{order[1]}</h3>
<input placeholder="Un peru"/><input placeholder="Phone number"/><input placeholder="Address"/>
<button onClick={()=>{alert('Order Confirm ✅ ShopArt unaku message pannum');setOrder(null)}}>Confirm Order</button>
<button className="grey" onClick={()=>setOrder(null)}>Cancel</button></div></div>}

{calling&&<div className="callscreen"><div className="dp big"></div><h2>{calling}</h2><p>Calling...</p>
<div className="callrow"><span>🔇</span><span>🔊</span><span>🎥</span></div>
<button className="end" onClick={()=>setCalling(null)}>📞 End Call</button></div>}

{story&&<div className="storyview" onClick={()=>setStory(null)}><img src={story[2]}/><h2>{story[0]}</h2><p>{story[1]}</p></div>}

<nav><span onClick={()=>setPage('home')}>🏠</span><span onClick={()=>setPage('reels')}>🎬</span>
<span onClick={()=>setPage('notify')}>❤️</span><span onClick={()=>setPage('chat')}>💬</span>
<span onClick={()=>setPage('profile')}>👤</span></nav>
</div>}