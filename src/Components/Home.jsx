import React from "react";
import BannerBackground from "../Assets/home-banner-background.png";
import BannerImage from "../Assets/home-banner-child-image.png";
import Navbar from "./Navbar";
import { FiArrowRight } from "react-icons/fi";
import { FaPhoneAlt } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home-container">
      <Navbar />
      <div className="home-banner-container">
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="" />
        </div>
        <div className="home-text-section">
          <span className="contact-num">
            <FaPhoneAlt style={{ fontSize: '20px', marginRight: '8px' }} /> Info Desk - 9550889188
          </span>
          <h1 className="primary-heading">
            Building Confidence Through Communication
          </h1>
          <p className="primary-text">
            At Navyasree Speech Therapy, we specialize in providing personalized therapy sessions for children to help them with speech,
            language, and communication challenges. Let’s work together to build your child's confidence and abilities!
          </p>
          <button className="secondary-button">
            Book a Session <FiArrowRight />{" "}
          </button>
        </div>
        <div className="home-image-section">
          <img src={BannerImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Home;
