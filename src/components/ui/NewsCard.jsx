import { Col, Row } from "react-bootstrap";

const NewsCard = ({ image, history, faq, desc, author }) => {
    return (
        <article className="news-card border rounded-3 p-2 h-100" data-aos="fade-up">
            <Row className="g-2 h-100 align-items-center">
                <Col xs={12} sm={5} lg={6} className="news-card-image-col">
                    <img src={image} alt={faq} className="news-card-image w-100" />
                </Col>
                <Col xs={12} sm={7} lg={6} className="news-card-content-col">
                    <div className="news-card-content d-flex flex-column h-100">
                        <span className="news-history border rounded-pill align-self-start">{history}</span>
                        <h3 className="news-card-title">{faq}</h3>
                        <p className="news-card-description">{desc}</p>
                        <p className="news-card-author mb-0 mt-auto">{author}</p>
                    </div>
                </Col>
            </Row>
        </article>
    );
};

export default NewsCard;
