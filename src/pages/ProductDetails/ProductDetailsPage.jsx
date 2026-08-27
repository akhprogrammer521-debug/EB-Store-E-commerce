import { Container } from "react-bootstrap";
import { useSearchParams } from "react-router";
import PageLayout from "../../Layout";
import ProductDetailSection from "./components/ProductDetailSection";
import { useProduct, useProducts } from "../../hooks/useProducts";
import { ProductDetailsSkeleton } from "../../components/ui/SkeletonLoader";
const ProductDetailsPage = () => {
    const [searchParams] = useSearchParams();
    const productId = searchParams.get('id') || '1';
    const { product, loading, error } = useProduct(productId);
    const relatedRequest = useProducts({ category: product?.category ?? '', limit: 8, enabled: Boolean(product?.category) });

    return (
        <PageLayout>
            <Container className="my-5" data-aos="fade-up">
                {loading && <ProductDetailsSkeleton />}
                {!loading && error && <p className="text-center text-danger my-5">{error}</p>}
                {!loading && !error && product && (
                    <ProductDetailSection product={product} relatedProducts={relatedRequest.products.filter(({ id }) => id !== product.id)} />
                )}
            </Container>
        </PageLayout>
    )
}

export default ProductDetailsPage
