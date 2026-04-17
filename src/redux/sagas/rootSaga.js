import { all } from 'redux-saga/effects';
import { watchCharacters } from './charactersSaga';

export default function* rootSaga() {
  yield all([watchCharacters()]);
}
