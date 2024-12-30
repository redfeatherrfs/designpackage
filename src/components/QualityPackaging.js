import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import '../QualityPackaging.css'; // Updated CSS file name
import quality from '../images/Home/img-manufacturer-b.webp.png';

const QualityPackaging = () => {
  return (
    <section className="packaging-section">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="packaging-title">Quality Packaging, Affordable Prices</h2>
            <p className="packaging-description">
              Premium design and packaging should not cost a fortune. We provide a fair range of affordable design and packaging services that relate to your requirements as well as help to save costs. Our committed team of skilled experts works out to achieve great value by using the most affordable solutions but with no compromise on quality or creativity.
            </p>
            <p className="packaging-description">
              We recognize that every company has its budget limitations. So, we have flexible pricing options and transparent cost breakdowns. We closely work with you to understand your budget and develop a customized solution that fits your financial parameters. Our aim is to provide you with great quality, affordable design, and packaging services that will help you achieve your business goals and enhance the success of your brand.
            </p>
            {/* <Row className="custom-packaging-row">
              <Col md={6}>
                <Card className="packaging-card">
                  <Card.Body>
                    <h5 className="card-title">Global Supply Chain</h5>
                    <p className="card-text">
                      Get access to any custom packaging, boxes, and additional materials using our global packaging supply chain.
                    </p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="packaging-card">
                  <Card.Body>
                    <h5 className="card-title">50+ Certified Facilities</h5>
                    <p className="card-text">
                      Benefit from certified custom packaging sourced from over 50 certified facilities worldwide.
                    </p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={12}>
                <Card className="packaging-card">
                  <Card.Body>
                    <h5 className="card-title">Manufacturing Excellence</h5>
                    <p className="card-text">
                      Add a higher perceived value to your products with reliable custom packaging engineered to deliver quality assurance.
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            </Row> */}
          </Col>
          <Col md={6}>
            <img src={quality} alt="Packaging" className="packaging-image" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default QualityPackaging;
