import React, { useEffect, useState } from 'react';

export default function MovieModal({ movie, onClose }) {
  const [notes, setNotes] = useState([]);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/notes?movieId=${encodeURIComponent(movie.title)}`, { headers: { 'x-user': localStorage.getItem('jaymes-user') || '' } });
      const j = await res.json();
      setNotes(j || []);
    })();
  }, [movie]);

  async function addNote() {
    if (!text.trim()) return;
    await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type':'application/json', 'x-user': localStorage.getItem('jaymes-user')||'' }, body: JSON.stringify({ movieId: movie.title, text }) });
    setText('');
    const r = await (await fetch(`/api/notes?movieId=${encodeURIComponent(movie.title)}`, { headers: { 'x-user': localStorage.getItem('jaymes-user')||'' } })).json();
    setNotes(r || []);
  }

  return (
    <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,0.8)', display:'flex', alignItems:'center', justifyContent:'center', padding:20}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:'#111', borderRadius:12, padding:20, width:'90%', maxWidth:900}}>
        <div style={{display:'flex', gap:16}}>
          {movie.poster && <img src={movie.poster} style={{width:180, borderRadius:8}} alt="poster" />}
          <div style={{flex:1}}>
            <h2 style={{margin:0}}>{movie.title} {movie.year? `(${movie.year})` : ''}</h2>
            <p style={{opacity:0.8}}>{movie.overview}</p>
            <div style={{marginTop:10, display:'flex', gap:8, alignItems:'center'}}>
              <div style={{color:'#34d399'}}>{movie.rt? `🍅 ${movie.rt}` : 'No RT'}</div>
              {movie.trailer && <button className="btn" onClick={() => window.open(movie.trailer, '_blank', 'noopener')}>🚀 Trailer</button>}
            </div>
            <div style={{marginTop:12}}>
              <button onClick={()=>setOpen(o=>!o)} className="btn">{open? 'Hide notes' : `Show notes (${notes.length})`}</button>
              {open && (
                <div style={{marginTop:8, maxHeight:200, overflow:'auto'}}>
                  {notes.map(n=>(
                    <div key={n.id} style={{background:'#0b0b0b', padding:8, borderRadius:8, marginBottom:6}}>
                      <div style={{fontSize:12, opacity:0.8}}>{n.author} · {new Date(n.createdAt).toLocaleString()}</div>
                      <div style={{marginTop:4}}>{n.text}</div>
                    </div>
                  ))}
                  <div style={{display:'flex', gap:8, marginTop:8}}>
                    <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a note..." style={{flex:1, padding:8, borderRadius:8, border:'1px solid #222', background:'#000', color:'#fff'}} />
                    <button onClick={addNote} className="btn">Add</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={{marginTop:12, textAlign:'right'}}><button onClick={onClose} className="btn" style={{background:'#333'}}>Close</button></div>
      </div>
    </div>
  );
}
