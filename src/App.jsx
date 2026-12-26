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
const [posts,setPosts]=useState(items);const [reels,setReels]=useState(items)
const [myStory,setMyStory]=useState(null)
const [like,setLike]=useState({});const [save,setSave]=useState({})
const [follow,setFollow]=useState({});const [open,setOpen]=useState(null)
const [comments,setComments]=useState({});const [ctext,setCtext]=useState('')
const [order,setOrder]=useState(null);const [calling,setCalling]=useState(null)
const [story,setStory]=useState(null);const [muted,setMuted]=useState(true)
const [msgs,setMsgs]=useState(['Hi 👋 ShopArt ku welcome','Enna item venum?'])
const [text,setText]=useState('')
const fileUrl=e=>{const f=e.target.files[0];return f?{url:URL.createObjectURL(f),video:f.type.startsWith('video')}:null}
const addStory=e=>{const f=fileUrl(e);if(f){setMyStory(f);setStory(['Your Story','',f.url,f.video])}}
const addReel=e=>{const f=fileUrl(e);if(f)setReels([['My Reel','₹999',f.url,f.video],...reels])}
const addPost=e=>{const f=fileUrl(e);if(f){setPosts([['My New Item','₹999',f.url,f.video],...posts]);setPage('home')}}
const send=()=>{if(!text)return;setMsgs([...msgs,text,'Seri, order confirm pannidalam ✅']);setText('')}
const addComment=i=>{if(!ctext)return;setComments({...comments,[i]:[...(comments[i]||[]),ctext]});setCtext('')}
const Media=({x,cls,sound})=>x[3]
?<video className={cls} src={x[2]} autoPlay loop playsInline muted={sound?muted:true} controls={cls=='storymedia'}/>
:<img className={cls} src={x[2]}/>
const Side=({i})=> <div className="sideicons">
<div onClick={()=>setLike({...like,[i]:!like[i]})}><span className="glass">{like[i]?'❤️':'♡'}</span><p>{like[i]?129:128}</p></div>
<div onClick={()=>setOpen(open==i?null:i)}><span className="glass">💬</span><p>24</p></div>
<div onClick={()=>{navigator.clipboard?.writeText(location.href);alert('Link copy aayiduchu 🔗')}}><span className="glass">➤</span><p>Share</p></div>
<div onClick={()=>setSave({...save,[i]:!save[i]})}><span className="glass">{save[i]?'🔖':'🏷️'}</span><p>Save</p></div>
</div>
return <div className="app">
<header><h1>ShopArt</h1><div className="hicons">
<span className="glass dark" onClick={()=>setPage('notify')}>♡</span>
<span className="glass dark" onClick={()=>setPage('chat')}>➤</span></div></header>

{page=='home'&&<div>
<div className="stories">
<label className="yourstory">{myStory?(myStory.video?<video src={myStory.url}/>:<img src={myStory.url}/>):<div className="dp"></div>}<span>+</span><p>Your story</p>
<input type="file" accept="image/*,video/*" hidden onChange={addStory}/></label>
{posts.map((x,i)=><div key={i} onClick={()=>setStory(x)}><Media x={x}/><p>{x[0].split(' ')[0]}</p></div>)}
</div>
{posts.map((x,i)=><div className="card" key={i}>
<div className="top"><div className="dp"></div><div><b>shopart</b><p className="small">Madurai, Tamil Nadu</p></div>
<button className="follow" onClick={()=>setFollow({...follow,shopart:!follow.shopart})}>{follow.shopart?'Following':'Follow'}</button></div>
<div className="photowrap"><Media x={x} cls="postimg"/><Side i={i}/></div>
<p className="cap"><b>{like[i]?129:128} likes</b><br/><b>shopart</b> {x[0]} - {x[1]} ✨</p>
{open==i&&<div className="comments">{(comments[i]||['Super item 🔥']).map((c,j)=><p key={j}><b>user{j+1}</b> {c}</p>)}
<div className="send"><input value={ctext} onChange={e=>setCtext(e.target.value)} placeholder="Comment podu..."/><button onClick={()=>addComment(i)}>Post</button></div></div>}
<button onClick={()=>setOrder(x)}>🛒 Order Now - {x[1]}</button>
</div>)}
</div>}

{page=='reels'&&<div>
<label className="addbtn">➕ Reel Add Pannu (Video)<input type="file" accept="video/*,image/*" hidden onChange={addReel}/></label>
<div className="reels">{reels.map((x,i)=>
<div className="reel" key={i}><Media x={x} sound/>
<span className="glass volume" onClick={()=>setMuted(!muted)}>{muted?'🔇':'🔊'}</span>
<div className="rtext"><div className="row2"><div className="dp"></div><h3>@shopart</h3>
<button className="follow2" onClick={()=>setFollow({...follow,shopart:!follow.shopart})}>{follow.shopart?'Following':'Follow'}</button></div>
<p>{x[0]} {x[1]}</p><button onClick={()=>setOrder(x)}>Order Now</button></div>
<Side i={i}/></div>)}
</div></div>}

{page=='notify'&&<div className="list"><h2>♡ Notifications</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><p><b>{p}</b> {i%2?'un post like pannanga ❤️':'unna follow pannanga'}</p>
<button className="follow" onClick={()=>setFollow({...follow,[p]:!follow[p]})}>{follow[p]?'Following':'Follow Back'}</button></div>)}</div>}

{page=='chat'&&<div className="chat">
<div className="top"><div className="dp"></div><div><b>shopart</b><p className="small">Active now 🟢</p></div></div>
<div className="msgs">{msgs.map((m,i)=><p key={i} className={i%2?'me':'them'}>{m}</p>)}</div>
<div className="send"><input value={text} onChange={e=>setText(e.target.value)} placeholder="Message..."/><button onClick={send}>➤</button></div></div>}

{page=='profile'&&<div className="profile">
<div className="dp big"></div><h2>shopart ✔️</h2><p>Fashion 👗 | Artwork 🎨<br/>Madurai 📍</p>
<div className="stats"><div><b>{posts.length}</b><p>Posts</p></div>
<div onClick={()=>setPage('followers')}><b>{1240+Object.values(follow).filter(Boolean).length}</b><p>Followers</p></div>
<div onClick={()=>setPage('followers')}><b>{180+Object.values(follow).filter(Boolean).length}</b><p>Following</p></div></div>
<button onClick={()=>setPage('chat')}>Message ➤</button>
<button onClick={()=>setPage('contacts')}>📞 Call</button>
<button onClick={()=>setPage('saved')}>🔖 Saved</button>
<div className="pgrid">{posts.map((x,i)=><Media key={i} x={x}/>)}</div></div>}

{page=='followers'&&<div className="list"><h2>Followers</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><b>{p}</b>
<button className="follow" onClick={()=>setFollow({...follow,[p]:!follow[p]})}>{follow[p]?'Following':'Follow'}</button></div>)}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{page=='contacts'&&<div className="list"><h2>📞 Yaaruku call pannanum?</h2>
{people.map((p,i)=><div className="row" key={i}><div className="dp"></div><b>{p}</b>
<span className="callbtn" onClick={()=>setCalling(p)}>📞</span><span className="callbtn" onClick={()=>setCalling(p+' 🎥')}>🎥</span></div>)}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{page=='saved'&&<div className="list"><h2>🔖 Saved Items</h2>
{posts.filter((x,i)=>save[i]).map((x,i)=><div className="row" key={i}><img className="thumb" src={x[2]}/><b>{x[0]} {x[1]}</b></div>)}
{!Object.values(save).some(Boolean)&&<p>Onnum save pannala da.</p>}
<button onClick={()=>setPage('profile')}>← Back</button></div>}

{order&&<div className="modal"><div className="box"><Media x={order}/><h2>{order[0]}</h2><h3>{order[1]}</h3>
<input placeholder="Un peru"/><input placeholder="Phone number"/><input placeholder="Address"/>
<button onClick={()=>{alert('Order Confirm ✅');setOrder(null)}}>Confirm Order</button>
<button className="grey" onClick={()=>setOrder(null)}>Cancel</button></div></div>}

{calling&&<div className="callscreen"><div className="dp big"></div><h2>{calling}</h2><p>Calling...</p>
<div className="callrow"><span className="glass">🔇</span><span className="glass">🔊</span><span className="glass">🎥</span></div>
<button className="end" onClick={()=>setCalling(null)}>📞 End Call</button></div>}

{story&&<div className="storyview">
<div className="progress"><div></div></div>
<div className="storytop"><div className="dp"></div><b>shopart</b><span>2h</span>
<span className="close" onClick={()=>setStory(null)}>✕</span></div>
<Media x={story} cls="storymedia"/>
<div className="storyside">
<span className="glass" onClick={()=>alert('Liked ❤️')}>♡</span>
<span className="glass" onClick={()=>{setStory(null);setPage('chat')}}>💬</span>
<span className="glass" onClick={()=>alert('Share panniyachu ➤')}>➤</span>
<span className="glass" onClick={()=>setMuted(!muted)}>{muted?'🔇':'🔊'}</span></div>
<div className="storybottom"><input placeholder="Reply to shopart..."/><span>❤️</span><span>➤</span></div>
<h2 className="storyname">{story[0]} {story[1]}</h2>
</div>}

<nav><span onClick={()=>setPage('home')}>⌂</span><span onClick={()=>setPage('reels')}>🎬</span>
<label className="plus">＋<input type="file" accept="image/*,video/*" hidden onChange={addPost}/></label>
<span onClick={()=>setPage('notify')}>♡</span><span onClick={()=>setPage('profile')}>👤</span></nav>
</div>}