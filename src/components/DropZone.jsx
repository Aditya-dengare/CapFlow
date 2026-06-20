import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2 } from 'lucide-react';

export default function DropZone({ onImageSelected, selectedImage }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const processFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WEBP, etc.)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelected(e.target.result); // Base64 Data URL
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onImageSelected(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="form-group" style={{ marginBottom: '1.75rem' }}>
      <label className="form-label">
        <ImageIcon size={16} /> Upload Image
      </label>
      
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        accept="image/*"
        onChange={handleChange}
        id="image-file-input"
      />

      {selectedImage ? (
        <div className="preview-container">
          <img src={selectedImage} alt="Selected preview" className="preview-image" />
          <div className="preview-overlay">
            <button 
              type="button" 
              className="remove-btn" 
              onClick={handleRemove}
              aria-label="Remove uploaded image"
            >
              <Trash2 size={16} /> Remove Photo
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`dropzone-container ${isDragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={handleButtonClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleButtonClick();
            }
          }}
          aria-label="Upload an image. Drag and drop or click to upload"
        >
          <div className="dropzone-icon">
            <UploadCloud size={28} />
          </div>
          <p className="dropzone-text">Drag and drop your image here</p>
          <p className="dropzone-subtext">or click to browse from device (JPEG, PNG, WEBP)</p>
        </div>
      )}
    </div>
  );
}
