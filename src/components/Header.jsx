import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { AiFillProduct } from "react-icons/ai";
import { Link } from 'react-router-dom';


const Header = () => {
  return (
    <div><Navbar collapseOnSelect expand="lg" className="bg-primary">
      <Container>
        <Link className='fs-5' style={{textDecoration:'none'}} to="/">Product Cart<AiFillProduct /> </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link className='me-2 fs-5' style={{textDecoration:'none'}} to="/">Home</Link>
            <Link className='me-2 fs-5 ' style={{textDecoration:'none'}} to={'/about'}>About</Link>
            <Link className='me-2 fs-5' style={{textDecoration:'none'}} to={'/contact'}>Contact</Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>



    </div>
  )
}

export default Header