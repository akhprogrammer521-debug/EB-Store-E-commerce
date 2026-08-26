import { Col, Container, Row } from "react-bootstrap";
import ServiceCart from "../../../components/ui/ServiceCart";
import Box from "../../../assets/services/box-tick.png";
import King from "../../../assets/services/crown.png";
import Lock from "../../../assets/services/shield-security.png"

const ServiceSection = () => {
  return (
    <>
        <Container className="my-5" data-aos="fade-up">
            <Row className="justify-content-evenly p-4 service rounded-3">
                <Col xs={12} md={4} data-aos="fade-up">
                    <ServiceCart image={Box} title={"Free delivery"} desc={"on order above $50,00"}/>
                </Col>
                <Col xs={12} md={4} data-aos="fade-up" data-aos-delay="100">
                    <ServiceCart image={King} title={"Free delivery"} desc={"on order above $50,00"}/>
                </Col>
                <Col xs={12} md={4} data-aos="fade-up" data-aos-delay="200">
                    <ServiceCart image={Lock} title={"Free delivery"} desc={"on order above $50,00"}/>
                </Col>
            </Row>
        </Container>
    </>
  )
}

export default ServiceSection
