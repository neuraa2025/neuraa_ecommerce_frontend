import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/VirtualTryOn.css";

type ClothingType = "UPPER" | "LOWER" | "FULL_BODY";

const VirtualTryOn: React.FC = () => {
  const [personPhoto, setPersonPhoto] = useState<File | null>(null);
  const [dressPhoto, setDressPhoto] = useState<File | null>(null);
  const [clothingType, setClothingType] = useState<ClothingType>("UPPER");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePersonPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPersonPhoto(e.target.files[0]);
    }
  };

  const handleDressPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDressPhoto(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    if (!personPhoto || !dressPhoto) {
      alert("Please upload both a person photo and a dress photo.");
      return;
    }

    setIsLoading(true);
    // Simulate server processing with a timeout
    setTimeout(() => {
      // Placeholder for server call to generate the image
      // For now, we'll use a dummy image URL as the result
      setGeneratedImage(
        "https://via.placeholder.com/400x500?text=Generated+Try-On+Image"
      );
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="virtual-try-on-page">
      <h2>Virtual Try-On</h2>
      <p>Upload your photo and a dress photo to see how it looks on you!</p>
      <div className="upload-section">
        <div className="upload-box">
          <h3>Upload Your Photo</h3>
          <input
            type="file"
            id="person-photo"
            accept="image/*"
            onChange={handlePersonPhotoChange}
            className="file-input"
          />
          <label htmlFor="person-photo" className="file-label">
            {personPhoto ? personPhoto.name : "Choose Photo"}
          </label>
        </div>
        <div className="upload-box">
          <h3>Upload Dress Photo</h3>
          <input
            type="file"
            id="dress-photo"
            accept="image/*"
            onChange={handleDressPhotoChange}
            className="file-input"
          />
          <label htmlFor="dress-photo" className="file-label">
            {dressPhoto ? dressPhoto.name : "Choose Photo"}
          </label>
        </div>
      </div>
      <div className="clothing-type-selector">
        <h3>Select Clothing Type</h3>
        <select
          value={clothingType}
          onChange={(e) => setClothingType(e.target.value as ClothingType)}
          className="clothing-type-dropdown"
        >
          <option value="UPPER">Upper Body</option>
          <option value="LOWER">Lower Body</option>
          <option value="FULL_BODY">Full Body</option>
        </select>
      </div>
      <button
        onClick={handleGenerate}
        className="generate-button"
        disabled={isLoading}
      >
        {isLoading ? "Generating..." : "Generate Try-On Image"}
      </button>
      {generatedImage && (
        <div className="result-section">
          <h3>Generated Image</h3>
          <img
            src={generatedImage}
            alt="Generated Try-On"
            className="generated-image"
          />
          <p>
            This is a placeholder. In a real implementation, the server would
            process the images to create a realistic try-on result.
          </p>
          <Link to="/products" className="shop-related">
            Shop Related Items
          </Link>
        </div>
      )}
    </div>
  );
};

export default VirtualTryOn;
