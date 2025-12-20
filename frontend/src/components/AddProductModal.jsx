import React, { useState } from 'react';
import { Modal, Form, Button, Alert, Spinner } from 'react-bootstrap';
import apiService from '../services/apiService';
function AddProductModal({ show, onHide, onProductAdded }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    full_description: '',
    image_file: null,
    image_preview: null,
    calories: '',
    rating: 5,
    popular: false,
    price_16: '',
    price_22: ''
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file' && files && files[0]) {
      const file = files[0];
      
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image_file: file,
          image_preview: reader.result
        }));
      };
      reader.onerror = () => {
        setError('Failed to read image file');
      };
      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!formData.name || !formData.description || !formData.full_description) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      const productData = {
        admin_key: 'mr_mango_admin_2025',
        name: formData.name,
        description: formData.description,
        full_description: formData.full_description,
        image_data: formData.image_preview || null,
        calories: formData.calories || '0 cal',
        rating: parseInt(formData.rating),
        reviews: 0,
        popular: formData.popular,
        prices: {
          '16 oz': formData.price_16 ? parseFloat(formData.price_16) : 100,
          '22 oz': formData.price_22 ? parseFloat(formData.price_22) : 120
        },
        additives: ['Pearl', 'Nata de Coco']
      };

      const response = await apiService.createProduct(productData);

      if (response.status === 'success' || response.status === 201) {
        setSuccess(true);
        
        if (response.data && response.data.data) {
          const newProduct = response.data.data;
          if (onProductAdded) {
            onProductAdded(newProduct);
          }
        }
        
        setFormData({
          name: '',
          description: '',
          full_description: '',
          image_file: null,
          image_preview: null,
          calories: '',
          rating: 5,
          popular: false,
          price_16: '',
          price_22: ''
        });

        setTimeout(() => {
          setSuccess(false);
          onHide();
        }, 2000);
      } else {
        setError(response.message || 'Failed to create product');
      }
    } catch (err) {
      setError('Error creating product. Check the admin key or image file!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton style={{ backgroundColor: '#FFB700', borderBottom: 'none' }}>
        <Modal.Title style={{ color: 'white', fontWeight: 'bold' }}>
          🥭 Add New Mango Product
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ padding: '30px' }}>
        {success && (
          <Alert variant="success">
            ✅ Product created successfully! Refreshing...
          </Alert>
        )}

        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)}>
            ❌ {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Product Name *</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Mango Passion"
              required
              style={{ borderColor: '#FFB700' }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Short Description *</Form.Label>
            <Form.Control
              type="text"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="e.g., Mango with passion fruit flavor"
              required
              style={{ borderColor: '#FFB700' }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Full Description *</Form.Label>
            <Form.Control
              as="textarea"
              name="full_description"
              value={formData.full_description}
              onChange={handleInputChange}
              placeholder="Detailed description of the product..."
              rows={3}
              required
              style={{ borderColor: '#FFB700' }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Product Image</Form.Label>
            
            {formData.image_preview && (
              <div style={{ marginBottom: '15px' }}>
                <img 
                  src={formData.image_preview} 
                  alt="Preview" 
                  style={{ maxWidth: '200px', maxHeight: '200px', borderRadius: '8px', border: '2px solid #FFB700' }}
                />
              </div>
            )}

            <Form.Control
              type="file"
              name="image_file"
              onChange={handleInputChange}
              accept="image/*"
              style={{ borderColor: '#FFB700' }}
            />
            <small style={{ color: '#666' }}>📁 Select an image file from your PC (PNG, JPG, GIF, etc.)</small>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Calories</Form.Label>
            <Form.Control
              type="text"
              name="calories"
              value={formData.calories}
              onChange={handleInputChange}
              placeholder="e.g., 250 cal (16oz)"
              style={{ borderColor: '#FFB700' }}
            />
          </Form.Group>

          <div className="row">
            <Form.Group className="mb-3 col-md-6">
              <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Price 16oz</Form.Label>
              <Form.Control
                type="number"
                name="price_16"
                value={formData.price_16}
                onChange={handleInputChange}
                placeholder="e.g., 100"
                style={{ borderColor: '#FFB700' }}
              />
            </Form.Group>
            <Form.Group className="mb-3 col-md-6">
              <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Price 22oz</Form.Label>
              <Form.Control
                type="number"
                name="price_22"
                value={formData.price_22}
                onChange={handleInputChange}
                placeholder="e.g., 120"
                style={{ borderColor: '#FFB700' }}
              />
            </Form.Group>
          </div>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: 'bold', color: '#333' }}>Initial Rating</Form.Label>
            <Form.Select
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              style={{ borderColor: '#FFB700' }}
            >
              <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
              <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
              <option value="3">⭐⭐⭐ (3 Stars)</option>
              <option value="2">⭐⭐ (2 Stars)</option>
              <option value="1">⭐ (1 Star)</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              name="popular"
              checked={formData.popular}
              onChange={handleInputChange}
              label="Mark as Popular 🌟"
              style={{ fontSize: '1.1em' }}
            />
          </Form.Group>

          <Button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #FFB700 0%, #FF9500 100%)',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '1.1em',
              padding: '10px'
            }}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Creating...
              </>
            ) : (
              '✅ Create Product'
            )}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default AddProductModal;
