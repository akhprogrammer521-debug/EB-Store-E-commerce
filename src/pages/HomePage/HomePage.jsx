import HeroSwiper from './components/HeroSwiper';
import ProductSwiper from './components/ProductSwiper';
import PopProductSection from './components/PopProductSection';
import OfferSection from './components/OfferSection';
import ProductDetails from './components/ProductDetails';
import ServiceSection from './components/ServiceSection';
import TestSection from './components/TestSection';
import SponsersSection from './components/SponsersSection';
import NewsSection from './components/NewsSection';
import PageLayout from '../../Layout';
import { useProducts } from '../../hooks/useProducts';


const HomePage = () => {
    const { products, loading, error } = useProducts();
    const featuredProduct = products[0];

    return (
        <PageLayout>
            <HeroSwiper products={products} loading={loading} error={error} />
            <ProductSwiper products={products} loading={loading} error={error} />
            <PopProductSection products={products} loading={loading} error={error} />
            <OfferSection />
            <ProductDetails product={featuredProduct} products={products} loading={loading} error={error} />
            <ServiceSection />
            <TestSection />
            <SponsersSection />
            <NewsSection />
        </PageLayout>
    )
}

export default HomePage
