import React from 'react';
import PhotoThumbnail from './PhotoThumbnail';
import './Gallery.css';

const Gallery = ({ photos, onPhotoClick }) => {
    return (
        <div className="gallery-container">
            {photos.map((photo) => (
                <PhotoThumbnail
                    key={photo.id}
                    photo={photo}
                    onClick={onPhotoClick}
                />
            ))}
        </div>
    );
};

export default Gallery;
