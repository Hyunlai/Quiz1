import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import '../components/theme.css';
const AboutScreen = () => {
  return (
    <div className="about-container" style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '40px' }}>
      <section className="about-header" style={{ 
        background: 'linear-gradient(135deg, #FFB700 0%, #FF9500 100%)',
        color: 'white',
        padding: '60px 20px',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <Container>
          <h1 style={{ fontSize: '3em', marginBottom: '20px', fontWeight: 'bold' }}>🥭 MR. MANGO 🥭</h1>
          <p style={{ fontSize: '1.3em', marginBottom: '10px' }}>Your Favorite Mango Beverage Destination</p>
          <p style={{ fontSize: '1.1em', opacity: '0.95' }}>Bringing tropical freshness to every sip!</p>
        </Container>
      </section>

      <Container>
        <Row className="mb-5">
          <Col md={6} className="mb-4">
            <Card className="h-100" style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              borderTop: '4px solid #FFB700'
            }}>
              <Card.Body>
                <Card.Title style={{ color: '#FF9500', fontSize: '1.5em', marginBottom: '15px' }}>
                  🎯 Our Mission
                </Card.Title>
                <Card.Text style={{ lineHeight: '1.8', fontSize: '1em' }}>
                  To bring the authentic taste of fresh mango to every customer through quality beverages that are crafted with care and made with the finest ingredients. We believe in creating memorable beverage experiences that transport you to tropical paradise with every sip.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6} className="mb-4">
            <Card className="h-100" style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              borderTop: '4px solid #FFB700'
            }}>
              <Card.Body>
                <Card.Title style={{ color: '#FF9500', fontSize: '1.5em', marginBottom: '15px' }}>
                  ✨ Our Vision
                </Card.Title>
                <Card.Text style={{ lineHeight: '1.8', fontSize: '1em' }}>
                  To become the most loved mango beverage brand, known for innovation, quality, and customer satisfaction. We aim to expand and bring the joy of authentic mango drinks to communities everywhere, creating a loyal family of mango lovers.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col>
            <h2 style={{ color: '#FF9500', textAlign: 'center', marginBottom: '30px', fontSize: '2em' }}>
              Why Choose Mr. Mango?
            </h2>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2.5em', marginBottom: '15px' }}>🥭</div>
                <Card.Title style={{ color: '#FF9500' }}>Premium Quality</Card.Title>
                <Card.Text>Made with high-quality mango puree and fresh ingredients</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2.5em', marginBottom: '15px' }}>❤️</div>
                <Card.Title style={{ color: '#FF9500' }}>Customer Care</Card.Title>
                <Card.Text>We prioritize customer satisfaction in every interaction</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2.5em', marginBottom: '15px' }}>🌟</div>
                <Card.Title style={{ color: '#FF9500' }}>Unique Flavors</Card.Title>
                <Card.Text>Creative mango blends you won't find anywhere else</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col>
            <h2 style={{ color: '#FF9500', textAlign: 'center', marginBottom: '20px', fontSize: '2em' }}>
              Our Signature Flavors
            </h2>
            <p style={{ textAlign: 'center', fontSize: '1.1em', marginBottom: '30px' }}>
              From classic to creative, we have the perfect mango drink for you!
            </p>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🥭</div>
              <h4 style={{ color: '#FF9500' }}>Mango Classic</h4>
              <p>Timeless mango taste</p>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🚀</div>
              <h4 style={{ color: '#FF9500' }}>Mango Overload</h4>
              <p>Double the mango goodness</p>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🍪</div>
              <h4 style={{ color: '#FF9500' }}>Mango Oreo</h4>
              <p>Cookies & cream meets mango</p>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🍓</div>
              <h4 style={{ color: '#FF9500' }}>Mango Strawberry</h4>
              <p>Fruity perfect blend</p>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🧀</div>
              <h4 style={{ color: '#FF9500' }}>Mango Cheese</h4>
              <p>Trendy & delicious</p>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5em', marginBottom: '10px' }}>🍘</div>
              <h4 style={{ color: '#FF9500' }}>Mango Graham</h4>
              <p>Nostalgic sweetness</p>
            </div>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col>
            <h2 style={{ color: '#FF9500', textAlign: 'center', marginBottom: '30px', fontSize: '2em' }}>
              Get In Touch
            </h2>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2em', marginBottom: '15px' }}>📍</div>
                <Card.Title>Visit Us</Card.Title>
                <Card.Text>Available at select locations</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2em', marginBottom: '15px' }}>📱</div>
                <Card.Title>Social Media</Card.Title>
                <Card.Text>Follow us on Facebook</Card.Text>
                <Button 
                  variant="warning" 
                  size="sm"
                  href="https://www.facebook.com/profile.php?id=61558402241254"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ marginTop: '10px' }}
                >
                  Follow on Facebook
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card style={{ 
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <Card.Body>
                <div style={{ fontSize: '2em', marginBottom: '15px' }}>💬</div>
                <Card.Title>Message Us</Card.Title>
                <Card.Text>Questions? We'd love to help!</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col>
            <Card style={{ 
              background: 'linear-gradient(135deg, #FFB700 0%, #FF9500 100%)',
              color: 'white',
              border: 'none',
              textAlign: 'center',
              padding: '40px'
            }}>
              <Card.Body>
                <h3 style={{ marginBottom: '15px', fontSize: '1.8em' }}>
                  Thank You for Loving Mango! 🥭
                </h3>
                <p style={{ fontSize: '1.1em', marginBottom: '0' }}>
                  Every sip is a tribute to quality, freshness, and your amazing support!
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutScreen;
