import React, { useState } from 'react';
import { categoriesAPI } from '../services/api';
import '../styles/CategoryManager.css';

const CategoryManager = ({ categories, onRefresh }) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#4CAF50');

  const colors = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await categoriesAPI.create({ name, description, color });
      setName('');
      setDescription('');
      setColor('#4CAF50');
      setShowForm(false);
      onRefresh();
    } catch (error) {
      alert('Error creating category: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this category?')) {
      try {
        await categoriesAPI.delete(id);
        onRefresh();
      } catch (error) {
        alert('Error deleting category');
      }
    }
  };

  return (
    <div className="category-manager">
      <h3>Categories</h3>

      {!showForm && (
        <button onClick={() => setShowForm(true)} className="btn-add-category">
          + Add Category
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="category-form">
          <input
            type="text"
            placeholder="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="2"
          ></textarea>
          <div className="color-picker">
            {colors.map((col) => (
              <div
                key={col}
                className={`color-option ${color === col ? 'selected' : ''}`}
                style={{ backgroundColor: col }}
                onClick={() => setColor(col)}
              ></div>
            ))}
          </div>
          <button type="submit" className="btn-save">
            Create
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="btn-cancel"
          >
            Cancel
          </button>
        </form>
      )}

      <div className="categories-list">
        {categories.map((cat) => (
          <div key={cat._id} className="category-item" style={{ borderLeft: `4px solid ${cat.color}` }}>
            <div>
              <strong>{cat.name}</strong>
              {cat.description && <p>{cat.description}</p>}
            </div>
            <button
              onClick={() => handleDelete(cat._id)}
              className="btn-delete-category"
              title="Delete category"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryManager;
