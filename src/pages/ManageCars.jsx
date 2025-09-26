import React, { useState, useEffect } from 'react';

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [selected, setSelected] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    imageUrl: '',
    title: '',
    bulletPoints: ['', '', '', '', ''],
  });

  useEffect(() => {
    const storedCars = JSON.parse(localStorage.getItem('cars')) || [];
    setCars(storedCars);
  }, []);

  // Checkbox toggle
  const toggleSelect = (index) => {
    setSelected(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Delete selected cars
  const deleteSelected = () => {
    const remainingCars = cars.filter((_, idx) => !selected[idx]);
    localStorage.setItem('cars', JSON.stringify(remainingCars));
    setCars(remainingCars);
    setSelected({});
  };

  // Start editing
  const startEditing = (index) => {
    const car = cars[index];
    setFormData({
      imageUrl: car.imageUrl,
      title: car.title,
      bulletPoints: car.bulletPoints,
    });
    setEditingIndex(index);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingIndex(null);
    setFormData({
      imageUrl: '',
      title: '',
      bulletPoints: ['', '', '', '', ''],
    });
  };

  // Handle input changes in edit form
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBulletChange = (index, value) => {
    const updated = [...formData.bulletPoints];
    updated[index] = value;
    setFormData(prev => ({ ...prev, bulletPoints: updated }));
  };

  // Save edited car
  const saveEdit = () => {
    const updatedCars = [...cars];
    updatedCars[editingIndex] = { ...formData };
    localStorage.setItem('cars', JSON.stringify(updatedCars));
    setCars(updatedCars);
    cancelEditing();
  };

  return (
    <div style={{ maxWidth: 900, margin: 'auto', padding: 20 }}>
      <h2>Manage Your Cars</h2>

      {editingIndex === null ? (
        <>
          <button onClick={deleteSelected} disabled={Object.values(selected).every(v => !v)}>
            Delete Selected
          </button>

          {cars.length === 0 ? (
            <p>No cars added yet.</p>
          ) : (
            cars.map((car, idx) => (
              <div
                key={idx}
                style={{
                  border: '1px solid #ccc',
                  padding: 10,
                  marginBottom: 10,
                  display: 'flex',
                  gap: 20,
                  alignItems: 'center',
                }}
              >
                <input
                  type="checkbox"
                  checked={!!selected[idx]}
                  onChange={() => toggleSelect(idx)}
                />
                <img
                  src={car.imageUrl}
                  alt={car.title}
                  style={{ width: 120, height: 'auto', objectFit: 'cover' }}
                />
                <div style={{ flexGrow: 1 }}>
                  <h3>{car.title}</h3>
                  <ul>
                    {car.bulletPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
                <button onClick={() => startEditing(idx)}>Edit</button>
              </div>
            ))
          )}
        </>
      ) : (
        <div>
          <h3>Edit Car</h3>
          <div>
            <label>Image URL:</label><br />
            <input
              type="text"
              value={formData.imageUrl}
              onChange={e => handleInputChange('imageUrl', e.target.value)}
              style={{ width: '100%', marginBottom: 10 }}
            />
          </div>
          <div>
            <label>Title:</label><br />
            <input
              type="text"
              value={formData.title}
              onChange={e => handleInputChange('title', e.target.value)}
              style={{ width: '100%', marginBottom: 10 }}
            />
          </div>
          <div>
            <label>Bullet Points:</label><br />
            {formData.bulletPoints.map((point, i) => (
              <input
                key={i}
                type="text"
                value={point}
                onChange={e => handleBulletChange(i, e.target.value)}
                style={{ width: '100%', marginBottom: 8 }}
              />
            ))}
          </div>
          <button onClick={saveEdit} style={{ marginRight: 10 }}>Save</button>
          <button onClick={cancelEditing}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default ManageCars;
