import React, { useEffect, useState } from 'react';
import default_image from '../Assets/default_image.svg';
import './ImageGenerator.css';

const ImageGenerator = () => {
  const [imageUrl, setImageUrl] = useState('/');
  const [loading, setLoading] = useState(true);
  const [prompt, setPrompt] = useState('');
  const [festival, setFestival] = useState('');

  useEffect(() => {
  const fetchImage = async () => {
    setLoading(true);
    console.log("Generating image..."); // <--- Here!
    try {
      const res = await fetch('http://localhost:5000/api/generate-image');
      const data = await res.json();
      if (res.ok && data.data && data.data[0]?.url) {
        setImageUrl(data.data[0].url);
        setPrompt(data.prompt);
        setFestival(data.festival);
        console.log("Generated prompt: ", data.prompt);
      } else {
        setImageUrl('/');
        setPrompt('Failed to get prompt');
      }
    } catch (error) {
      setImageUrl('/');
      setPrompt('Network error');
    } finally {
      setLoading(false);
    }
  };
  fetchImage();
}, []);


  return (
    <div className="ai-image-generator">
      <div className="header">
        {festival ? `${festival} AI Image` : 'AI Image'} <span>Generator</span>
      </div>
      <div className="img-loading">
        <div className="image" style={{ minHeight: 350 }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: 50, fontSize: 24 }}>⏳ Generating...</div>
          ) : (
            <img src={imageUrl === '/' ? default_image : imageUrl} alt="Generated" />
          )}
        </div>
      </div>
      <div className="prompt-box" style={{ marginTop: 20, color: '#888', fontSize: 14 }}>
        {prompt}
      </div>
    </div>
  );
};

export default ImageGenerator;
