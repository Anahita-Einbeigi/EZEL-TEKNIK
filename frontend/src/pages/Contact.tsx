import {
  Container,
  Form,
  Button,
  Row,
  Col,
  Card
} from "react-bootstrap";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import ScrollingBanner from "../components/ScrollingBanner";
import logo from "../assets/logoo.png";


export default function Contact() {
  const { t } = useTranslation();

  const API_URL = "http://127.0.0.1:5000";

  const [reviews, setReviews] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const res = await fetch(`${API_URL}/reviews`);
    const data = await res.json();
    setReviews(data);
  };

  const submitReview = async (e: any) => {
    e.preventDefault();

    if (!rating || !comment || !email) {
      alert("All fields are required");
      return;
    }

    await fetch(`${API_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        rating,
        comment,
        email,
      }),
    });

    setRating(0);
    setComment("");
    setEmail("");
    setShowForm(false);
    fetchReviews();
  };

  return (
    <section id="contact" className="bg-black text-white">
      <Container className="pt-5 mt-5 mb-5">

        {/* CONTACT */}
        <Row className="mb-5 ">
          <Col md={5} lg={5}>
            <h2>{t("contact")}</h2>
            <p>{t("contactIntro")}</p>

            <Form className="bg-light p-4 rounded text-dark">
              <Form.Group className="mb-3">
                <Form.Label>{t("name")}</Form.Label>
                <Form.Control required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("email")}</Form.Label>
                <Form.Control type="email" required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("phone")}</Form.Label>
                <Form.Control />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>{t("message")}</Form.Label>
                <Form.Control as="textarea" rows={4} />
              </Form.Group>

              <Button variant="dark">{t("send")}</Button>
            </Form>
          </Col>

          <Col md={6} lg={5} className="ez-contact d-flex align-items-center justify-content-center">
             <img
              src={logo}
              alt="Contact Us"
              className="img-fluid contact-image" style={{ maxHeight: "300px" }}
            />
          </Col>
        </Row>


        <Row>
          <Col md={12} lg={12}>
            <h2>{t("Location")}</h2>
            <p>August barks gata 11</p>
            <p>Phone: 072-914 05 76</p>
            <p>Email: info@ezel.se</p>
            {/* location */}
            <div className="map-responsive">
                <iframe
                title="EZ-el Location"
                src="https://www.google.com/maps?q=August%20Barks%20Gata%2011,%20421%2032%20Västra%20Frölunda&output=embed"
                width="100%"
                height="400"
                style={{ border: "1px solid #ccc" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
            </Col>
        </Row>

        <ScrollingBanner
                variant="dark"
        />

        {/* REVIEW SECTION */}
        <Row>
          <Col md={6} className="mt-5">
            <h3>Customer Reviews</h3>

            <Button
              variant="light"
              className="mb-3"
              onClick={() => setShowForm(!showForm)}
            >
              Leave Review
            </Button>

            {showForm && (
              <Form
                onSubmit={submitReview}
                className="bg-light text-dark p-3 rounded mb-4"
              >
                <Form.Group className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <div>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        style={{
                          fontSize: "24px",
                          cursor: "pointer",
                          color: star <= rating ? "gold" : "gray"
                        }}
                        onClick={() => setRating(star)}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Comment</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button type="submit" variant="dark">
                  Submit Review
                </Button>
              </Form>
            )}

            {/* SHOW REVIEWS */}
            <Row>
              {reviews.map((review) => (
                <Col xs={12} md={6} lg={4} key={review.id} className="mb-4">
                  <Card className="card-review h-100">
                    <Card.Body>
                      <div style={{ color: "gold" }}>
                        {"★".repeat(review.rating)}
                      </div>
                      <Card.Text>{review.comment}</Card.Text>
                      <small>{review.email}</small>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

      </Container>
    </section>
  );
}

