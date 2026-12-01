import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { catalogueOptions, pageMeta } from '@/lib/anime';
import { validateCatalogueSearch } from '@/lib/catalogue-search';
import { Hero, CatalogueGrid, CatalogueSkeleton, CatalogueError } from '@/components/anime/catalogue';
export const Route=createFileRoute('/')({
 validateSearch:validateCatalogueSearch,
 loaderDeps:({search})=>({offline:search.offline}),
 loader:({context,deps})=>context.queryClient.ensureQueryData(catalogueOptions(deps.offline)),
 head:()=>pageMeta('Découvrir les animes','Explorez MON ANIME : vos animes préférés, leurs fiches, bandes-annonces et votre sélection de favoris.'),
 pendingComponent:CatalogueSkeleton,
 errorComponent:CatalogueError,
 notFoundComponent:()=> <CatalogueError />,
 component:Index
});
function Index() {
 const search=Route.useSearch(); const navigate=Route.useNavigate(); const {data}=useSuspenseQuery(catalogueOptions(search.offline));
 const featured=data.anime.find(a=>a.id===113415);
 const onChange=(key:string,value:string)=>{ void navigate({search:prev=>key==='reset' ? {...prev,q:'',genre:'all',format:'all',sort:'popular'} : {...prev,[key]:value},replace:true,resetScroll:false}); };
 return <>{featured && <Hero anime={featured} />}<CatalogueGrid catalogue={data} search={search.q} genre={search.genre} format={search.format} sort={search.sort} onChange={onChange} /></>;
}
