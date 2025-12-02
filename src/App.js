import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './components/theme.css';

const products = [
  {
    name: "Mango Classic",
    image: "/img/mangoclassic.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 100, "22 oz": 120 }
  },
  {
    name: "Mango Overload",
    image: "/img/mangooverload.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Oreo Overload",
    image: "/img/mangooreo.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Graham",
    image: "/img/mangograham.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 140, "22 oz": 160 }
  },
  {
    name: "Mango Strawberry",
    image: "/img/mangostrawberry.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 }
  },
  {
    name: "Mango Cheese",
    image: "/img/mangocheese.png",
    description: "Free Nata and Extra Pearl",
    sizes: ["16 oz", "22 oz"],
    prices: { "16 oz": 110, "22 oz": 140 }
  }
];

function App() {
  return (
    <div style={{ background: "linear-gradient(to bottom, #FFF7D1, #FFE08C)", minHeight: "100vh", padding: "50px 0" }}>
      <Container>
        <h1 className="text-center text-primary mb-5 display-4">🥭 Welcome to Mr. Mango</h1>
        <p className="text-center mb-5" style={{ maxWidth: "600px", margin: "auto" }}>
          The home of fresh, fruity, and fun mango beverages. Pick a flavor, taste the sunshine! ☀️
        </p>

        <Row className="g-4 justify-content-center">
          {products.map((item, i) => (
            <Col key={i} md={4} sm={6} xs={12}>
              <Card className="text-center p-3 mango-card">
                <Card.Img 
                  variant="top" 
                  src={item.image} 
                  style={{ width: "120px", height: "120px", objectFit: "contain", margin: "auto", marginBottom: "15px" }} 
                />
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>{item.description}</Card.Text>
                  {item.sizes.map((size, idx) => (
                    <div key={idx}>{size}: ₱{item.prices[size]}</div>
                  ))}
                  <Button className="mt-3 btn-primary">Try Now</Button>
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
