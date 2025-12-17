import React, { Suspense, lazy } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Navbar, Nav, Row, Col, Card, Button, ProgressBar, Form } from "react-bootstrap";

const Projects = lazy(() => Promise.resolve({
  default: () => (
    <Row className="g-4">
      {[1, 2, 3].map((p) => (
        <Col md={4} key={p}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title>Project {p}</Card.Title>
              <Card.Text>
                A modern React project showcasing clean UI, responsive design,
                and best development practices.
              </Card.Text>
              <Button variant="dark" size="sm">GitHub</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  )
}));

export default function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand href="#home">Arya Vairagare</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#skills">Skills</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section
        className="bg-dark text-light text-center vh-100 d-flex align-items-center"
        id="home"
      >
        <Container>
          <h1 className="display-4 fw-bold">Frontend React Developer</h1>
          <p className="lead">
            Building clean, responsive & high-performance web apps
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <a
              href="/Arya Vairagare ItVedant resume.pdf"
              download
              className="btn btn-light"
            >Download Resume</a>
          </div>
        </Container>
      </section>

      {/* About */}
      <section className="py-5" id="about">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h2>About Me</h2>
              <p>
                Hello, my name is Arya Vairagare. I completed my MCA in 2024
                from Nagpur University with a CGPA of 8.57 and achieved 81.66%
                in my BCA. I have a strong interest in web development,
                particularly in building responsive and user-friendly
                interfaces. I completed a six-month internship at Adwest Digita
                Pvt. Ltd., where I worked as a front-end developer and gained
                hands-on experience with HTML, CSS, JavaScript, and React.
                Currently, I am pursuing a Java Full Stack Development course to
                strengthen my backend skills and secure a challenging role in
                the software industry.
              </p>
            </Col>
            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <p>
                    <strong>Location:</strong> India
                  </p>
                  <p>
                    <strong>Experience:</strong> Frontend Intern
                  </p>
                  <p>
                    <strong>Focus:</strong> React & UI Development
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Projects */}
      <section className="bg-light py-5" id="projects">
        <Container>
          <h2 className="text-center mb-4">Projects</h2>
          <Suspense
            fallback={<p className="text-center">Loading projects...</p>}
          >
            <Projects />
          </Suspense>
        </Container>
      </section>

      {/* Skills */}
      <section className="py-5" id="skills">
        <Container>
          <h2 className="text-center mb-4">Skills</h2>
          <Row>
            <Col md={6}>
              <p>React</p>
              <ProgressBar now={85} />
              <p className="mt-3">JavaScript</p>
              <ProgressBar now={80} />
            </Col>
            <Col md={6}>
              <p>HTML & CSS</p>
              <ProgressBar now={90} />
              <p className="mt-3">Bootstrap</p>
              <ProgressBar now={85} />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact */}
      <section className="bg-dark text-light py-5" id="contact">
        <Container>
          <h2 className="text-center mb-4">Contact Me</h2>
          <Row className="justify-content-center">
            <Col md={6}>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Control type="text" placeholder="Your Name" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control type="email" placeholder="Your Email" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control as="textarea" rows={3} placeholder="Message" />
                </Form.Group>
                <Button variant="light" type="submit" className="w-100">
                  Send
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="text-center py-3 bg-black text-light">
        © {new Date().getFullYear()} Arya Vairagare | React Portfolio
      </footer>
    </>
  );
}
