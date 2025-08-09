import React from 'react';
import { useDispatch } from 'react-redux';
import { filterItems } from '../redux/actions';

interface FilterProps {
  options: string[];
  onFilter: (filter: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  const dispatch = useDispatch();

  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    onFilter(value);
    dispatch(filterItems(value));
  };

  return (
    <select onChange={handleSelect} aria-label="Filter options" className="border p-2">
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
};

export default Filter;