import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import Education from "./Education";
import { motion } from "framer-motion";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />

      {/* Wrapper biar konten lebih lebar tapi tetap centered */}
      <Container
        style={{
          maxWidth: "1150px", // 🔥 PAS: lega tapi nggak kebablasan
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        {/* ABOUT + EDUCATION */}
        <Row className="justify-content-center">
          <Col
            md={12}
            style={{
              paddingTop: "40px",
              paddingBottom: "30px",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 3.0,
                ease: [0.22, 1, 0.36, 1], // futuristic cubic-bezier
              }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <h2 className="heading text-center">
                A LITTLE BIT ABOUT <span className="purple">ME</span>
              </h2>

              <Aboutcard />
              <Education />
            </motion.div>

          </Col>
        </Row>

        {/* DIVIDER */}
        <hr
          style={{
            borderColor: "#6c63ff",
            margin: "60px 0",
            opacity: 0.6,
          }}
        />

        {/* TECH STACK */}
        <h2 className="project-heading text-center">
          My <span className="purple">Technical Skillset</span>
        </h2>
        <p className="text-center" style={{ marginBottom: "35px" }}>
          Technologies I've used for projects and research
        </p>

        <Techstack />

        {/* TOOLS */}
        <h2
          className="project-heading text-center"
          style={{ marginTop: "70px" }}
        >
          Favorite <span className="purple">Tools</span>
        </h2>
        <p className="text-center" style={{ marginBottom: "35px" }}>
          Tools that support my workflow and creativity
        </p>

        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
