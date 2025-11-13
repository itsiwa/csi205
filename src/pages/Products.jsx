import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Row, Col } from "react-bootstrap"; 

const Products = ({ products, carts, setCarts }) => {
  if (!products || products.length === 0) return <p>Loading products...</p>;

  return (
    <div style={{ padding: "20px 150px" }}> 
      <Row className="g-3"> 
        {products.map((product) => (
          <Col key={product.id} xs={4} sm={3} lg={2}> 
            <Card 
              className="h-100" 
              style={{ margin: "0 auto" }} 
            >
              <Card.Img
                variant="top"
                src={product.thumbnailUrl}
                style={{ width: "100%", height: "150px", objectFit: "cover" }} 
              />
              <Card.Body className="d-flex flex-column"> 
                <Card.Title style={{ fontSize: "14px", minHeight: "40px" }}>
                  {product.title}
                </Card.Title>
                <Card.Text>
                  <b>${product.price.toFixed(2)}</b>
                </Card.Text>

                {carts.find((cart) => cart.id === product.id) ? (
                  <span className="badge bg-danger mt-auto">Added</span>
                ) : (
                  <Button
                    variant="outline-primary"
                    onClick={() => setCarts([...carts, product])}
                    className="mt-auto" 
                  >
                    Add to Carts
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Products;