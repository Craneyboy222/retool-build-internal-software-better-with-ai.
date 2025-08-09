import React, { useState } from 'react';

interface RatingProps {
  max: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ max, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRate = (index: number) => {
    setRating(index);
    onRate(index);
  };

  return (
    <div aria-label="Rating" className="flex">
      {Array.from({ length: max }, (_, index) => (
        <button
          key={index}
          onClick={() => handleRate(index + 1)}
          className={index < rating ? 'text-yellow-500' : 'text-gray-400'}
          aria-label={`Rate ${index + 1} star${index !== 0 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;