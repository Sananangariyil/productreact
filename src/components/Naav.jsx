import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Naav() {
  return (
    <div>
      <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home" className='h5 fs-2 '><i class="bi bi-basket2 me-2 text-success fs-1"></i>SHOPLOG</Navbar.Brand>
        {/* <Navbar.Toggle /> */}
        <Navbar.Toggle aria-controls="responsive-navbar-nav"/>
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text >
           <a href='/' className='fs-5 text-info'>Home</a>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Naav
