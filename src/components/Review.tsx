import React from 'react';
import { AiFillStar } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

type ReviewProps = {
  rating: number;
  text: string;
};

const Review: React.FC<ReviewProps> = ({ rating, text }) => {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <AiFillStar
      key={index}
      className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
    />
  ));

  return (
    <div className="flex items-center p-4 bg-white border rounded-lg shadow-sm">
      <div className="flex items-center mr-4">{stars}</div>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
};

export default Review;
