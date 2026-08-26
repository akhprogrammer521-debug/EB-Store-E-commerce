import { Container, Row, Col } from "react-bootstrap/cjs";
import TopNavbar from "./TopNavbar";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
// import CustusmLinkeIcon from './CustusmLinkeIcon';
import { CiLocationOn } from "react-icons/ci";
import { LuTruck } from "react-icons/lu";
import { GoPerson } from "react-icons/go";
import { CiHeart } from "react-icons/ci";
import { BsCart3 } from "react-icons/bs";
import BrandExample from "./BrandExample";
import { NavLink } from 'react-router';
import BannerNavbar from './BannerNavbar';
import { useCart } from '../../../context/useCart';

const Header = () => {
    const { cartCount } = useCart();

    return (
        <>
            <Container data-aos="fade-down" data-aos-duration="500">
                <Row className="justify-content-between align-items-center py-2 top-header">
                    <Col xs="auto">
                        Need help? Call us: (+98) 0234 456 789
                    </Col>
                    <Col xs="auto">
                        <div className="top-header-actions d-flex justify-content-end gap-5">
                            <TopNavbar
                                hrefValue={"#"}
                                icon={<CiLocationOn />}
                                title={"Our store"}
                            />

                            <TopNavbar
                                hrefValue={"#"}
                                icon={<LuTruck />}
                                title={"Track your order"}
                            />
                        </div>
                    </Col>
                </Row>
            </Container>
            <BrandExample>
                <Container />
            </BrandExample>
            <Navbar expand="lg" className="bg-body-tertiary-cuz" data-aos="fade-down" data-aos-delay="100">
                <Container className="main-nav-container d-flex gap-5">
                    <div className="navs nav-category">
                        <NavDropdown  title="Browse categories" id="basic-nav-dropdown"></NavDropdown>
                    </div>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <div className="navs">
                            <Nav.Link title="Home"  as={NavLink} to='/'>Home</Nav.Link>
                            </div>
                            <Nav.Link className="navs" as={NavLink} to='/products'>Products</Nav.Link>
                            <Nav.Link className="navs" as={NavLink} to='/product_detail'>Details</Nav.Link>
                            <Nav.Link className="navs" as={NavLink} to='#'>Pages</Nav.Link>
                            <Nav.Link className="navs" as={NavLink} to='#'>About us</Nav.Link>
                        </Nav>
                        <div className="mobile-menu-actions">
                            <a href="#" className="d-flex align-items-center logo-banner">
                                <span><GoPerson /></span><span>Sign up</span>
                            </a>
                            <BannerNavbar
                                hrefValue="#"
                                icon={<CiHeart />}
                                counter={0}
                                title="Sign in"
                            />
                            <BannerNavbar
                                hrefValue="/cart"
                                icon={<BsCart3 />}
                                counter={cartCount}
                                title="Cart"
                            />
                        </div>
                    </Navbar.Collapse>
                    <div className="return-policy fw-bold text-primary-cuz">30 Days Free Return</div>
                </Container>
            </Navbar>
        </>
    )
}

export default Header
