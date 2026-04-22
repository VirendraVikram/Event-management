import React, { useState } from 'react';

const ProtectedImage = ({ src, alt = 'Product image', className = 'product-img', fallbackIcon = '🖼️' }) => {
  const [error, setError] = useState(false);
  const baseUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
  const fullSrc = src?.startsWith('http') ? src : `${baseUrl}${src}`;

  if (!src || error) {
    return <div className="product-img-placeholder">{fallbackIcon}</div>;
  }
  return <img src={fullSrc} alt={alt} className={className} onError={() => setError(true)} />;
};

export default ProtectedImage;
