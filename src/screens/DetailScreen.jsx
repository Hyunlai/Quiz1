import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Spinner, Alert } from "react-bootstrap";
import apiService from "../services/apiService";
import Rating from "../components/Rating";
import "../components/theme.css";

function DetailScreen({ product, onBack, onAddToCart, isAdmin, onDeleteProduct }) {
  const [selectedSize, setSelectedSize] = useState(Object.keys(product.prices)[0]);
  const [fullProduct, setFullProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiService.getProductDetail(product.id);
        setFullProduct(response.data);
        
      } catch (err) {
        console.error('Failed to fetch product details:', err);
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [product.id]);

  if (loading) {
    return (
      <div style={{ background: "#FFF7D1", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Spinner animation="border" role="status" style={{ color: "var(--mango-orange)" }}>
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ background: "#FFF7D1", minHeight: "100vh", padding: "40px 0" }}>
        <Container>
          <Button
            onClick={onBack}
            className="btn-secondary mb-4"
            style={{ padding: "0.5rem 1rem", fontWeight: 500, backgroundColor: "#888", border: "none" }}
          >
            ← Back to Products
          </Button>
          <Alert variant="danger">{error}</Alert>
        </Container>
      </div>
    );
  }

  const displayProduct = fullProduct || product;

  return (
    <div style={{ background: "#FFF7D1", minHeight: "100vh", padding: "40px 0" }}>
      <Container>
        <Button
          onClick={onBack}
          className="btn-secondary mb-4"
          style={{ padding: "0.5rem 1rem", fontWeight: 500, backgroundColor: "#888", border: "none" }}
        >
          ← Back to Products
        </Button>

        <Row className="g-4 align-items-start">
          <Col md={5} xs={12} className="text-center">
            <div
              style={{
                backgroundColor: "white",
                padding: "40px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                marginBottom: "20px",
              }}
            >
              <img
                src={displayProduct.image_url}
                alt={displayProduct.name}
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "contain",
                  marginBottom: "20px",
                }}
              />
              {displayProduct.popular && (
                <div
                  style={{
                    backgroundColor: "#FF6B6B",
                    color: "white",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    display: "inline-block",
                    fontWeight: "bold",
                    fontSize: "0.9rem",
                  }}
                >
                  ⭐ CUSTOMER FAVORITE
                </div>
              )}
            </div>
          </Col>

          <Col md={7} xs={12}>
            <Card
              style={{
                backgroundColor: "#FFF3CC",
                border: "2px solid #FFCE45",
                borderRadius: "12px",
                padding: "30px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              }}
            >
              <h1 style={{ color: "#FFA500", marginBottom: "15px", fontSize: "2.5rem" }}>{displayProduct.name}</h1>

              <div style={{ marginBottom: "20px" }}>
                <span style={{ color: "#FFB800", fontSize: "1.5rem" }}>
                  {"★".repeat(displayProduct.rating)}
                  {"☆".repeat(5 - displayProduct.rating)}
                </span>
                <p style={{ color: "#999", fontSize: "0.95rem", margin: "8px 0 0 0" }}>
                  {displayProduct.rating}/5 • {displayProduct.reviews} customer reviews
                </p>
              </div>

              <hr style={{ borderColor: "#FFCE45", marginBottom: "20px" }} />

              <p style={{ color: "#4a4a4a", fontSize: "1.05rem", lineHeight: "1.6", marginBottom: "20px" }}>
                {displayProduct.full_description}
              </p>

              <div style={{ marginBottom: "25px" }}>
                <h5 style={{ color: "#FFA500", fontWeight: "bold", marginBottom: "12px" }}>What's Included:</h5>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {displayProduct.additives.map((additive, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: "white",
                        color: "#FFA500",
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "0.9rem",
                        border: "1px solid #FFCE45",
                        fontWeight: "500",
                      }}
                    >
                      ✓ {additive.name}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "white",
                  padding: "15px",
                  borderRadius: "8px",
                  marginBottom: "25px",
                  borderLeft: "4px solid #FFA500",
                }}
              >
                <p style={{ color: "#4a4a4a", margin: "0", fontWeight: "500" }}>
                  <strong>📊 Calories:</strong> {displayProduct.calories}
                </p>
              </div>

              <div style={{ marginBottom: "25px" }}>
                <h5 style={{ color: "#FFA500", fontWeight: "bold", marginBottom: "12px" }}>Choose Size:</h5>
                <div style={{ display: "flex", gap: "10px" }}>
                  {Object.keys(displayProduct.prices).map((size) => (
                    <Button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        backgroundColor: selectedSize === size ? "#FFA500" : "#fff",
                        color: selectedSize === size ? "white" : "#FFA500",
                        border: `2px solid #FFA500`,
                        fontWeight: "bold",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  border: "2px solid #FFCE45",
                }}
              >
                <div>
                  <p style={{ color: "#999", margin: "0", fontSize: "0.9rem" }}>Price for {selectedSize}</p>
                  <h3 style={{ color: "#FFA500", margin: "5px 0 0 0", fontWeight: "bold", fontSize: "2rem" }}>
                    ₱{displayProduct.prices[selectedSize]}
                  </h3>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <Button
                  className="btn-primary"
                  style={{
                    flex: 1,
                    padding: "12px",
                    fontWeight: "bold",
                    fontSize: "1.05rem",
                  }}
                  onClick={() => {
                    onAddToCart({
                      id: displayProduct.id,
                      name: displayProduct.name,
                      image_url: displayProduct.image_url,
                      size: selectedSize,
                      price: displayProduct.prices[selectedSize],
                      quantity: 1
                    });
                  }}
                >
                  🛒 Add to Cart
                </Button>
                <Button
                  className="btn-outline-primary"
                  style={{
                    flex: 1,
                    padding: "12px",
                    fontWeight: "bold",
                    fontSize: "1.05rem",
                    color: "#FFA500",
                    border: "2px solid #FFA500",
                  }}
                >
                  ❤️ Save
                </Button>
                {isAdmin && (
                  <Button
                    variant="danger"
                    style={{ flex: 1, padding: "12px", fontWeight: "bold" }}
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete this product?")) {
                        onDeleteProduct(displayProduct.id);
                      }
                    }}
                  >
                    🗑 Delete
                  </Button>
                )}
              </div>
            </Card>

            <Card
              style={{
                marginTop: "20px",
                backgroundColor: "white",
                border: "1px solid #FFCE45",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h6 style={{ color: "#FFA500", fontWeight: "bold", marginBottom: "15px" }}>💡 Pro Tips:</h6>
              <ul style={{ color: "#4a4a4a", lineHeight: "1.8", marginBottom: "0" }}>
                <li>Best served cold with ice</li>
                <li>Pairs perfectly with desserts</li>
                <li>Customizable toppings available</li>
                <li>Valid for dine-in and takeout</li>
              </ul>
            </Card>
          </Col>
        </Row>

        <Row style={{ marginTop: "40px" }}>
          <Col>
            <Rating value={displayProduct.rating} productId={displayProduct.id} />
          </Col>
        </Row>      </Container>
    </div>
  );
}

export default DetailScreen;