import React from "react";
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/speechtherapist.png";
import { BsFillPlayCircleFill } from "react-icons/bs";

const About = () => {
  return (
    <div className="about-section-container">
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="" />
      </div>
      <div className="about-section-image-container child-about">
        <img src={AboutBackgroundImage} alt="" />
      </div>
      <div className="about-section-text-container">
        <p className="primary-subheading">About Us</p>
        <h1 className="primary-heading-about">
          Comprehensive Therapy and Support for Every Child's Development
        </h1>
        
        <p className="primary-text">
          Our expert therapists provide personalized care across several key areas:
        </p>
        <ul className="therapy-list">
          <li><strong>Autism Therapy</strong>: Targeted programs to help children with autism spectrum disorder improve communication, social skills, and behavior.</li>
          <li><strong>Occupational Therapy</strong>: Helping children develop the skills needed for daily activities, including fine motor skills, sensory processing, and self-care tasks.</li>
          <li><strong>Speech Therapy</strong>: Focused on improving speech, language, and communication skills to help children express themselves confidently and clearly.</li>
          <li><strong>Psychological Support</strong>: Offering emotional and mental health support to help children cope with stress, anxiety, and behavioral challenges.</li>
          <li><strong>Special Education</strong>: Tailored educational programs for children with learning disabilities to support academic progress and cognitive development.</li>
          <li><strong>Behavioral Therapy</strong>: Using evidence-based strategies to address challenging behaviors, improve social interactions, and teach positive behavioral skills.</li>
        </ul>

        <div className="about-buttons-container">
          <button className="secondary-button">Learn More</button>
          <button className="watch-video-button">
            <BsFillPlayCircleFill /> Watch Video
          </button>
        </div>
      </div>

    </div>
  );
};

export default About;
