import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);

  // Filter states
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [colorFilter, setColorFilter] = useState('');
  const [minMileage, setMinMileage] = useState('');
  const [maxMileage, setMaxMileage] = useState('');

  useEffect(() => {
    const storedCars = JSON.parse(localStorage.getItem('cars')) || [];
    setCars(storedCars);
    setFilteredCars(storedCars);
  }, []);

  // Function to parse price and mileage from bullet points
  // We'll assume bullet points are like:
  // ["Price: 10000", "Color: Red", "Mileage: 15000", ...]

  const getValueFromBullet = (bullets, key) => {
    const bullet = bullets.find(b => b.toLowerCase().startsWith(key.toLowerCase() + ':'));
    if (!bullet) return null;
    return bullet.split(':')[1].trim();
  };

  const handleFilter = () => {
    let filtered = cars.filter(car => {
      // Extract values
      const priceStr = getValueFromBullet(car.bulletPoints, 'Price');
      const color = getValueFromBullet(car.bulletPoints, 'Color');
      const mileageStr = getValueFromBullet(car.bulletPoints, 'Mileage');

      const price = priceStr ? parseFloat(priceStr.replace(/[^0-9.]/g, '')) : 0;
      const mileage = mileageStr ? parseFloat(mileageStr.replace(/[^0-9.]/g, '')) : 0;

      // Price filter
      if (minPrice && price < parseFloat(minPrice)) return false;
      if (maxPrice && price > parseFloat(maxPrice)) return false;

      // Color filter (case insensitive)
      if (colorFilter && color.toLowerCase() !== colorFilter.toLowerCase()) return false;

      // Mileage filter
      if (minMileage && mileage < parseFloat(minMileage)) return false;
      if (maxMileage && mileage > parseFloat(maxMileage)) return false;

      return true;
    });

    setFilteredCars(filtered);
  };

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 20 }}>
      <h2>Dashboard - Car Listings</h2>

      {/* Filters */}
      <div style={{ marginBottom: 20, border: '1px solid #ccc', padding: 10 }}>
        <h3>Filters</h3>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {/* Price Range */}
          <div>
            <label>Min Price:</label><br />
            <input
              type="number"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              placeholder="Min"
            />
          </div>
          <div>
            <label>Max Price:</label><br />
            <input
              type="number"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              placeholder="Max"
            />
          </div>

          {/* Color */}
          <div>
            <label>Color:</label><br />
            <input
              type="text"
              value={colorFilter}
              onChange={e => setColorFilter(e.target.value)}
              placeholder="e.g. Red"
            />
          </div>

          {/* Mileage Range */}
          <div>
            <label>Min Mileage:</label><br />
            <input
              type="number"
              value={minMileage}
              onChange={e => setMinMileage(e.target.value)}
              placeholder="Min"
            />
          </div>
          <div>
            <label>Max Mileage:</label><br />
            <input
              type="number"
              value={maxMileage}
              onChange={e => setMaxMileage(e.target.value)}
              placeholder="Max"
            />
          </div>
        </div>

        <button onClick={handleFilter} style={{ marginTop: 10, padding: '6px 12px' }}>
          Apply Filters
        </button>
      </div>

      {/* Car List */}
      {filteredCars.length === 0 ? (
        <p>No cars found matching the criteria.</p>
      ) : (
        filteredCars.map((car, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #ddd',
              padding: 10,
              marginBottom: 10,
              display: 'flex',
              gap: 20,
            }}
          >
            <img
              src={car.imageUrl}
              alt={car.title}
              style={{ width: 150, height: 'auto', objectFit: 'cover' }}
            />
            <div>
              <h3>{car.title}</h3>
              <ul>
                {car.bulletPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;
