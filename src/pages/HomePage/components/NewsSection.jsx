import { Col, Container, Row } from "react-bootstrap";
import NewsCard from "../../../components/ui/NewsCard";
import News1 from "../../../assets/news/Blog-1_540x490_crop_center 1.png";
import News2 from "../../../assets/news/Blog-2_540x490_crop_center 1.png";

const NewsSection = () => {
    return (
        <>
            <Container className="my-5 news-section" data-aos="fade-up">
                <Row className="align-items-center mb-4">
                    <Col xs={6}>
                        <p className="section-title fw-bold mb-0">Latest news</p>
                    </Col>
                    <Col xs={6} className="text-end">
                        <a href="#" className="text-primary">View all</a>
                    </Col>
                </Row>
                <Row className="g-3">
                    <Col xs={12} md={6} data-aos="fade-up">
                        <NewsCard
                            image={News1}
                            history={"22,oct,2021"}
                            faq={"Who avoids a pain that produces?"}
                            desc={"Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque."}
                            author={"By spacing tech"}
                        />
                    </Col>
                    <Col xs={12} md={6} data-aos="fade-up" data-aos-delay="100">
                        <NewsCard
                            image={News2}
                            history={"22,oct,2021"}
                            faq={"Who avoids a pain that produces?"}
                            desc={"Lorem ipsum dolor sit amet consectetur. Nec sit enim tellus faucibus bibendum ullamcorper. Phasellus tristique aenean at lorem sed scelerisque."}
                            author={"By spacing tech"}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default NewsSection
