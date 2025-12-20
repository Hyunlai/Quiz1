import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Rating from "./Rating";

function Product({ product, onViewDetails }) {
  return (
    <Card className="mango-card text-center p-3 h-100" style={{
      borderRadius: "12px",
      border: "2px solid #FFCE45",
      transition: "transform 0.3s ease",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
    onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
      <img 
        src={product.image} 
        alt={product.name} 
        className="mango-img"
        style={{ width: "140px", height: "140px", objectFit: "contain" }}
      />

      <Card.Title className="fw-bold" style={{ color: "#FFA500" }}>
        {product.name}
      </Card.Title>

      <Card.Text style={{ color: "#4a4a4a" }}>
        {product.description}
      </Card.Text>

      <Rating value={product.rating || 5} />

      <div style={{ marginBottom: "15px", fontWeight: "bold", color: "#FFA500" }}>
        Starting at ₱{Math.min(...Object.values(product.prices))}
      </div>

      <Button 
        variant="primary" 
        className="mt-3"
        onClick={() => onViewDetails && onViewDetails(product)}
      >
        View Details
      </Button>
    </Card>
  );
}

export default Product;
