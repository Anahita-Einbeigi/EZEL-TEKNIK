import { Container, Row, Col, Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import ScrollingBanner from "../components/ScrollingBanner";
import CardCarousel from "../components/CardCarousel";
import type { CarouselCard } from "../components/CardCarousel";
import { useState, useEffect } from "react";

import smart from "../assets/smart.jpg";
import laddbox from "../assets/laddbox.jpg";
import batteri from "../assets/batteri.jpg";

import aboutVideo from "../assets/video-ez.mp4";

import ImageCarousel from "../components/ImageCarousel";

import img5 from "../assets/home.jpg";
import img3 from "../assets/3.png";
import img1 from "../assets/hero-bg.jpg";


export default function Home() {
  const images = [img1, img3, img5];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  const { t } = useTranslation();
  
    const serviceCards: CarouselCard[] = [
      {
        title: t("serviceInstallations"),
        text: t("serviceInstallationsText"),
        image: smart
      },
      {
        title: t("serviceMaintenance"),
        text: t("serviceMaintenanceText"),
        image: laddbox
      },
      {
        title: t("serviceProjects"),
        text: t("serviceProjectsText"),
        image: batteri
      }
    ];

  return (
    <>
      {/* HERO */}
      {/* <section id="home" className="hero">
        <Container className="hero-content mt-5 pt-5 mb-5 pb-5">
          <Row className="align-items-center">
            <Col md={5} className="text-hero-home">
              <h1>{t("homeTitle")}</h1>
              <p className="lead">{t("homeIntro")}</p>
              <Button variant="light" href="#contact">
                {t("contact")}
              </Button>
            </Col>
          </Row>
        </Container>
      </section> */}

      {/* hero */}
      <section id="home" className="hero">
        <div
          className="hero-bg"
          style={{
            backgroundImage: `url(${images[currentImage]})`
          }}
        ></div>

        {/* <Container className="hero-content mt-5 pt-5 mb-5 pb-5"> */}
        <Container className="hero-content">
          <Row className="align-items-center">
            <Col md={5} className="text-hero-home">
              <h1>{t("homeTitle")}</h1>
              <p className="lead">{t("homeIntro")}</p>
              <Button variant="light" href="/Contact">
                {t("contact")}
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="services-h bg-black text-white">
        <Container className=" pb-5">
          <h2 className="mb-4 text-center">{t("services")}</h2>
          <p className="mb-5">{t("servicesIntro")}</p>

          <CardCarousel cards={serviceCards}/>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <Container fluid>
          <Row className="about-row">
            
            {/* TEXT */}
            <Col lg={6} md={10} sm={12} className="about-text text-start">
              <h2>{t("about")}</h2>
              <p>{t("aboutText1")}</p>
              <p>{t("aboutText2")}</p>
              <p>{t("aboutText3")}</p>
            </Col>

            {/* VIDEO */}
            <Col lg={5} md={5} sm={8} className="about-video mt-5 mb-4">
              <video
                src={aboutVideo}
                autoPlay
                loop
                muted
                playsInline
              />
            </Col>

          </Row>
        </Container>
      </section>

      <ScrollingBanner
        variant="dark"
      />

      <ImageCarousel />
    </>
  );
}
