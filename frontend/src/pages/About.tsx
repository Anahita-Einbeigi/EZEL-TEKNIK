import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import aboutVideo from "../assets/video-ez.mp4";
import linus from "../assets/l.jpg";
import filip from "../assets/f.jpg";
import { Row, Col} from "react-bootstrap";
import ScrollingBanner from "../components/ScrollingBanner";


export default function About() {
  const { t } = useTranslation();

  return (
     <section id="about" className="about-section-about">
        <Container fluid>
          <Row className="about-row mt-5">
            
            {/* TEXT */}
            <Col lg={6} md={11} sm={10} className="about-text text-start">
              <h2>{t("about")}</h2>
              <p>{t("aboutText1")}</p>
              <p>{t("aboutText2")}</p>
              <p>{t("aboutText3")}</p>
            </Col>

            {/* VIDEO */}
            <Col lg={5} md={5} sm={8} className="about-video mb-4">
              <video
                src={aboutVideo}
                autoPlay
                loop
                muted
                playsInline
              />
            </Col>
          </Row>

          <ScrollingBanner
            variant="dark"
          />

          <h2 className="text-center mt-5 mb-5">{t("team")}</h2>

          <Row className="justify-content-center team-row">

            <Col lg={4} md={5} sm={12} className="team-member mb-5">
              <img src={linus} alt="Linus" className="about-img mb-3"/>
              <h3>Linus Hahn</h3>
              <div className="info-text">
                <p>{t("vd")}</p>
                <p>{t("linus-info")}</p>
              </div>
            </Col>

            <Col lg={4} md={5} sm={12} className="team-member mb-5">
              <img src={filip} alt="Filip" className="about-img mb-3"/>
              <h3>Filip Engdahl</h3>
              <div className="info-text">
                <p>{t("vd")}</p>
                <p>{t("filip-info")}</p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>
  );
}
