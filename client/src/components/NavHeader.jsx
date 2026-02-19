import { Navbar, Container, Nav, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function NavHeader(props) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    props.submit(query);
  }

    return (
      <Navbar bg='warning' data-bs-theme="light" expand="lg">
        <Container>
          <Navbar.Brand>
            <Link className="fs-1 fw-bold" style={{ color: 'black', textDecoration: 'none' }} to="/">Tirocinio Fenech</Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="ms-auto">
                <Form className="d-flex" onSubmit={handleSubmit}>
                <Form.Control type="search" placeholder="Search" className="me-2" value={query} onChange={(e) => setQuery(e.target.value)} />
              <Button variant="primary" type="submit">Search</Button>
                </Form>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }

export default NavHeader;