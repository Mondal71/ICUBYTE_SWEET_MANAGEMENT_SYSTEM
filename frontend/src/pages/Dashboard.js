import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import SweetCard from '../components/SweetCard';
import SweetForm from '../components/SweetForm';
import SearchBar from '../components/SearchBar';
import './Dashboard.css';

const Dashboard = () => {
  const { isAdmin } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [searchFilters, setSearchFilters] = useState({
    name: '',
    category: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [sweets, searchFilters]);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await api.get('/sweets');
      setSweets(response.data.sweets);
      setError('');
    } catch (err) {
      setError('Failed to fetch sweets. Please try again.');
      console.error('Error fetching sweets:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...sweets];

    if (searchFilters.name) {
      filtered = filtered.filter((sweet) =>
        sweet.name.toLowerCase().includes(searchFilters.name.toLowerCase())
      );
    }

    if (searchFilters.category) {
      filtered = filtered.filter((sweet) => sweet.category === searchFilters.category);
    }

    if (searchFilters.minPrice) {
      filtered = filtered.filter(
        (sweet) => sweet.price >= parseFloat(searchFilters.minPrice)
      );
    }

    if (searchFilters.maxPrice) {
      filtered = filtered.filter(
        (sweet) => sweet.price <= parseFloat(searchFilters.maxPrice)
      );
    }

    setFilteredSweets(filtered);
  };

  const handleSearch = (filters) => {
    setSearchFilters(filters);
  };

  const handlePurchase = async (sweetId, quantity = 1) => {
    try {
      await api.post(`/sweets/${sweetId}/purchase`, { quantity });
      await fetchSweets();
    } catch (err) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  const handleRestock = async (sweetId, quantity) => {
    try {
      await api.post(`/sweets/${sweetId}/restock`, { quantity });
      await fetchSweets();
      alert('Restock successful!');
    } catch (err) {
      alert(err.response?.data?.message || 'Restock failed');
    }
  };

  const handleAddSweet = async (sweetData) => {
    try {
      await api.post('/sweets', sweetData);
      setShowForm(false);
      await fetchSweets();
      alert('Sweet added successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add sweet');
    }
  };

  const handleUpdateSweet = async (sweetId, sweetData) => {
    try {
      await api.put(`/sweets/${sweetId}`, sweetData);
      setEditingSweet(null);
      await fetchSweets();
      alert('Sweet updated successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update sweet');
    }
  };

  const handleDeleteSweet = async (sweetId) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await api.delete(`/sweets/${sweetId}`);
        await fetchSweets();
        alert('Sweet deleted successfully!');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete sweet');
      }
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingSweet(null);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading sweets...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>🍬 Sweet Shop Dashboard</h1>
        {isAdmin && (
          <button
            className="btn-add"
            onClick={() => setShowForm(true)}
            disabled={showForm}
          >
            + Add New Sweet
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <SearchBar onSearch={handleSearch} />

      {showForm && (
        <SweetForm
          sweet={editingSweet}
          onSubmit={editingSweet ? handleUpdateSweet : handleAddSweet}
          onCancel={handleCloseForm}
        />
      )}

      <div className="sweets-grid">
        {filteredSweets.length === 0 ? (
          <div className="no-sweets">No sweets found. {isAdmin && 'Add some sweets to get started!'}</div>
        ) : (
          filteredSweets.map((sweet) => (
            <SweetCard
              key={sweet._id}
              sweet={sweet}
              onPurchase={handlePurchase}
              onRestock={handleRestock}
              onEdit={handleEdit}
              onDelete={handleDeleteSweet}
              isAdmin={isAdmin}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;

