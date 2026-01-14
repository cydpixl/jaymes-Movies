import React from 'react';
export default function MovieCard({ movie, onOpen }) {
  return (
    <div onClick={onOpen} style={{cursor:'pointer', borderRadius:10, overflow:'hidden', background:'#111'}}>
      {movie.poster ? <img src={movie.poster} style={{width:'100%', height:220, objectFit:'cover'}} alt={movie.title} /> : <div style={{height:220, display:'flex', alignItems:'center', justifyContent:'center'}}>No poster</div>}
      <div style={{padding:8}}>
        <div style={{fontSize:14, fontWeight:600}}>{movie.title}</div>
        <div style={{fontSize:12, opacity:0.7}}>{movie.year || ''}</div>
      </div>
    </div>
  );
}
