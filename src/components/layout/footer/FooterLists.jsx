import FooterItems from "./FooterItems";
import { TbBrandGoogle } from "react-icons/tb";
import { CiFacebook } from "react-icons/ci";
import { PiWhatsappLogo } from "react-icons/pi";
import { Container, Row, Col } from "react-bootstrap";

const FooterLists = () => {
    return (
        <>
            <Container className="my-5" data-aos="fade-up">
                <Row>
                    <Col xs={12} md={6} lg={3} className="p-sm-0">
                        <div>
                            <p><span className="logo-orange fw-bold fs-4">EB</span> Store</p>
                            <p className="w-75 fs-6">64 st james boulevard
                                hoswick , ze2 7zj</p>
                            <div className="border-bottom my-3"></div>
                            <div className="d-flex gap-3">
                                <TbBrandGoogle />
                                <CiFacebook />
                                <PiWhatsappLogo />
                            </div>
                        </div>
                    </Col>

                    <Col xs={12} md={6} lg={3} className="p-sm-0">
                        <ul>
                            <p className="fw-bolder">Find product</p>
                            <FooterItems footerItems={"Brownze arnold"} />
                            <FooterItems footerItems={"Chronograph blue"} />
                            <FooterItems footerItems={"Smart phones"} />
                            <FooterItems footerItems={"Automatic watch  "} />
                            <FooterItems footerItems={"Hair straighteners"} />
                        </ul>
                    </Col>
                    <Col xs={12} md={6} lg={3} className="p-sm-0">
                        <ul>
                            <p className="fw-bolder">Get Help</p>
                            <FooterItems footerItems={"About us"} />
                            <FooterItems footerItems={"Contact us"} />
                            <FooterItems footerItems={"Return policy"} />
                            <FooterItems footerItems={"Privacy policy"} />
                            <FooterItems footerItems={"Payment policy"} />
                        </ul>
                    </Col>
                    <Col xs={12} md={6} lg={3} className="p-sm-0">
                        <ul>
                            <p className="fw-bolder">About us</p>
                            <FooterItems footerItems={"News"} />
                            <FooterItems footerItems={"Services"} />
                            <FooterItems footerItems={"Our Policy"} />
                            <FooterItems footerItems={"Customer Care"} />
                            <FooterItems footerItems={"Faq's"} />
                        </ul>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default FooterLists
