import { call, put, select, takeLatest } from 'redux-saga/effects';
import {
  FETCH_CHARACTERS_REQUEST,
  FETCH_CHARACTERS_FAILURE,
  FETCH_CHARACTERS_SUCCESS,
  SET_PAGE,
  SET_SEARCH_QUERY,
  SET_STATUS_FILTER,
  fetchCharactersFailure,
  fetchCharactersRequest,
  fetchCharactersSuccess,
} from '../actions/charactersActions';
import { fetchCharacters } from '../../services/charactersApi';

const selectCharacterState = (state) => state.characters;

function* loadCharacters() {
  try {
    const { page, filters } = yield select(selectCharacterState);
    const response = yield call(fetchCharacters, {
      page,
      status: filters.status,
      name: filters.name,
    });

    yield put(fetchCharactersSuccess(response.results, response.info.pages));
  } catch (error) {
    yield put(fetchCharactersFailure(error.message || 'Unable to load characters'));
  }
}

export function* watchCharacters() {
  yield takeLatest(FETCH_CHARACTERS_REQUEST, loadCharacters);
}
