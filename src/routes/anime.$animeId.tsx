import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Heart, Star } from 'lucide-react';
import { catalogueOptions, pageMeta } from '@/lib/anime';
import { BackLink,VideoButton,CatalogueSkeleton,CatalogueError,AnimeCard } from '@/components/anime/catalogue';
import { useFavorites } from '@/components/anime/favorites';
import { Button } from '@/components/ui/button';
export const Route=createFileRoute('/anime/$animeId')({
 loader:({context})=>context.queryClient.ensureQueryData(catalogueOptions()),
 head:({loaderData,params})=> { const anime=loaderData?.anime.find(a=>a.id===Number(params.animeId)); return pageMeta(anime?.displayTitle ?? 'Anime introuvable',anime?.synopsis ?? 'Découvrez les fiches d’animes de MON ANIME.'); },
 pendingComponent:CatalogueSkeleton,errorComponent:CatalogueError,notFoundComponent:CatalogueError,
 component:Detail
});
function Detail() {
 const {animeId}=Route.useParams(); const {data}=useSuspenseQuery(catalogueOptions()); const {ids,toggle}=useFavorites(); const anime=data.anime.find(a=>a.id===Number(animeId));
 if(!anime) return <div className="empty-state"><h2>Anime introuvable</h2><BackLink /></div>;
 const saved=ids.includes(anime.id);
 return <main className="content-wrap detail-page"><BackLink /><div className="detail-layout"><img className="detail-poster" src={anime.coverImage.extraLarge} alt={`Affiche de ${anime.displayTitle}`} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='/images/placeholder.svg';}} /><div><div className="eyebrow">{anime.format==='MOVIE' ? 'Film d’animation' : 'Série d’animation'}</div><h1 className="detail-title">{anime.displayTitle}</h1><div className="hero-meta"><span className="flex items-center gap-1 text-rating"><Star size={14} fill="currentColor" />{(anime.averageScore/10).toFixed(1)} / 10</span><span>{anime.seasonYear}</span><span>{anime.episodes ?? '—'} épisodes</span></div><div className="detail-tags">{anime.genres.map(g=><span key={g}>{g}</span>)}</div><h2 className="mt-7 text-xl">Synopsis</h2><p className="detail-description">{anime.synopsis}</p><div className="hero-actions flex-wrap"><VideoButton anime={anime} /><Button variant="outline" size="lg" onClick={()=>toggle(anime.id,anime.displayTitle)} aria-pressed={saved}><Heart fill={saved ? 'currentColor' : 'none'} />{saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}</Button></div></div></div><h2 className="my-7 text-2xl">Dans le même univers</h2><div className="anime-grid">{data.anime.filter(a=>a.id!==anime.id && a.genres.some(g=>anime.genres.includes(g))).slice(0,6).map(a=><AnimeCard anime={a} key={a.id} />)}</div></main>;
}
