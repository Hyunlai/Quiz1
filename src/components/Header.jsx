import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import { Button, Badge } from "react-bootstrap";

function Header({ onAboutClick, onHomeClick, onAdminClick, onCartClick, isAdmin, cartCount = 0 }) {
  return (
    <Navbar sticky="top" style={{ backgroundColor: "var(--mango-orange)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <Container>
        <Navbar.Brand 
          style={{ 
            color: "white", 
            fontWeight: "700",
            fontSize: "1.5rem",
            cursor: "pointer"
          }}
          onClick={onHomeClick}
        >
          🥭 Mr. Mango
        </Navbar.Brand>
        <Nav className="ms-auto" style={{ gap: "20px", alignItems: "center" }}>
          <Nav.Link 
            onClick={onHomeClick} 
            style={{ color: "white", fontWeight: "500", cursor: "pointer" }}
          >
            Home
          </Nav.Link>
          <Nav.Link 
            onClick={onAboutClick} 
            style={{ color: "white", fontWeight: "500", cursor: "pointer" }}
          >
            About Us
          </Nav.Link>
          
          {/* Admin Button - Only visible for admins */}
          {isAdmin && (
            <Button
              onClick={onAdminClick}
              style={{
                background: "white",
                color: "#FF9500",
                fontWeight: "bold",
                border: "none",
                padding: "6px 16px",
                borderRadius: "20px"
              }}
              title="Admin Panel - Add Products"
            >
              ⚙️ Add Product
            </Button>
          )}
          
          <Nav.Link onClick={onCartClick} style={{ color: "white", fontWeight: "500", cursor: "pointer" }}>
            🛒 Cart {cartCount > 0 && (<Badge bg="light" text="dark" style={{ marginLeft: 6 }}>{cartCount}</Badge>)}
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
