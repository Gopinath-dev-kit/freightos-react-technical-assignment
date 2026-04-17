import { buildQueryString } from '../utils/buildQueryString';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters({ page = 1, status = '', name = '' }) {
  const query = buildQueryString({ page, status, name });
  const response = await fetch(`${BASE_URL}?${query}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch characters');
  }

  return data;
}
