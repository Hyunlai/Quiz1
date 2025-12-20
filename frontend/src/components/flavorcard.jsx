import React from "react";
import { Card, Button } from "react-bootstrap";

function FlavorCard({ product, onViewDetails }) {
  return (
    <Card className="mango-card text-center p-3 h-100" style={{ 
      borderRadius: "12px", 
      border: "2px solid #FFCE45",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.1)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}>
      <img 
        src={product.image} 
        alt={product.name} 
        className="mango-img" 
        style={{ width: "120px", height: "120px", objectFit: "contain" }}
      />
      <Card.Body>
        <h5 style={{ color: "#FFA500", fontWeight: "bold" }}>{product.name}</h5>
        <p style={{ color: "#4a4a4a", fontSize: "0.9rem" }}>{product.description}</p>
        
        {/* Rating */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ color: "#FFB800", fontSize: "1rem" }}>
            {"★".repeat(product.rating || 0)}
            {"☆".repeat(5 - (product.rating || 0))}
          </span>
        </div>

        {/* Prices */}
        {product.sizes && product.prices && (
          <div style={{ marginBottom: "15px" }}>
            {product.sizes.map((size, i) => (
              <div key={i} style={{ color: "#4a4a4a", fontSize: "0.85rem" }}>
                {size}: ₱{product.prices[size]}
              </div>
            ))}
          </div>
        )}
        <Button 
          className="btn btn-primary mt-3" 
          style={{ fontWeight: 500 }}
          onClick={() => onViewDetails && onViewDetails(product)}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}

export default FlavorCard;
