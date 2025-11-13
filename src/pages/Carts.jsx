import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Row, Col } from "react-bootstrap"; 

const Carts = ({ carts, setCarts }) => {
  const isCartEmpty = !carts || carts.length === 0;

  return (
    <div style={{ padding: "20px 150px" }}>
      
      {isCartEmpty ? (
        <p>No items in cart.</p>
      ) : (
        <Row className="g-3">
          {carts.map((cart) => (
            <Col key={cart.id} xs={4} sm={3} lg={2}> 
              <Card 
                className="h-100"
                style={{ margin: "0 auto" }}
              >
                <Card.Img
                  variant="top"
                  src={cart.thumbnailUrl} 
                  alt={cart.title}
                  style={{ width: "100%", height: "150px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title style={{ fontSize: "14px", minHeight: "40px" }}>
                    {cart.title}
                  </Card.Title>
                  <Card.Text>
                    <b>${cart.price.toFixed(2)}</b>
                  </Card.Text>
                  <Button
                    variant="outline-danger"
                    onClick={() =>
                      setCarts(carts.filter((c) => c.id !== cart.id))
                    }
                    className="mt-auto"
                  >
                    Remove from Carts
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h4 style={{ marginBottom: "10px" }}>
          Item: {carts.length} item - Total Price: $
          {carts.reduce((prev, cart) => prev + cart.price, 0).toFixed(2)}
        </h4>

        <Button variant="warning">
          Checkout <i className="bi bi-wallet"></i>
        </Button>
      </div>
    </div>
  );
};

export default Carts;