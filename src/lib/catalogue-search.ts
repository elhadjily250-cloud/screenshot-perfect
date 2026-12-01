import type { SearchSchemaInput } from '@tanstack/react-router';
export type CatalogueSearch = { q: string; genre: string; format: string; sort: string; offline: boolean };
export function validateCatalogueSearch(s: Record<string, unknown> & SearchSchemaInput): CatalogueSearch {
 return { q:typeof s['q']==='string' ? s['q'] : '', genre:typeof s['genre']==='string' ? s['genre'] : 'all', format:typeof s['format']==='string' ? s['format'] : 'all', sort:typeof s['sort']==='string' ? s['sort'] : 'popular', offline:s['offline']===true || s['offline']==='true' };
}
