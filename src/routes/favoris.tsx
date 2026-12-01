import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { catalogueOptions, pageMeta } from '@/lib/anime';
import { validateCatalogueSearch } from '@/lib/catalogue-search';
import { CatalogueGrid,CatalogueSkeleton,CatalogueError } from '@/components/anime/catalogue';
export const Route=createFileRoute('/favoris')({
 validateSearch:validateCatalogueSearch,
 loaderDeps:({search})=>({offline:search.offline}),
 loader:({context,deps})=>context.queryClient.ensureQueryData(catalogueOptions(deps.offline)),
 head:()=>pageMeta('Mes favoris','Retrouvez votre sélection personnelle d’animes sur MON ANIME.'),
 pendingComponent:CatalogueSkeleton,errorComponent:CatalogueError,notFoundComponent:CatalogueError,
 component:Favorites
});
function Favorites() {
 const search=Route.useSearch(); const navigate=Route.useNavigate(); const {data}=useSuspenseQuery(catalogueOptions(search.offline));
 const onChange=(key:string,value:string)=>{ void navigate({search:prev=>key==='reset' ? {...prev,q:'',genre:'all',format:'all',sort:'popular'} : {...prev,[key]:value},replace:true,resetScroll:false}); };
 return <div className="pt-10"><CatalogueGrid catalogue={data} favorites search={search.q} genre={search.genre} format={search.format} sort={search.sort} onChange={onChange} /></div>;
}
