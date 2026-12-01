import { queryOptions } from '@tanstack/react-query';
export type Anime = {
 id:number; title:{romaji:string; english:string|null}; description:string|null;
 genres:string[]; averageScore:number; episodes:number|null; seasonYear:number;
 coverImage:{extraLarge:string}; bannerImage:string|null;
 trailer:{id:string;site:string}|null; displayTitle:string; synopsis:string; format:string;
};
export type Catalogue = { anime: Anime[]; offline: boolean; requestedOffline: boolean };
export const genres = [{ value: 'all', label: 'Tous' }, { value: 'Action', label: 'Action' }, { value: 'Adventure', label: 'Aventure' }, { value: 'Fantasy', label: 'Fantasy' }, { value: 'Romance', label: 'Romance' }, { value: 'Drama', label: 'Drame' }, { value: 'Comedy', label: 'Comédie' }, { value: 'Sci-Fi', label: 'Science-fiction' }];
export function filterAnime(anime: Anime[], search = '', genre = 'all', format = 'all', sort = 'popular') {
 const normalized = search.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
 return anime.filter(a => `${a.displayTitle} ${a.title.romaji} ${a.title.english ?? ''}`.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(normalized) && (genre === 'all' || a.genres.includes(genre)) && (format === 'all' || a.format === format)).sort((a,b) => sort === 'rating' ? (b.averageScore ?? 0)-(a.averageScore ?? 0) : sort === 'recent' ? (b.seasonYear ?? 0)-(a.seasonYear ?? 0) : sort === 'title' ? a.displayTitle.localeCompare(b.displayTitle, 'fr') : 0);
}
export function toggleFavorite(ids: number[], id: number) { return ids.includes(id) ? ids.filter(i => i !== id) : [...ids,id]; }
export function trailerUrl(anime: Anime) {
 const trailer = anime.trailer;
 const id=trailer?.id.trim();
 return trailer?.site === 'youtube' && id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
export const catalogueOptions = (offline = false) => queryOptions({
 queryKey: ['anime', offline], staleTime: 600_000, retry: false,
 queryFn: async (): Promise<Catalogue> => {
  const { default: local } = await import('@/data/anime.json');
  if (offline) return { anime: local, offline: true, requestedOffline: true };
  try {
   const response = await fetch('https://graphql.anilist.co', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(5500), body: JSON.stringify({ query: '{ Page(perPage: 18) { media(type: ANIME, sort: POPULARITY_DESC, isAdult: false) { id title { romaji english } description genres averageScore episodes seasonYear format coverImage { extraLarge } bannerImage trailer { id site } } } }' }) });
   if (!response.ok) throw new Error('AniList indisponible');
   const result = await response.json() as { data?: { Page?: { media?: Anime[] } }; errors?: unknown[] };
   const media = result.data?.Page?.media;
   if (!media || result.errors) throw new Error('Réponse AniList invalide');
   return { anime: media.map(a => { const known = local.find(l => l.id === a.id); return known ? { ...a, displayTitle: known.displayTitle, synopsis: known.synopsis, coverImage: known.coverImage, bannerImage: known.bannerImage } : { ...a, displayTitle: a.title.english ?? a.title.romaji, synopsis: (a.description ?? '').replace(/<[^>]*>/g, ''), coverImage:{extraLarge:'/images/placeholder.svg'}, bannerImage:null }; }), offline: false, requestedOffline: false };
  } catch { return { anime: local, offline: true, requestedOffline: false }; }
 }
});
export const pageMeta = (title: string, description: string) => ({ meta: [{ title: `${title} · MON ANIME` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · MON ANIME` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] });
