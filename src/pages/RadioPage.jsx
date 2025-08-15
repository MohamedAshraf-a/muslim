import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Card, Container, Row, Col, Spinner, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "../index.css";

const RadioPage = () => {
  const [radios, setRadios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentRadio, setCurrentRadio] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    axios
      .get("https://data-rosy.vercel.app/radio.json")
      .then((res) => {
        setRadios(res.data.radios);
        setLoading(false);
        setCurrentRadio(res.data.radios[0]);
      })
      .catch((err) => {
        setError("⚠️ فشل تحميل المحطات الإذاعية");
        setLoading(false);
      });
  }, []);

  const handleRadioChange = (radio) => {
    setCurrentRadio(radio);
    if (audioRef.current) {
      audioRef.current.load();
      audioRef.current.play();
    }
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">جاري تحميل الإذاعات...</p>
      </div>
    );

  if (error)
    return <div className="alert alert-danger text-center mt-5">{error}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >
      <Container>
        <h2 className="text-center mb-4">📻 إذاعات القرآن الكريم</h2>

        {currentRadio && (
          <Card className="mb-5 text-center shadow-sm dark-card bg-light bg-opacity-75">
            <Card.Img
              variant="top"
              src={currentRadio.img}
              alt={currentRadio.name}
              style={{ maxHeight: "300px", objectFit:"contain" }}
            />
            <Card.Body>
              <Card.Title className="mb-3 fs-2">🎙️ {currentRadio.name}</Card.Title>
              <audio controls className="w-100" ref={audioRef}>
                <source src={currentRadio.url} type="audio/mpeg" />
                متصفحك لا يدعم تشغيل الصوت.
              </audio>
            </Card.Body>
          </Card>
        )}

        <Row className="g-3">
          {radios.map((radio) => (
            <Col key={radio.id} xs={6} md={4} lg={3}>
              <Card
                className={`text-center d-flex shadow-sm ${
                  currentRadio?.id === radio.id ? "border border-success t" : ""
                }`}
              >
                <Card.Img
                  variant="top"
                  src={radio.img}
                  alt={radio.name}
                  style={{ height: "120px", objectFit:"scale-down" }}
                />
                <Card.Body>
                  <Card.Title style={{ fontSize: "1rem" }}>{radio.name}</Card.Title>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleRadioChange(radio)}
                  >
                    تشغيل الإذاعة
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </motion.div>
  );
};

export default RadioPage;
