import { Container } from "react-bootstrap";
import Button from "../../../components/ui/Button"
const LeftSection = ({ name }) => {
    return (
        <>
            <Container>
                <div className="h-100">
                    <p className="fw-bold fs-3 mb-2 brand-name hero-product-title">{name}</p>
                    <div className="hero-actions d-flex gap-3 flex-wrap">
                        <Button value={"Shop now"} />
                        <button className="btn-view">View more</button>
                    </div>
                </div>
            </Container>
        </>
    )
}

export default LeftSection
