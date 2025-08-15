import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    
    <footer className="bg-opacity-50 bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="text-center">
          <Col>
            <p className="mb-2">تابعني على:</p>
            <a
              href="https://www.facebook.com/mohamed.ashref.803451"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3 fs-3"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-ashraf-99b754317/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3 fs-3"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/MohamedAshraf-a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3 fs-3"
            >
              <FaGithub />
            </a>
          </Col>
        </Row>
        <Row className="text-center mt-3">
                          <p>هذا الموقع صدقه جاريه لي و لامي و ابي</p>

          <Col>
            <small>© {new Date().getFullYear()} Mohamed Ashref. جميع الحقوق محفوظة.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
