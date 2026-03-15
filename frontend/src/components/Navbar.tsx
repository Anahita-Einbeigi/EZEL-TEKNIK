import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import logo2 from "../assets/logoo.png";

export default function AppNavbar() {
  const { t, i18n } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close when clicking outside (mobile)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const navbar = document.querySelector(".navbar-custom");
      if (expanded && navbar && !navbar.contains(event.target as Node)) {
        setExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [expanded]);

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
      collapseOnSelect
      fixed="top"
      className={`navbar-custom ${scrolled ? "scrolled" : ""}`}
      variant="dark"
    >
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src={logo2}
            alt="Logo"
            style={{ maxHeight: "50px" }}
          />
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>
              {t("home")}
            </Nav.Link>

            <Nav.Link as={Link} to="/about" onClick={() => setExpanded(false)}>
              {t("about")}
            </Nav.Link>

            <Nav.Link as={Link} to="/services" onClick={() => setExpanded(false)}>
              {t("services")}
            </Nav.Link>

            <Nav.Link as={Link} to="/contact" onClick={() => setExpanded(false)}>
              {t("contact")}
            </Nav.Link>
          </Nav>

          <Nav>
            <Nav.Link onClick={() => i18n.changeLanguage("sv")}>SV</Nav.Link>
            <Nav.Link onClick={() => i18n.changeLanguage("en")}>EN</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}