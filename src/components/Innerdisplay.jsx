import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Image, Card, Button } from "react-bootstrap";

function Innerdisplay() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const res = products.find((p) => p.id == id);

  // ✅ Button Click Function
  const handleAdd = () => {
    alert("Product added successfully ✅");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #1e3c72, #2a5298)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
      }}
    >
      {res && (
        <Container>
          <Card
            className="shadow-lg p-4"
            style={{
              borderRadius: "20px",
              backgroundColor: "#ffffff",
            }}
          >
            <Row className="align-items-center">
              <Col md={5} className="text-center">
                <Image
                  src={res.thumbnail}
                  fluid
                  rounded
                  style={{
                    maxHeight: "300px",
                    objectFit: "contain",
                  }}
                />
              </Col>

              <Col md={7}>
                <h2 className="fw-bold text-primary mb-3">
                  {res.title}
                </h2>

                <p className="text-muted">
                  <strong>Category:</strong> {res.category}
                </p>

                <p>
                  <strong className="text-success">Price:</strong> ₹{res.price}
                </p>

                <p>
                  <strong className="text-warning">Rating:</strong> ⭐ {res.rating}
                </p>

                <p>
                  <strong className="text-danger">Stock:</strong> {res.stock}
                </p>

                <p className="mt-3 text-secondary">
                  {res.description}
                </p>

                {/* ✅ Button Added */}
                <Button
                  variant="primary"
                  size="lg"
                  className="mt-3"
                  onClick={handleAdd}
                >
                  Add to Cart
                </Button>
              </Col>
            </Row>
          </Card>
        </Container>
      )}
    </div>
  );
}

export default Innerdisplay;

