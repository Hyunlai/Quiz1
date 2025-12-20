import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Spinner, Alert } from "react-bootstrap";
import apiService from "../services/apiService";
import "../components/theme.css";

function HomeScreen({ onSelectProduct, onAddToCart, productsFromApp }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiService.getAllProducts();
        setProducts(response.data);
        
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Failed to load products. Is the backend running on port 8000?');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (productsFromApp && productsFromApp.length > 0) {
      setProducts(productsFromApp);
    }
  }, [productsFromApp]);

  if (loading) {
    return (
      <div style={{ background: "#FFF7D1", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "60px 0" }}>
        <div className="text-center">
          <Spinner animation="border" role="status" style={{ color: "var(--mango-orange)" }}>
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p style={{ marginTop: "20px", color: "var(--mango-orange)", fontWeight: "bold" }}>
            Loading delicious mango drinks... 🥭
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ background: "#FFF7D1", minHeight: "100vh", padding: "60px 0" }}>
        <Container>
          <Alert variant="danger" className="text-center">
            <h4>⚠️ {error}</h4>
            <p>Make sure the Django backend is running on http://127.0.0.1:8000</p>
          </Alert>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ background: "#FFF7D1", minHeight: "100vh", padding: "60px 0" }}>
      <Container>
        <div className="text-center mb-5">
          <h1
            className="text-primary mb-3 display-4 fw-bold"
            style={{ fontSize: "3.5rem", textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
          >
            🥭 Mr. Mango
          </h1>
          <p style={{ maxWidth: "600px", margin: "auto", color: "#4a4a4a", fontSize: "1.1rem" }}>
            Premium mango beverages crafted for freshness and taste. Explore our flavors and discover your new favorite.
          </p>
        </div>

        <div
          className="mb-5 p-4"
          style={{
            backgroundColor: "#FFF3CC",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
          }}
        >
          <h2 className="text-primary mb-3 fw-semibold">About Us</h2>
          <p style={{ color: "#4a4a4a", lineHeight: "1.6" }}>
            At Mr. Mango, we focus on quality ingredients, fresh mangoes, and perfectly balanced flavors. From classic
            favorites to innovative combinations, every drink is made to delight and refresh. Our commitment is to bring
            you the finest mango experience with every sip.
          </p>
          <Button className="btn-primary mt-3" style={{ padding: "0.5rem 1.5rem", fontWeight: 500 }}>
            Learn More
          </Button>
        </div>

        <h2 className="text-center text-primary mb-2 fw-semibold" style={{ fontSize: "2.5rem" }}>
          Our Products
        </h2>
        <p className="text-center mb-5" style={{ color: "#666", fontSize: "1rem" }}>
          Discover our {products.length} signature mango drinks
        </p>

        <Row className="g-4 justify-content-center">
          {products.map((product) => (
            <Col key={product.id} md={4} sm={6} xs={12}>
              <Card
                className="text-center p-3 mango-card h-100"
                style={{
                  borderRadius: "12px",
                  border: "2px solid #FFCE45",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#fff",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {product.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      backgroundColor: "#FF6B6B",
                      color: "white",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      zIndex: 10,
                    }}
                  >
                    POPULAR
                  </div>
                )}

                <Card.Img
                  variant="top"
                  src={product.image_url}
                  style={{
                    width: "140px",
                    height: "140px",
                    objectFit: "contain",
                    margin: "auto",
                    marginBottom: "15px",
                  }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-semibold" style={{ fontSize: "1.2rem", color: "#FFA500" }}>
                    {product.name}
                  </Card.Title>

                  {/* Stars Rating */}
                  <div style={{ marginBottom: "8px" }}>
                    <span style={{ color: "#FFB800", fontSize: "1.1rem" }}>
                      {"★".repeat(product.rating)}
                      {"☆".repeat(5 - product.rating)}
                    </span>
                    <p style={{ fontSize: "0.85rem", color: "#999", margin: "5px 0 0 0" }}>
                      ({product.reviews} reviews)
                    </p>
                  </div>

                  <Card.Text style={{ color: "#4a4a4a", marginBottom: "15px", flex: 1 }}>
                    {product.description}
                  </Card.Text>

                  {/* Price Range */}
                  <div style={{ color: "#FFA500", fontWeight: "bold", marginBottom: "15px" }}>
                    Starting at ₱{Math.min(...Object.values(product.prices))}
                  </div>

                  <Button
                    className="mt-auto btn-primary"
                    style={{ fontWeight: 500 }}
                    onClick={() => onSelectProduct(product)}
                  >
                    View Details
                  </Button>
                  <Button
                    className="mt-2"
                    style={{ fontWeight: 500, backgroundColor: "#fff", color: "#FFA500", border: "2px solid #FFA500" }}
                    onClick={() => {
                      const sizes = Object.keys(product.prices);
                      const defaultSize = sizes[0];
                      onAddToCart({
                        id: product.id,
                        name: product.name,
                        image_url: product.image_url,
                        size: defaultSize,
                        price: product.prices[defaultSize],
                        quantity: 1
                      });
                    }}
                  >
                    🛒 Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default HomeScreen;
