import { createContext, useContext, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { toggleFavorite } from '@/lib/anime';
const FavoritesContext = createContext<{ ids: number[]; toggle: (id: number, title: string) => void }>({ ids: [], toggle: () => {} });
export function FavoritesProvider({ children }: { children: ReactNode }) {
 const [ids, setIds] = useState<number[]>([]);
 const toggle = (id: number, title: string) => {
  toast.success(ids.includes(id) ? `${title} retiré des favoris` : `${title} ajouté aux favoris`);
  setIds(current => toggleFavorite(current, id));
 };
 return <FavoritesContext.Provider value={{ ids, toggle }}>{children}</FavoritesContext.Provider>;
}
export const useFavorites = () => useContext(FavoritesContext);
