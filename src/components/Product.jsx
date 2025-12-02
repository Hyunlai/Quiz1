
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Rating from "./Rating";

function Product({ product }) {
  return (
    <Card className="mango-card text-center p-3">
      <img src={product.image} alt={product.name} className="mango-img" />

      <Card.Title className="fw-bold">{product.name}</Card.Title>

      <Card.Text>{product.description}</Card.Text>

      <Rating value={product.rating} />

      <Button variant="primary" className="mt-3">
        Try Now
      </Button>
    </Card>
  );
}

export default Product;
