// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import { Autoplay, Pagination } from 'swiper/modules';
import { Container, Row, Col } from 'react-bootstrap';
import LeftSection from '../components/LeftSection';
import { HeroSkeleton } from '../../../components/ui/SkeletonLoader';

const HeroSwiper = ({ products, loading, error }) => {
    if (loading) {
        return <HeroSkeleton />;
    }

    if (error || products.length === 0) {
        return <p className="text-center text-danger my-5">{error || 'No featured products found.'}</p>;
    }

    return (
        <>
            <Swiper
                pagination={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                modules={[Autoplay, Pagination]}
                className="mySwiper"

            >
                {products.slice(0, 3).map((product) => (
                    <SwiperSlide key={product.id}>
                        <Container>
                            <Row>
                                <Col lg={6} className="align-self-center" data-aos="fade-right">
                                    <LeftSection name={product.title} />
                                </Col>
                                <Col lg={6} data-aos="fade-left" data-aos-delay="150">
                                    <div className="mw-100">
                                        <img className="hero-product-image mw-100 mt-5" src={product.thumbnail} alt={product.title} />
                                    </div>
                                </Col>
                            </Row>
                        </Container>
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    )
}

export default HeroSwiper
