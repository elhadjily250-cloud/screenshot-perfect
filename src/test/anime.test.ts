import { describe, expect, it } from 'vitest';
import data from '@/data/anime.json';
import { filterAnime, toggleFavorite, trailerUrl } from '@/lib/anime';

describe('Catalogue et favoris', () => {
 it('recherche les titres et combine le genre avec le format', () => {
  expect(filterAnime(data, 'Naruto').map(a=>a.id)).toEqual([20]);
  expect(filterAnime(data, '', 'Romance', 'MOVIE').map(a=>a.id)).toEqual([20954,21519]);
 });
 it('distingue une recherche sans résultat', () => {
  expect(filterAnime(data, 'titre-qui-n-existe-pas')).toEqual([]);
 });
 it('ajoute, compte et retire les favoris sans doublon', () => {
  const ids=toggleFavorite([],113415);
  expect(ids).toEqual([113415]);
  expect(ids.length).toBe(1);
  expect(toggleFavorite(ids,113415)).toEqual([]);
 });
 it('ne modifie pas la liste source pendant le tri', () => {
  const original=data.map(a=>a.id);
  const sorted=filterAnime(data,'','all','all','rating');
  expect(sorted[0]?.averageScore).toBe(Math.max(...data.map(a=>a.averageScore)));
  expect(data.map(a=>a.id)).toEqual(original);
 });
 it('refuse les lecteurs non YouTube et les identifiants invalides', () => {
  const first=data[0];
  if(!first) throw new Error('Le catalogue de secours est vide');
  expect(trailerUrl({...first,trailer:{id:'abcdefghijk',site:'youtube'}})).toBe('https://www.youtube-nocookie.com/embed/abcdefghijk');
  expect(trailerUrl({...first,trailer:{id:'abcdefghijk',site:'stream'}})).toBeNull();
  expect(trailerUrl({...first,trailer:{id:'../unsafe',site:'youtube'}})).toBeNull();
 });
});