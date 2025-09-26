import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddCarPage = () => {
  const navigate = useNavigate();

  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');
  const [bulletPoints, setBulletPoints] = useState(['', '', '', '', '']);

  const handleBulletChange = (index, value) => {
    const updated = [...bulletPoints];
    updated[index] = value;
    setBulletPoints(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get existing cars from localStorage
    const existingCars = JSON.parse(localStorage.getItem('cars')) || [];

    // Create a new car object
    const newCar = {
      imageUrl,
      title,
      bulletPoints,
    };

    // Save back to localStorage
    localStorage.setItem('cars', JSON.stringify([...existingCars, newCar]));

    alert('Car added successfully!');
    navigate('/dashboard'); // We'll show cars in dashboard later
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h2>Add a Car</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Image URL:</label><br />
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 10 }}
          />
        </div>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 10 }}
          />
        </div>
        <div>
          <label>Bullet Points (Car Specs):</label><br />
          {bulletPoints.map((point, index) => (
            <input
              key={index}
              type="text"
              value={point}
              onChange={(e) => handleBulletChange(index, e.target.value)}
              placeholder={`Bullet point ${index + 1}`}
              style={{ width: '100%', marginBottom: 8 }}
              required
            />
          ))}
        </div>
        <button type="submit" style={{ marginTop: 10, padding: 10 }}>Add Car</button>
      </form>
    </div>
  );
};

export default AddCarPage;
