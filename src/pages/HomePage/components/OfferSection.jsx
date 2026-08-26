import { Container } from "react-bootstrap";
import Offer from "../../../assets/offer/pexels-nao-triponez-129208 1.png"
import Button from "../../../components/ui/Button";
const OfferSection = () => {
  return (
    <>
        <Container className="my-5" data-aos="zoom-in">
            <div className="offer-card">
                <img src={Offer} className="w-100 offer" alt="" />
                <div className="content-card">
                    <Button value={"New Laptop"}/>
                    <p className="sales-color fs-2">Sale up to 50% off</p>
                    <p className="text-light">12 inch hd display</p>
                    <Button value={"Shop now"}/>
                </div>
            </div>
        </Container>
    </>
  )
}

export default OfferSection
