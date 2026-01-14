import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { FixedSizeGrid as Grid } from 'react-window';
import { fetchPopularPages } from '../lib/tmdb';
const MovieModal = dynamic(() => import('../components/MovieModal'), { ssr:false });
const MovieCard = dynamic(() => import('../components/MovieCard'), { ssr:false });

const COLS = 5;
const ITEM_W = 220;
const ITEM_H = 320;

export default function Home(){
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=> {
    (async ()=> {
      try {
        setLoading(true);
        // seed with 5 pages first for fast initial load
        const seed = await fetchPopularPages(5, process.env.NEXT_PUBLIC_TMDB_KEY);
        setMovies(seed);
        // background load remaining pages (25 pages -> ~500)
        fetchPopularPages(25, process.env.NEXT_PUBLIC_TMDB_KEY).then(rest => {
          const map = new Map(seed.map(m=>[m.title,m]));
          rest.forEach(r=> { if(!map.has(r.title)) map.set(r.title,r); });
          setMovies(Array.from(map.values()));
        });
      } catch(e) { console.error(e); }
      setLoading(false);
    })();
  },[]);

  const filtered = useMemo(()=> movies.filter(m=> m.title.toLowerCase().includes(query.toLowerCase())), [movies, query]);

  const rowCount = Math.ceil(filtered.length / COLS);

  return (
    <div>
      <div style={{padding:20, display:'flex', alignItems:'center', gap:12}}>
        <h1 style={{margin:0}}>Jaymes's Movies</h1>
        <div style={{marginLeft:'auto', display:'flex', gap:8, alignItems:'center'}}>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search" style={{padding:8, borderRadius:8, border:'1px solid #222', background:'#000', color:'#fff'}} />
        </div>
      </div>

      <div style={{padding:20}}>
        <div style={{marginBottom:12}}>{loading? 'Loading...' : `${movies.length} movies loaded`}</div>
        <Grid
          columnCount={COLS}
          columnWidth={ITEM_W}
          height={Math.min(800, window.innerHeight - 180)}
          rowCount={rowCount}
          rowHeight={ITEM_H}
          width={ITEM_W * COLS}
        >
          {({columnIndex, rowIndex, style}) => {
            const index = rowIndex * COLS + columnIndex;
            const movie = filtered[index];
            if (!movie) return null;
            return (
              <div style={{...style, padding:8}}>
                <MovieCard movie={movie} onOpen={()=> setSelected(movie)} />
              </div>
            );
          }}
        </Grid>
      </div>

      {selected && <MovieModal movie={selected} onClose={()=> setSelected(null)} />}
    </div>
  );
}
