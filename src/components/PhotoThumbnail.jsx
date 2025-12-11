import React from 'react';
import './PhotoThumbnail.css';

const PhotoThumbnail = ({ photo, onClick }) => {
    return (
        <div className="photo-thumbnail" onClick={() => onClick(photo)}>
            <div className="image-wrapper">
                <img src={photo.url} alt={photo.caption} loading="lazy" />
            </div>
            <div className="caption-overlay">
                <p>{photo.caption}</p>
            </div>
        </div>
    );
};

export default PhotoThumbnail;
