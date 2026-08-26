import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import BannerNavbar from './BannerNavbar';
import { GoPerson } from "react-icons/go";
import { CiHeart } from "react-icons/ci";
import { BsCart3 } from "react-icons/bs";
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../../../context/useCart';

function BrandExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();

    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
  };

  return (
    <>
      <Navbar className="bg-body-tertiary brand-navbar" data-aos="fade-down" data-aos-delay="50">
        <Container className="brand-navbar-container">
          <div className="brand-search-group d-flex gap-5 align-items-center">
            <Navbar.Brand href="#home"><span className="logo-orange fs-3 fw-bold">EB</span> <span className="logo-white">Store</span></Navbar.Brand>
            <Form inline="true" onSubmit={handleSearch} className="brand-search-form">
              <Form.Control
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="search-input"
              />
              <Button type="submit" className="btn-search">Search</Button>
            </Form>
          </div>
          <div className="brand-actions d-flex gap-3">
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
        </Container>
      </Navbar>
    </>
  );
}

export default BrandExample;
