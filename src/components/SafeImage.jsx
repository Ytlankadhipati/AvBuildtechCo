import React, { useState, useEffect } from 'react';
import defaultFallbackImg from '../assets/hero_architectural_villa.jpg';

export default function SafeImage({
  src,
  fallback = defaultFallbackImg,
  alt = 'AVBUILDTECH Construction & Interiors',
  className = '',
  loading = 'lazy',
  fetchPriority,
  ...props
}) {
  const [imgSrc, setImgSrc] = useState(src || fallback);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src || fallback);
    setHasError(false);
  }, [src, fallback]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallback || defaultFallbackImg);
    }
  };

  return (
    <img
      src={imgSrc || fallback || defaultFallbackImg}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
      {...props}
    />
  );
}
