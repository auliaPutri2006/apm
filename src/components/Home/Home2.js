import React, { useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/ava_women.png";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiFillInstagram, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight * 0.75 && rect.bottom > 0) {
          sectionRef.current.style.opacity = "1";
          sectionRef.current.style.transform = "translateY(0)";
        } else {
          sectionRef.current.style.opacity = "0";
          sectionRef.current.style.transform = "translateY(60px)";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Container
      fluid
      className="home-about-section"
      id="about"
      style={{
        paddingTop: "120px",
        scrollMarginTop: "120px",
      }}
    >
      {/* WHO AM I SECTION */}
      <Row
        ref={sectionRef}
        style={{
          opacity: 0,
          transform: "translateY(60px)",
          transition: "all 1s ease-in-out",
        }}
      >
        <Col md={8} className="home-about-description">
          <h1
            style={{
              fontSize: "2.5em",
              marginBottom: "0px",
              textAlign: "center",
            }}
          >
            WHO <span className="purple"> AM </span> I
          </h1>

          <p
            className="home-about-body"
            style={{
              textAlign: "justify",
              maxWidth: "80%",
              margin: "0 auto",
              fontFamily: "Arial, sans-serif",
              fontSize: "1.1em",
              lineHeight: "1.8",
            }}
          >
            I am an Information Systems student with a strong interest in{" "}
            <b className="purple">System Analysis</b> and{" "}
            <b className="purple">Database Engineering</b>.
            I focus on translating business requirements into well-structured
            system designs while building{" "}
            <b className="purple">scalable and optimized database solutions</b>.
            <br />
            My experience includes working with{" "}
            <b className="purple">
              PostgreSQL, MongoDB, Docker, and Apache Spark
            </b>
            , particularly in query optimization, data processing, and system
            performance.
          </p>
        </Col>

        {/* AVATAR */}
        <Col md={4} className="myAvtar d-flex align-items-center justify-content-center">
          <Tilt>
            <div style={{ transform: "scale(1.1)" }}>
              <img
                src={myImg}
                className="img-fluid rounded"
                alt="avatar"
                style={{
                  maxHeight: "250px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          </Tilt>
        </Col>
      </Row>

      {/* SOCIAL */}
      <Row style={{ marginTop: "0px" }}>
        <Col md={12} className="home-about-social">
          <h1>LET'S STAY IN TOUCH</h1>
          <p>
            I'm always open to <span className="purple">connect</span> and collaborate
          </p>

          <ul className="home-about-social-links">
            <li className="social-icons">
              <a
                href="https://github.com/auliaPutri2006"
                target="_blank"
                rel="noreferrer"
                className="icon-colour home-social-icons"
              >
                <AiFillGithub />
              </a>
            </li>

            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/aulia-putri-maharani-700b562a6"
                target="_blank"
                rel="noreferrer"
                className="icon-colour home-social-icons"
              >
                <FaLinkedinIn />
              </a>
            </li>

            <li className="social-icons">
              <a
                href="https://www.instagram.com/au_lya06"
                target="_blank"
                rel="noreferrer"
                className="icon-colour home-social-icons"
              >
                <AiFillInstagram />
              </a>
            </li>

            <li className="social-icons">
              <a
                href="mailto:auliaputribwi1997@gmail.com"
                className="icon-colour home-social-icons"
              >
                <AiOutlineMail />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Home2;
