import { Container } from "react-bootstrap";
import { FiSend } from "react-icons/fi";
import { PiHeadphonesLight } from "react-icons/pi";
import FooterLists from "./FooterLists"
const Footer = () => {
    return (
        <>
            <div className="bg-footer p-4" data-aos="fade-up">
                <Container className="newsletter-card d-flex justify-content-between align-items-center my-5 bg-white p-3 rounded-3" data-aos="fade-up">
                    <p className="fw-bold fs-3 text-color-sub">Subscribe newsletter</p>
                    <div className="email-send newsletter-input d-flex justify-content-between align-items-center p-2 rounded-3 ">
                        <a href="#">Email Address</a>
                        <FiSend />
                    </div>
                    <div className="call d-flex align-items-center gap-3">
                        <PiHeadphonesLight className="fs-1 call-icon" />
                        <div>Call us 24/7 : <br />
                            (+62) 0123 567 789</div>
                    </div>
                </Container>
                <FooterLists />
            </div>
        </>
    )
}

export default Footer
