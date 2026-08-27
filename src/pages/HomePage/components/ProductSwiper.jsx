import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { Container } from 'react-bootstrap'

import {
    Navigation,
    Mousewheel,
    Keyboard
} from 'swiper/modules'
import ProductCard from './ProductsSection';
import { ProductGridSkeleton } from '../../../components/ui/SkeletonLoader';

const ProductSwiper = ({ products, loading, error }) => {
    if (loading) {
        return (
            <Container className="my-5">
                <ProductGridSkeleton count={3} />
            </Container>
        );
    }

    if (error) {
        return <p className="text-center text-danger my-5">{error}</p>;
    }

    return (
        <Container className="my-5" data-aos="fade-up">
            <Swiper
                    breakpoints={{
                        0: { slidesPerView: 1, spaceBetween: 12 },
                        576: { slidesPerView: 2, spaceBetween: 20 },
                        992: { slidesPerView: 3, spaceBetween: 30 },
                    }}

                    pagination={{
                        clickable: true
                    }}

                    navigation={true}
                    keyboard={true}
                    mousewheel={true}

                    modules={[
                        Navigation,
                        Mousewheel,
                        Keyboard
                    ]}

                    className="mySwiper"
            >

                    {products.slice(0, 12).map((item) => (

                        <SwiperSlide key={item.id}>

                            <ProductCard product={item} />

                        </SwiperSlide>

                    ))}

            </Swiper>

        </Container>
    )
}

export default ProductSwiper
