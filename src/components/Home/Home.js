import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/ava_aulia.png";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hello There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'm
                <strong className="main-name"> Aulia Putri Maharani</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
            </Col>

           <Col md={5} style={{ paddingBottom: 20 }}>
  <div className="glowing-container">
    <img
      src={homeLogo}
      alt="home pic"
      className="img-fluid avatar-genz-tech"
      style={{
        maxHeight: "450px",
        position: "relative",
        zIndex: 1,
        cursor: "pointer",
      }}
      onClick={(e) => {
        e.currentTarget.classList.remove("spin-pop");
        void e.currentTarget.offsetWidth; // reset animasi
        e.currentTarget.classList.add("spin-pop");
      }}
    />
  </div>
</Col>



          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
