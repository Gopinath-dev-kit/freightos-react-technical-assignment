import {
  FETCH_CHARACTERS_REQUEST,
  FETCH_CHARACTERS_SUCCESS,
  FETCH_CHARACTERS_FAILURE,
  SET_PAGE,
  SET_SEARCH_QUERY,
  SET_STATUS_FILTER,
} from '../actions/charactersActions';

const initialState = {
  list: [],
  loading: false,
  error: null,
  page: 1,
  pages: 1,
  filters: {
    status: '',
    name: '',
  },
};

export default function charactersReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_CHARACTERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_CHARACTERS_SUCCESS:
      return {
        ...state,
        loading: false,
        list: action.payload.results,
        pages: action.payload.pages,
      };

    case FETCH_CHARACTERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        list: [],
      };

    case SET_STATUS_FILTER:
      return {
        ...state,
        filters: {
          ...state.filters,
          status: action.payload,
        },
        page: 1,
      };

    case SET_SEARCH_QUERY:
      return {
        ...state,
        filters: {
          ...state.filters,
          name: action.payload,
        },
        page: 1,
      };

    case SET_PAGE:
      return {
        ...state,
        page: action.payload,
      };

    default:
      return state;
  }
}
