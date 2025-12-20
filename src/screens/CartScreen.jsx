import React from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";

function CartScreen({ items, onBack, onQtyChange, onRemove, onClear }) {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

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

        <h2 className="text-primary mb-3 fw-semibold" style={{ fontSize: "2rem" }}>🛒 Your Cart</h2>

        {items.length === 0 ? (
          <Card style={{ padding: 20, border: "2px solid #FFCE45", backgroundColor: "#FFF3CC" }}>
            <p style={{ margin: 0, color: "#4a4a4a" }}>Your cart is empty. Add some mango goodness!</p>
          </Card>
        ) : (
          <>
            <Row className="g-3">
              {items.map((item, idx) => (
                <Col key={`${item.id}-${item.size}-${idx}`} xs={12}>
                  <Card style={{ border: "2px solid #FFCE45", borderRadius: 12 }}>
                    <Card.Body className="d-flex align-items-center" style={{ gap: 16 }}>
                      <img src={item.image_url} alt={item.name} style={{ width: 80, height: 80, objectFit: "contain" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <h5 style={{ margin: 0, color: "#FFA500" }}>{item.name}</h5>
                          <Button variant="outline-danger" size="sm" onClick={() => onRemove(idx)}>✖ Remove</Button>
                        </div>
                        <div style={{ color: "#4a4a4a" }}>Size: <strong>{item.size}</strong></div>
                        <div style={{ color: "#4a4a4a" }}>Price: ₱{item.price}</div>
                        <div className="d-flex align-items-center" style={{ gap: 10, marginTop: 8 }}>
                          <Form.Label style={{ margin: 0 }}>Qty:</Form.Label>
                          <Form.Control
                            type="number"
                            value={item.quantity}
                            min={1}
                            style={{ width: 80 }}
                            onChange={(e) => onQtyChange(idx, parseInt(e.target.value || "1", 10))}
                          />
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <Card style={{ marginTop: 20, border: "2px solid #FFCE45", borderRadius: 12, padding: 20, backgroundColor: "white" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4 style={{ margin: 0, color: "#FFA500" }}>Total: ₱{total.toFixed(2)}</h4>
                <div className="d-flex" style={{ gap: 10 }}>
                  <Button variant="outline-secondary" onClick={onClear}>Clear Cart</Button>
                  <Button className="btn-primary">Proceed to Checkout</Button>
                </div>
              </div>
            </Card>
          </>
        )}
      </Container>
    </div>
  );
}

export default CartScreen;
