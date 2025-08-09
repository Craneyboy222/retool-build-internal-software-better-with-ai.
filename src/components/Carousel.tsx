import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div aria-label="Image Carousel" className="relative">
      <button onClick={goToPrevious} aria-label="Previous Image" className="absolute left-0">&#10094;</button>
      <img src={images[currentIndex]} alt="Carousel Image" className="w-full" />
      <button onClick={goToNext} aria-label="Next Image" className="absolute right-0">&#10095;</button>
    </div>
  );
};

export default Carousel;