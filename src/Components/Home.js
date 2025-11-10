import React from "react";
import "../Components/Home.css";
import Navbar from "../Navbar/Navbar";
import Vinay_pic from "../Assets/Vinay_pic.jpeg";
import Footer from "../Footer/Footer";
import Contact from "../Contact/Contact";


const Home = () => {
  return ( 
    <div className="home-container">
        <Navbar />
      
  {/* Hero Section */}
<section id="home" className="hero-section">
  <div className="hero-content">
    <div className="hero-left">
      <div className="hero-text">
        {/* <p className="intro-text">Hi I am</p> Fixed: Was "HITam" */}
        <h1 className="name" >Koneru Vinay</h1>
        <h2 className="title" >UI/UX designer</h2> {/* Fixed: Was "UIVUX designer" */}
        <p className="description">
          Creating beautiful and functional user experiences.
        </p>
        <div className="hero-buttons">
          <button className="hire-me-btn">Hire Me</button>
          <button className="download-cv-btn">Download CV</button>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat-item">
          <h3>2+</h3>
          <p>Experiences</p>
        </div>
        <div className="stat-item">
          <h3>10+</h3>
          <p>Project done</p>
        </div>
        <div className="stat-item">
          <h3>10+</h3>
          <p>Happy Clients</p>
        </div>
      </div>
    </div>
    <div className="hero-right">
  <div className="profile-image-container">
    <img 
      src={Vinay_pic} 
      alt="vinay" 
      className="profile-image"
    />
    
    <div className="image-background"></div>
  </div>
</div>
</div>
</section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <h2 className="section-title">Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>UI/UX Design</h3>
              <p>Creating intuitive and beautiful user interfaces and experiences.</p>
            </div>
            <div className="service-card">
              <h3>Web Design</h3>
              <p>Modern and responsive web designs that work across all devices.</p>
            </div>
            <div className="service-card">
              <h3>Product Design</h3>
              <p>End-to-end product design from concept to final implementation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate UI/UX designer with 2+ years of experience creating 
                digital products that users love. I believe in designing with purpose 
                and creating solutions that solve real problems.
              </p>
              <p>
                My approach combines creativity with strategic thinking to deliver 
                designs that are not only beautiful but also functional and effective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <div className="container">
          <h2 className="section-title">projects</h2>
          <div className="portfolio-grid">
            <div className="portfolio-item">Project 1</div>
            <div className="portfolio-item">Project 2</div>
            <div className="portfolio-item">Project 3</div>
            <div className="portfolio-item">Project 4</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {/* <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Contact Me</h2>
          <div className="contact-content">
            <p>Let's work together to create something amazing!</p>
            <button className="contact-btn">Get In Touch</button>
          </div>
        </div>
      </section> */}
      <Contact/>
      <Footer/>
    </div>  
  );
};

export default Home;