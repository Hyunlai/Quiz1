import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './components/theme.css';

const products = [
  {
    name: "Mango Classic",
    image: "/img/mangoclassic.png",
    description: "Fresh mango blended with nata de coco and pearls.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 100, "22 oz": 120 }
  },
  {
    name: "Mango Overload",
    image: "/img/mangooverload.png",
    description: "Double the mango, double the freshness.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Oreo Overload",
    image: "/img/mangooreo.png",
    description: "Mango with a touch of Oreo crunch.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Graham",
    image: "/img/mangograham.png",
    description: "Mango blended with graham crumbs for texture.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Strawberry",
    image: "/img/mangostrawberry.png",
    description: "Classic mango with a hint of strawberry.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 }
  },
  {
    name: "Mango Cheese",
    image: "/img/mangocheese.png",
    description: "Rich mango with a creamy cheese topping.",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 }
  }
];

function App() {
  return (
    <div style={{ background: "#FFF7D1", minHeight: "100vh", padding: "60px 0" }}>
      <Container>
        {/* Hero / Welcome */}
        <div className="text-center mb-5">
          <h1 className="text-primary mb-3 display-4 fw-bold">Mr. Mango</h1>
          <p style={{ maxWidth: "600px", margin: "auto", color: "#4a4a4a" }}>
            Premium mango beverages crafted for freshness and taste. Explore our flavors and discover your new favorite.
          </p>
        </div>

        {/* About Us */}
        <div className="mb-5 p-4" style={{ backgroundColor: "#FFF3CC", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.08)" }}>
          <h2 className="text-primary mb-3 fw-semibold">About Us</h2>
          <p style={{ color: "#4a4a4a", lineHeight: "1.6" }}>
            At Mr. Mango, we focus on quality ingredients, fresh mangoes, and perfectly balanced flavors.
            From classic favorites to innovative combinations, every drink is made to delight and refresh.
          </p>
          <Button className="btn-primary mt-3" style={{ padding: "0.5rem 1.5rem", fontWeight: 500 }}>View Products</Button>
        </div>

        {/* Products Section */}
        <h2 className="text-center text-primary mb-4 fw-semibold">Our Products</h2>
        <Row className="g-4 justify-content-center">
          {products.map((item, i) => (
            <Col key={i} md={4} sm={6} xs={12}>
              <Card className="text-center p-3 mango-card" style={{ borderRadius: "12px", border: "1px solid #FFCE45" }}>
                <Card.Img 
                  variant="top" 
                  src={item.image} 
                  style={{ width: "120px", height: "120px", objectFit: "contain", margin: "auto", marginBottom: "15px" }} 
                />
                <Card.Body>
                  <Card.Title className="fw-semibold">{item.name}</Card.Title>
                  <Card.Text style={{ color: "#4a4a4a" }}>{item.description}</Card.Text>
                  {item.sizes.map((size, idx) => (
                    <div key={idx} style={{ color: "#4a4a4a" }}>{size}: ₱{item.prices[size]}</div>
                  ))}
                  <Button className="mt-3 btn-primary" style={{ fontWeight: 500 }}>Order Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default App;
