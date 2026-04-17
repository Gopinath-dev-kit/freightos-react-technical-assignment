import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Loader from '../../components/Loader';
import Character from './Character';
import useDebounce from '../../hooks/useDebounce';
import {
  fetchCharactersRequest,
  setPage,
  setSearchQuery,
  setStatusFilter,
} from '../../redux/actions/charactersActions';

const STATUS_OPTIONS = [
  { label: 'All', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
];

function CharactersPage() {
  const dispatch = useDispatch();
  const { list, loading, error, page, pages, filters } = useSelector((state) => state.characters);
  const [searchInput, setSearchInput] = useState(filters.name);
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    dispatch(fetchCharactersRequest());
  }, [dispatch]);

  useEffect(() => {
    if (debouncedSearch !== filters.name) {
      dispatch(setSearchQuery(debouncedSearch));
      dispatch(fetchCharactersRequest());
    }
  }, [debouncedSearch, dispatch, filters.name]);

  const handleStatusChange = (event) => {
    dispatch(setStatusFilter(event.target.value));
    dispatch(fetchCharactersRequest());
  };

  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
  };

  const handlePrev = () => {
    dispatch(setPage(Math.max(page - 1, 1)));
    dispatch(fetchCharactersRequest());
  };

  const handleNext = () => {
    dispatch(setPage(Math.min(page + 1, pages)));
    dispatch(fetchCharactersRequest());
  };

  return (
    <div className="characters-page">
      <section className="controls-panel">
        <Input
          label="Search"
          type="search"
          placeholder="Search by name"
          value={searchInput}
          onChange={handleSearchChange}
        />

        <div className="status-filter">
          <span className="filter-label">Status</span>
          <select value={filters.status} onChange={handleStatusChange}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <main className="content-area">
        {loading ? (
          <Loader message="Fetching characters..." />
        ) : error ? (
          <div className="status-message error">{error}</div>
        ) : list.length === 0 ? (
          <div className="status-message">No characters found.</div>
        ) : (
          <div className="grid-list">
            {list.map((character) => (
              <Character key={character.id} character={character} />
            ))}
          </div>
        )}
      </main>

      <footer className="pagination-bar">
        <Button onClick={handlePrev} disabled={page === 1 || loading}>
          Previous
        </Button>
        <span className="pagination-text">
          Page {page} of {pages}
        </span>
        <Button onClick={handleNext} disabled={page === pages || loading}>
          Next
        </Button>
      </footer>
    </div>
  );
}

export default CharactersPage;
