import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div aria-label="Image Gallery" className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img key={index} src={image} alt={`Gallery Image ${index + 1}`} className="w-full h-auto" />
      ))}
    </div>
  );
};

export default Gallery;