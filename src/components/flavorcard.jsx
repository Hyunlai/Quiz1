import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function FlavorCard({ name, image, description, sizes, prices }) {
  return (
    <Card className="mango-card text-center p-3">
      <img src={image} alt={name} className="mango-img" />

      <Card.Title className="fw-bold">{name}</Card.Title>

      <Card.Text>{description}</Card.Text>

      {/* Show sizes and prices */}
      <div className="mb-3">
        {sizes.map((size, i) => (
          <div key={i}>
            {size}: ₱{prices[size]}
          </div>
        ))}
      </div>

      <Button variant="primary">Try Now</Button>
    </Card>
  );
}

export default FlavorCard;
