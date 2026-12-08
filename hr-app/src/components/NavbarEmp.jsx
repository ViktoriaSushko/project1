// import { useState } from "react";
import { Nav, Navbar, Container } from "react-bootstrap";
// import { useLocation, useNavigate } from "react-router-dom";
// import Parse from "../services/parse.js";

export default function NavbarEmp() {
  //   const [currentUser, setCurrentUser] = useState(Parse.User.current());
  //   const location = useLocation();
  //   const navigate = useNavigate();
  //   async function handleLogout() {
  //     try {
  //       await Parse.User.logOut();
  //       setCurrentUser(null);
  //       navigate("/login");
  //     } catch (error) {
  //       console.error("Logout failed:", error);
  //       alert("Logout failed. Please try again." + error.message);
  //     }
  //   }
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">Відділ кадрів</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Головна</Nav.Link>
            <Nav.Link href="#link">Співробітники</Nav.Link>
            <Nav.Link href="#link">Відділи</Nav.Link>
            <Nav.Link href="#link">Звіти</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
