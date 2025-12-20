import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Alert, Spinner, Row, Col } from 'react-bootstrap';
import apiService from '../services/apiService';
function Rating({ value, productId }) {
  const renderProductStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: "var(--mango-orange)", fontSize: "20px" }}>
          {i <= value ? "★" : "☆"}
        </span>
      );
    }
    return <div>{stars}</div>;
  };

  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({
    customer_name: '',
    rating: 5,
    review: ''
  });

  useEffect(() => {
    if (productId) {
      loadRatings();
    }
  }, [productId]);

  const loadRatings = async () => {
    try {
      setLoading(true);
      const response = await apiService.getProductRatings(productId);
      setRatings(response.data || []);
      setError(null);
    } catch (err) {
      console.error('Error loading ratings:', err);
      setRatings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();

    if (!formData.customer_name.trim()) {
      setError('Please enter your name');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const ratingPayload = {
        product_id: productId,
        customer_name: formData.customer_name,
        rating: parseInt(formData.rating),
        review: formData.review
      };

      const response = await apiService.submitRating(ratingPayload);

      if (response.status === 'success') {
        setFormData({
          customer_name: '',
          rating: 5,
          review: ''
        });
        setSubmitSuccess(true);

        await loadRatings();

        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        setError(response.message || 'Failed to submit rating');
      }
    } catch (err) {
      setError('Failed to submit rating. Please try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return (
      <span style={{ color: '#FFB700', fontSize: '1.2em' }}>
        {'⭐'.repeat(rating)}
        {rating < 5 && '☆'.repeat(5 - rating)}
      </span>
    );
  };

  if (!productId) {
    return renderProductStars();
  }

  return (
    <div style={{ marginTop: '40px' }}>
      <h3 style={{ color: '#FF9500', marginBottom: '30px', fontSize: '1.8em' }}>
        ⭐ Customer Ratings & Reviews
      </h3>

      <Card style={{ 
        marginBottom: '30px',
        border: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        borderTop: '4px solid #FFB700'
      }}>
        <Card.Body>
          <h5 style={{ color: '#FF9500', marginBottom: '20px' }}>Share Your Experience! 😊</h5>

          {submitSuccess && (
            <Alert variant="success" dismissible onClose={() => setSubmitSuccess(false)}>
              ✅ Thank you! Your rating has been submitted successfully!
            </Alert>
          )}

          {error && (
            <Alert variant="danger" dismissible onClose={() => setError(null)}>
              ❌ {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmitRating}>
            {/* Name Input */}
            <Form.Group className="mb-3">
              <Form.Label style={{ color: '#333', fontWeight: '600' }}>Your Name</Form.Label>
              <Form.Control
                type="text"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleInputChange}
                placeholder="Enter your name (e.g., John Doe)"
                style={{ borderColor: '#FFB700' }}
                required
              />
            </Form.Group>

            {/* Rating Selection */}
            <Form.Group className="mb-3">
              <Form.Label style={{ color: '#333', fontWeight: '600' }}>Rate This Product</Form.Label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Form.Select
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  style={{ maxWidth: '200px', borderColor: '#FFB700' }}
                >
                  <option value="5">⭐⭐⭐⭐⭐ (5 Stars - Excellent!)</option>
                  <option value="4">⭐⭐⭐⭐ (4 Stars - Very Good)</option>
                  <option value="3">⭐⭐⭐ (3 Stars - Good)</option>
                  <option value="2">⭐⭐ (2 Stars - Fair)</option>
                  <option value="1">⭐ (1 Star - Poor)</option>
                </Form.Select>
                <span style={{ fontSize: '1.5em' }}>
                  {renderStars(formData.rating)}
                </span>
              </div>
            </Form.Group>

            {/* Review Text */}
            <Form.Group className="mb-3">
              <Form.Label style={{ color: '#333', fontWeight: '600' }}>Your Review (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                name="review"
                value={formData.review}
                onChange={handleInputChange}
                placeholder="Tell us what you think about this mango drink!"
                rows={4}
                style={{ borderColor: '#FFB700' }}
              />
            </Form.Group>

            {/* Submit Button */}
            <Button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #FFB700 0%, #FF9500 100%)',
                border: 'none',
                fontWeight: '600',
                padding: '10px 30px'
              }}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Submitting...
                </>
              ) : (
                '📤 Submit Rating'
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <h5 style={{ color: '#FF9500', marginBottom: '20px', marginTop: '40px' }}>
        What Others Think ({ratings.length} {ratings.length === 1 ? 'Review' : 'Reviews'})
      </h5>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <Spinner animation="border" style={{ color: '#FFB700' }} />
          <p style={{ marginTop: '20px', color: '#666' }}>Loading reviews...</p>
        </div>
      ) : ratings.length === 0 ? (
        <Card style={{ 
          padding: '30px',
          textAlign: 'center',
          backgroundColor: '#f9f9f9',
          border: 'none'
        }}>
          <p style={{ color: '#999', fontSize: '1.1em' }}>
            No ratings yet. Be the first to rate this product! 🥭
          </p>
        </Card>
      ) : (
        <div>
          {ratings.map((rating) => (
            <Card key={rating.id} style={{ 
              marginBottom: '15px',
              border: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <Card.Body>
                <Row>
                  <Col md={8}>
                    <div style={{ marginBottom: '10px' }}>
                      <strong style={{ color: '#333', fontSize: '1.1em' }}>
                        {rating.customer_name}
                      </strong>
                      <span style={{ color: '#999', marginLeft: '10px', fontSize: '0.9em' }}>
                        {new Date(rating.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {rating.review && (
                      <p style={{ color: '#555', marginBottom: '10px', lineHeight: '1.6' }}>
                        "{rating.review}"
                      </p>
                    )}
                  </Col>
                  <Col md={4} style={{ textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {renderStars(rating.rating)}
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Rating;
