export const FETCH_CHARACTERS_REQUEST = 'characters/FETCH_CHARACTERS_REQUEST';
export const FETCH_CHARACTERS_SUCCESS = 'characters/FETCH_CHARACTERS_SUCCESS';
export const FETCH_CHARACTERS_FAILURE = 'characters/FETCH_CHARACTERS_FAILURE';
export const SET_STATUS_FILTER = 'characters/SET_STATUS_FILTER';
export const SET_SEARCH_QUERY = 'characters/SET_SEARCH_QUERY';
export const SET_PAGE = 'characters/SET_PAGE';

export function fetchCharactersRequest() {
  return { type: FETCH_CHARACTERS_REQUEST };
}

export function fetchCharactersSuccess(results, pages) {
  return {
    type: FETCH_CHARACTERS_SUCCESS,
    payload: { results, pages },
  };
}

export function fetchCharactersFailure(error) {
  return {
    type: FETCH_CHARACTERS_FAILURE,
    payload: error,
  };
}

export function setStatusFilter(status) {
  return {
    type: SET_STATUS_FILTER,
    payload: status,
  };
}

export function setSearchQuery(name) {
  return {
    type: SET_SEARCH_QUERY,
    payload: name,
  };
}

export function setPage(page) {
  return {
    type: SET_PAGE,
    payload: page,
  };
}
