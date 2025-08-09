import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  width?: number;
  height?: number;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoplay = false, loop = false, width, height }) => {
  return (
    <video
      src={src}
      controls={controls}
      autoPlay={autoplay}
      loop={loop}
      width={width}
      height={height}
      className="rounded-md shadow-md"
    >
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  autoplay: PropTypes.bool,
  loop: PropTypes.bool,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default Video;
