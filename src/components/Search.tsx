import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchItems } from '../redux/actions';

interface SearchProps {
  placeholder?: string;
}

const Search: React.FC<SearchProps> = ({ placeholder = 'Search...' }) => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setQuery(value);
    dispatch(searchItems(value));
  };

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={query}
      onChange={handleSearch}
      aria-label="Search input"
      className="border p-2 w-full"
    />
  );
};

export default Search;