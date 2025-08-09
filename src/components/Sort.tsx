import React from 'react';
import { useDispatch } from 'react-redux';
import { sortItems } from '../redux/actions';

interface SortProps {
  options: string[];
  onSort: (sortKey: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  const dispatch = useDispatch();

  const handleSort = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    onSort(value);
    dispatch(sortItems(value));
  };

  return (
    <select onChange={handleSort} aria-label="Sort options" className="border p-2">
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
};

export default Sort;