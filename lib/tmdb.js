export async function fetchPopularPages(pages = 15, tmdbKey = process.env.NEXT_PUBLIC_TMDB_KEY) {
  const collected = [];
  for (let p = 1; p <= pages; p++) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${tmdbKey}&page=${p}`);
    const j = await res.json();
    (j.results||[]).forEach((r) => {
      collected.push({
        id: `tmdb_${r.id}`,
        title: r.title,
        poster: r.poster_path ? `https://image.tmdb.org/t/p/w500${r.poster_path}` : undefined,
        year: r.release_date ? Number(r.release_date.slice(0,4)) : undefined,
        popularity: r.popularity,
        overview: r.overview
      });
    });
    // small delay to avoid rate bursts
    await new Promise(r => setTimeout(r, 110));
  }
  return collected;
}
