import { Col, Container, Row } from "react-bootstrap";
import TestCard from "../../../components/ui/TestCard";
import Person1 from "../../../assets/persons/Ellipse 4 (1).png";
import Person2 from "../../../assets/persons/Ellipse 4 (2).png";
import Person3 from "../../../assets/persons/Ellipse 4.png";
const TestSection = () => {
    return (
        <>
            <Container className="my-5" data-aos="fade-up">
                <Row className="g-2">
                    <Col xs={12} md={4} data-aos="fade-up">
                        <TestCard 
                            image={Person1}
                            name={"Savannah Nguyen"}
                            desc={"Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque."}
                        />
                    </Col>
                    <Col xs={12} md={4} data-aos="fade-up" data-aos-delay="100">
                        <TestCard 
                            image={Person2}
                            name={"Esther Howard"}
                            desc={"Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque."}
                        />
                    </Col>
                    <Col xs={12} md={4} data-aos="fade-up" data-aos-delay="200">
                        <TestCard 
                            image={Person3}
                            name={"Esther Howard"}
                            desc={"Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque."}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default TestSection
