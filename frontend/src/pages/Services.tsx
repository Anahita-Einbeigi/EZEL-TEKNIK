import { Container, Row, Col, Card } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

import smart from "../assets/smart.jpg";
import batteri from "../assets/batteri.jpg";
import laddbox from "../assets/laddbox.jpg";

export default function Services() {
  const { t } = useTranslation();

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-left");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-black text-white">
      <Container className="pt-5 mt-5">

        {/* SERVICES TITLE */}
        <Row className="mb-4">
          <Col>
            <h2>{t("servicesTitle")}</h2>
            <p>{t("servicesIntro")} {t("servicesIntroMain")}</p>
          </Col>
        </Row>

        {/* THREE SERVICE BOXES */}
        <div className="services-bg">
          <Row className="mb-5 position-relative">
            <Col md={4}>
              <Card className="h-100 card-services">
                <Card.Body>
                  <Card.Title>{t("serviceInstallations")}</Card.Title>
                  <Card.Text>{t("serviceInstallationsText")}</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 card-services">
                <Card.Body>
                  <Card.Title>{t("serviceMaintenance")}</Card.Title>
                  <Card.Text>{t("serviceMaintenanceText")}</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 card-services">
                <Card.Body>
                  <Card.Title>{t("serviceProjects")}</Card.Title>
                  <Card.Text>{t("serviceProjectsText")}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>

        {/* SMART LIGHTING */}
        <Row className="align-items-center mb-5 reveal-left">
          <Col md={8}>
            <h3>{t("smartLightingTitle")}</h3>
            <p>{t("smartLightingText")}</p>
          </Col>
          <Col md={4}>
            <img
              src={smart}
              alt="Smart lighting"
              className="img-fluid rounded services-img"
            />
          </Col>
        </Row>

        {/* BATTERIES */}
        <Row className="align-items-center mb-5 reveal-left">
          <Col md={3}>
            <img
              src={batteri}
              alt="Batteries"
              className="img-fluid rounded services-img"
            />
          </Col>
          <Col md={9}>
            <h3>{t("batteryTitle")}</h3>
            <p>{t("batteryText")}</p>
          </Col>
        </Row>

        {/* EV CHARGING */}
        <Row className="align-items-center mb-5 reveal-left">
          <Col md={8}>
            <h3>{t("chargingTitle")}</h3>
            <p>{t("chargingText")}</p>
          </Col>
          <Col md={4}>
            <img
              src={laddbox}
              alt="EV charging"
              className="img-fluid rounded services-img"
            />
          </Col>
        </Row>

      </Container>
    </section>
  );
}
