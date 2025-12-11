import React, { useEffect } from 'react';
import './Lightbox.css';

const Lightbox = ({ photo, onClose, onNext, onPrev }) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNext();
            if (e.key === 'ArrowLeft') onPrev();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose, onNext, onPrev]);

    if (!photo) return null;

    return (
        <div className="lightbox-overlay" onClick={onClose}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <button className="nav-btn prev-btn" onClick={onPrev}>&#10094;</button>

                <div className="lightbox-image-container">
                    <img src={photo.url} alt={photo.caption} />
                    <div className="lightbox-caption">
                        <p>{photo.caption}</p>
                    </div>
                </div>

                <button className="nav-btn next-btn" onClick={onNext}>&#10095;</button>
            </div>
        </div>
    );
};

export default Lightbox;
