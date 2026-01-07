// ImageModal.jsx
import React from "react";
import "./ImageModal.css";

export default function ImageModal({ show, image, onClose }) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <span className="close-button" onClick={onClose}>&times;</span>
        <img src={image} alt="Full Size" className="modal-image" />
      </div>
    </div>
  );
}
